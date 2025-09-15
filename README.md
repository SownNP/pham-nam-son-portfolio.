# Portfolio — Phạm Nam Sơn

Website cá nhân tĩnh (HTML/CSS/JS) sẵn sàng deploy trên **GitHub Pages** hoặc **Netlify**.

## Cấu trúc
```
.
├─ index.html
├─ styles.css
├─ script.js
└─ assets/
```

## Hướng dẫn deploy (GitHub Pages)
1. Tạo tài khoản GitHub nếu chưa có, đặt **username** dễ nhớ.
2. Tạo repo mới tên: `pham-nam-son-portfolio` (hoặc theo tên bạn).
3. Upload 4 file trong dự án này (kéo‑thả vào repo).
4. Vào **Settings → Pages**:
   - **Source**: chọn `Deploy from a branch`
   - **Branch**: `main` / root (`/`), bấm **Save**.
5. Đợi 1‑2 phút, GitHub cấp link:  
   `https://<username>.github.io/pham-nam-son-portfolio/`
6. Copy **đường dẫn** này và gửi qua Zalo cho giảng viên.

> Gợi ý đặt tên miền theo họ tên: `pham-nam-son` hoặc `phamnams`.

## Deploy bằng Netlify (tuỳ chọn)
1. Vào https://app.netlify.com, đăng nhập GitHub.
2. Chọn **Add new site → Import an existing project → GitHub**.
3. Chọn repo và **Deploy**. Link sẽ có dạng `https://<tên-site>.netlify.app`.

## Chỉnh sửa nội dung
- Sửa tên, mô tả ở thẻ `<title>` và trong phần **Giới thiệu**.
- Thêm dự án mới trong mục `#projects`.
- Đổi màu thương hiệu trong `:root` của `styles.css`.
