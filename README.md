# Store Dashboard (site để verify Google Merchant Center)

React + Vite, một trang dashboard tĩnh. Deploy lên GitHub Pages bằng GitHub Actions (`.github/workflows/deploy.yml`).

## Chạy local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # ra thư mục dist/
```

## Deploy lên GitHub Pages

1. Tạo repo **public** tên đúng `<username>.github.io` để site nằm ở gốc domain `https://<username>.github.io/`.
2. Push code:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial dashboard site"
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```
3. Trên GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Mở tab **Actions** xem workflow "Deploy to GitHub Pages" chạy xong (nếu lần push đầu chạy trước khi bật Pages thì bấm **Re-run** hoặc **Run workflow**).

Dùng repo tên khác (project site `https://<username>.github.io/<repo>/`) thì phải build với `VITE_BASE=/<repo>/`. Google có thể không chấp nhận verify trên đường dẫn con, nên ưu tiên user site.

## Verify với Google Merchant Center

Chọn một trong hai cách:

- **HTML tag**: lấy mã Google đưa, dán vào thẻ `google-site-verification` trong `index.html` (bỏ comment), rồi commit và push.
- **HTML file**: tải file `googleXXXX.html` về, bỏ vào thư mục `public/` (tạo mới), rồi commit và push. Kiểm tra `https://<username>.github.io/googleXXXX.html` mở được.

Đợi workflow deploy xong rồi mới bấm **Verify** trong Merchant Center.
