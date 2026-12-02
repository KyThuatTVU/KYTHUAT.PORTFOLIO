# Hướng dẫn Bảo mật & Ẩn thông tin triển khai

Tài liệu này là hướng dẫn nội bộ dành cho quản trị viên. **Không tải thư mục `security/` và `deploy/` lên thư mục public của Hosting** (hoặc phải chặn truy cập hoàn toàn bằng `.htaccess` / Nginx).

## 1. Nguyên tắc bảo mật thực tế cho Website tĩnh (Frontend)

- Mã HTML, CSS và JavaScript gửi tới trình duyệt luôn có thể được người dùng kiểm tra (Inspect/DevTools). Dự án **không** dùng các thủ thuật bảo mật giả tạo như chặn chuột phải hay vô hiệu hóa phím `Ctrl+U`.
- Trọng tâm bảo mật là **bảo vệ cấu hình máy chủ, tài liệu nội bộ, quyền truy cập thư mục và thiết lập Security Headers chuẩn**.

## 2. Danh sách kiểm tra bảo mật trước khi công khai

1. **Xóa hoặc chặn tài liệu nội bộ trên bản production**:
   - Không upload `Prompt.md`, `frontchu.md`, `README.md`, thư mục `security/`, `deploy/`, `.git/`, `.env` lên public hosting.
2. **Tắt Directory Listing**:
   - Apache: `Options -Indexes` trong `.htaccess`.
   - Nginx: `autoindex off;` và `server_tokens off;`.
3. **Không nhúng bí mật vào Frontend**:
   - Tuyệt đối không đặt API key, mật khẩu SMTP, token quản trị hoặc đường dẫn vật lý máy chủ vào `config/site-config.js` hay bất kỳ tệp JS/HTML nào.
4. **Chỉ sử dụng tên miền chính thức & HTTPS**:
   - Cập nhật toàn bộ `https://yourdomain.com` trong `index.html`, `robots.txt`, `sitemap.xml`, `config/site-config.js`.
   - Không để lộ IP máy chủ hay subdomain mặc định của nhà cung cấp Hosting.
5. **Kích hoạt Security Headers**:
   - `Content-Security-Policy`
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: SAMEORIGIN`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy`
   - `Strict-Transport-Security` (khi HTTPS đã hoạt động ổn định).

## 3. Kiểm tra sau khi triển khai

- Kiểm tra URL `/README.md`, `/security/`, `/deploy/`, `/.git/` phải trả về mã lỗi `403` hoặc `404`.
- Kiểm tra `/index.html` tự động chuyển hướng 301 sang `/`.
- Kiểm tra HTTP Headers bằng `curl -I https://yourdomain.com/` hoặc công cụ kiểm tra Security Headers.
