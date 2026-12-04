// Hồ sơ năng lực (tiếng Anh) dựng bằng Next.js, xuất ra HTML tĩnh để máy tìm kiếm đọc được đủ nội dung.
// Build ra out/, scripts/build.mjs chép vào dist/grinbit.
export default {
  output: 'export',
  basePath: '/grinbit',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
