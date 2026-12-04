// Hồ sơ năng lực (tiếng Anh) dựng bằng Next.js, xuất ra HTML tĩnh để máy tìm kiếm đọc được đủ nội dung.
// Build ra out/, scripts/build.mjs chép vào dist/du-an.
export default {
  output: 'export',
  basePath: '/du-an',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
