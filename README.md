# Learning Hub — Ghi chép kỹ thuật cá nhân

Blog/kho ghi chép kỹ thuật bằng tiếng Việt về bảo mật, xác thực và kiến trúc hệ thống, dựng bằng Astro + Starlight và xuất bản lên GitHub Pages.

## Cấu trúc project

- `src/content/docs/`: trang chủ và các bài viết theo thư mục chủ đề.
- `src/components/DiagramViewer.astro`: component xem diagram Mermaid / SVG có zoom, pan, fit và fullscreen.
- `src/styles/custom.css`: cấu hình font và style cho trình xem diagram.
- `public/diagrams/`: nơi đặt file `.excalidraw.svg` cần nhúng vào bài viết.
- `astro.config.mjs`: cấu hình site, locale và sidebar.
- `.github/workflows/deploy.yml`: GitHub Actions tự build và deploy lên GitHub Pages.

## Chạy local

Yêu cầu Node.js 24 trở lên:

```sh
npm install
npm run dev
```

Để kiểm tra bản build tĩnh và test chức năng tìm kiếm Pagefind trên máy:

```sh
npm run build
npm run preview
```

## Deploy lên GitHub Pages

1. Commit đầy đủ source code kèm `package-lock.json` để workflow CI chạy `npm ci` ổn định.
2. Tạo repo trên GitHub, thêm `remote origin` và push nhánh `main`.
3. Vào repo GitHub → **Settings → Pages** → mục **Source** chọn **GitHub Actions**.
4. Nếu push lần đầu trước khi bật Pages, vào tab **Actions** bấm chạy thủ công workflow **Deploy Learning Hub to GitHub Pages**. Từ các lần push `main` sau sẽ tự động deploy.

Workflow tự nhận diện `SITE` và `BASE`: repo dạng `<username>.github.io` chạy ở `/` còn project repo chạy ở `/<tên-repo>`.
