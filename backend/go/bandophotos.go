// Ảnh theo tỉnh và năm của trang bản đồ, đi chung function /ban-do.
// Bản Node: backend/node/bandophotos.js, cùng hợp đồng (xem chú thích đầu file bên đó).
package gobackend

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

var banDoPhotoTables = []string{
	`CREATE TABLE IF NOT EXISTS province_photos (
		id            serial PRIMARY KEY,
		province_code text NOT NULL,
		year          integer NOT NULL,
		image         bytea NOT NULL,
		thumb         bytea NOT NULL,
		created_by    text NOT NULL DEFAULT '',
		created_at    timestamptz NOT NULL DEFAULT now()
	)`,
	`CREATE INDEX IF NOT EXISTS province_photos_key_idx ON province_photos (province_code, year)`,
}

const (
	maxPhotosPer = 5
	maxImage     = 2_500_000 // byte, sau khi giải base64
	maxThumb     = 120_000
	photoCols    = `id, province_code, year, thumb, created_by, created_at`
)

type banDoPhoto struct {
	ID       int    `json:"id"`
	Province string `json:"province"`
	Year     int    `json:"year"`
	Thumb    string `json:"thumb"`
	By       string `json:"by"`
	At       string `json:"at"`
}

func scanPhoto(row pgx.Row) (banDoPhoto, error) {
	var ph banDoPhoto
	var thumb []byte
	var at time.Time
	err := row.Scan(&ph.ID, &ph.Province, &ph.Year, &thumb, &ph.By, &at)
	ph.Thumb = "data:image/jpeg;base64," + base64.StdEncoding.EncodeToString(thumb)
	ph.At = at.UTC().Format("2006-01-02T15:04:05.000Z")
	return ph, err
}

// data URL JPEG → bytes, nil nếu không phải JPEG hoặc quá lớn
func decodeJPEG(v string, limit int) []byte {
	const prefix = "data:image/jpeg;base64,"
	if !strings.HasPrefix(v, prefix) {
		return nil
	}
	b, err := base64.StdEncoding.DecodeString(v[len(prefix):])
	if err != nil || len(b) < 3 || len(b) > limit || !bytes.Equal(b[:3], []byte{0xff, 0xd8, 0xff}) {
		return nil
	}
	return b
}

func banDoPhotos(w http.ResponseWriter, r *http.Request, p *pgxpool.Pool, user *AppUser) {
	ctx := r.Context()
	q := r.URL.Query()

	// ảnh lớn: trả thẳng bytes, không qua JSON
	if r.Method == http.MethodGet && q.Has("photo") {
		id, err := strconv.Atoi(q.Get("photo"))
		if err != nil || id <= 0 {
			fail(w, http.StatusBadRequest, "cần ?photo=<số>")
			return
		}
		var img []byte
		err = p.QueryRow(ctx, `SELECT image FROM province_photos WHERE id = $1`, id).Scan(&img)
		if err == pgx.ErrNoRows {
			fail(w, http.StatusNotFound, "không còn ảnh này nữa")
			return
		}
		if err != nil {
			fail(w, http.StatusInternalServerError, "lỗi đọc dữ liệu")
			return
		}
		w.Header().Set("Content-Type", "image/jpeg")
		w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
		w.Header().Set("X-Backend", "go")
		w.WriteHeader(http.StatusOK)
		w.Write(img)
		return
	}

	if r.Method == http.MethodGet {
		rows, err := p.Query(ctx, `SELECT `+photoCols+` FROM province_photos ORDER BY province_code, year, id`)
		if err != nil {
			fail(w, http.StatusInternalServerError, "lỗi đọc dữ liệu")
			return
		}
		defer rows.Close()
		list := []banDoPhoto{}
		for rows.Next() {
			ph, err := scanPhoto(rows)
			if err != nil {
				fail(w, http.StatusInternalServerError, "lỗi đọc dữ liệu")
				return
			}
			list = append(list, ph)
		}
		writeJSON(w, http.StatusOK, map[string]any{"photos": list})
		return
	}

	if user == nil {
		fail(w, http.StatusUnauthorized, "cần đăng nhập")
		return
	}

	if r.Method == http.MethodDelete {
		if !can(user, "delete") {
			fail(w, http.StatusForbidden, "tài khoản này không có quyền xoá")
			return
		}
		id, err := strconv.Atoi(q.Get("id"))
		if err != nil || id <= 0 {
			fail(w, http.StatusBadRequest, "cần ?id=<số>")
			return
		}
		tag, err := p.Exec(ctx, `DELETE FROM province_photos WHERE id = $1`, id)
		if err != nil {
			fail(w, http.StatusInternalServerError, "lỗi ghi dữ liệu")
			return
		}
		if tag.RowsAffected() == 0 {
			fail(w, http.StatusNotFound, "không còn ảnh này nữa")
			return
		}
		writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
		return
	}

	if r.Method != http.MethodPost {
		fail(w, http.StatusMethodNotAllowed, "ảnh chỉ hỗ trợ GET, POST và DELETE")
		return
	}
	if !can(user, "write") {
		fail(w, http.StatusForbidden, "tài khoản này không có quyền sửa")
		return
	}

	code := q.Get("province")
	if !banDoCode.MatchString(code) {
		fail(w, http.StatusBadRequest, "cần ?province=<mã tỉnh>")
		return
	}
	year, err := strconv.Atoi(q.Get("year"))
	if err != nil || year < 1950 || year > time.Now().UTC().Year()+1 {
		fail(w, http.StatusBadRequest, "năm không hợp lệ")
		return
	}

	var body struct {
		Image string `json:"image"`
		Thumb string `json:"thumb"`
	}
	if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4<<20)).Decode(&body); err != nil {
		fail(w, http.StatusBadRequest, "ảnh không đọc được hoặc quá lớn")
		return
	}
	image, thumb := decodeJPEG(body.Image, maxImage), decodeJPEG(body.Thumb, maxThumb)
	if image == nil || thumb == nil {
		fail(w, http.StatusBadRequest, "ảnh phải là JPEG và không quá 2,5 MB")
		return
	}

	tx, err := p.Begin(ctx)
	if err != nil {
		fail(w, http.StatusInternalServerError, "lỗi ghi dữ liệu")
		return
	}
	defer tx.Rollback(ctx)
	// khoá theo (tỉnh, năm) tới hết transaction: đếm rồi ghi không bị ai chen giữa
	if _, err := tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtext($1))`, fmt.Sprintf("photo:%s:%d", code, year)); err != nil {
		fail(w, http.StatusInternalServerError, "lỗi ghi dữ liệu")
		return
	}
	var n int
	if err := tx.QueryRow(ctx,
		`SELECT count(*)::int FROM province_photos WHERE province_code = $1 AND year = $2`, code, year).Scan(&n); err != nil {
		fail(w, http.StatusInternalServerError, "lỗi ghi dữ liệu")
		return
	}
	if n >= maxPhotosPer {
		fail(w, http.StatusConflict, fmt.Sprintf("mỗi tỉnh mỗi năm chỉ được %d ảnh", maxPhotosPer))
		return
	}
	ph, err := scanPhoto(tx.QueryRow(ctx,
		`INSERT INTO province_photos (province_code, year, image, thumb, created_by)
		 VALUES ($1, $2, $3, $4, $5) RETURNING `+photoCols,
		code, year, image, thumb, user.Name))
	if err != nil || tx.Commit(ctx) != nil {
		fail(w, http.StatusInternalServerError, "lỗi ghi dữ liệu")
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"photo": ph})
}
