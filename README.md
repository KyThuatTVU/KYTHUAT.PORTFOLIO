# Portfolio Cá Nhân — Nguyễn Huỳnh Kỹ Thuật (Software Engineer)

Website Portfolio cá nhân một trang duy nhất (Single-Page Portfolio) được xây dựng thuần bằng **HTML5, CSS3, JavaScript ES6+ và SVG** — không dùng framework bên ngoài, tối ưu tốc độ tải trang, responsive hoàn chỉnh và sẵn sàng triển khai lên Hosting/VPS.

## 1. Định hướng thiết kế nổi bật

- **Bố cục 1 trang duy nhất (`index.html`)**: Gom trọn 11 chuyên mục (Home, About, Education, Experience, Technical Skills, Projects, Research & Development, Achievements, AN TECH ACADEMY, Career Direction, Contact) giúp nhà tuyển dụng và đối tác xem liền mạch trong một trang, kèm menu cố định và Scrollspy tự động.
- **Hệ màu 60–30–10 (Trắng – Xanh dương – Xanh lá) & Ưu tiên Di động (Mobile-First)**:
  - **60% Trắng**: Nền tổng thể sạch thoáng, thẻ nội dung sáng dễ đọc trên điện thoại.
  - **30% Xanh dương**: Tiêu đề, khung nhấn cấu trúc, badge, icon và footer tạo sự tin cậy công nghệ.
  - **10% Xanh lá**: Tập trung cho các nút hành động chính (CTA), nút lọc đang chọn, thanh điều hướng nhanh di động và nút Back to Top.
  - **Ảnh đại diện đặt ngay đầu trang** kèm thanh pill cuộn ngang chuyển mục 1 chạm trên di động và nội dung cô đọng vừa mắt.
- **Bộ phông chữ chuẩn tiếng Việt**: `Quicksand` (ưu tiên 1), `Be Vietnam Pro` (ưu tiên 2), `Plus Jakarta Sans` (ưu tiên 3).

## 2. Cấu trúc thư mục dự án

```text
KYTHUAT.PORTFOLIO/
├── index.html                          # Trang Portfolio chính (gộp toàn bộ 11 chuyên mục)
├── 404.html                            # Trang lỗi 404 tùy chỉnh
├── manifest.json                       # Web App Manifest
├── robots.txt                          # Cấu hình lập chỉ mục SEO
├── sitemap.xml                         # Sơ đồ website cho công cụ tìm kiếm
├── README.md                           # Tài liệu hướng dẫn (không upload lên public hosting)
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   ├── images/
│   │   ├── og-cover.svg                # Ảnh chia sẻ Open Graph
│   │   ├── profile/
│   │   │   └── avatar-placeholder.svg  # Khung ảnh chân dung Placeholder
│   │   └── projects/                   # 6 hình minh họa SVG tối ưu cho 6 dự án
│   │       ├── restaurant-ai.svg
│   │       ├── tvu-it-faculty.svg
│   │       ├── celras-chatbot.svg
│   │       ├── happykids-mgmt.svg
│   │       ├── thaovy-bus.svg
│   │       └── tvu-library-bot.svg
│   └── documents/
│       └── cv/
│           └── Nguyen-Huynh-Ky-Thuat-CV.html  # Bản CV chuẩn A4 xem & in/lưu PDF ngay
├── config/
│   └── site-config.js                  # Cấu hình tập trung (domain, email, TikTok, CV)
├── css/
│   ├── main.css                        # Điểm vào CSS tổng
│   ├── variables.css                   # Design tokens 60-30-10 & Typography
│   ├── reset.css                       # Reset & Accessibility
│   ├── layout.css                      # Grid, Sticky Header, Footer, Sections
│   ├── components.css                  # Cards, Buttons, Modal, Form, Timeline
│   ├── animations.css                  # Scroll Reveal & Loading transition
│   ├── themes.css                      # Chế độ Xanh đậm / Sáng
│   └── responsive.css                  # Breakpoints Desktop / Tablet / Mobile
├── js/
│   ├── utilities.js                    # Tiện ích DOM, storage, toast, clipboard
│   ├── language.js                     # Chuyển đổi song ngữ Việt / Anh (VI / EN)
│   ├── theme.js                        # Chuyển đổi chế độ hiển thị
│   ├── projects.js                     # Dữ liệu 6 dự án, bộ lọc & Modal chi tiết
│   ├── navigation.js                   # Scrollspy, Mobile menu, Clean URL, Back to Top
│   ├── animations.js                   # IntersectionObserver reveal
│   ├── contact.js                      # Xử lý form liên hệ, nút Email & tải CV
│   └── main.js                         # Khởi chạy ứng dụng
├── deploy/
│   ├── apache.htaccess                 # Cấu hình Apache (.htaccess)
│   ├── nginx.conf.example              # Cấu hình Nginx cho VPS
│   └── static-headers.txt              # Security Headers cho Cloudflare Pages / Netlify
└── security/
    └── README.md                       # Hướng dẫn bảo mật và ẩn thông tin triển khai
```

## 3. Hướng dẫn chạy Local

### Cách 1: Mở trực tiếp trên trình duyệt
Mở tệp `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox, Safari).

### Cách 2: Chạy bằng máy chủ HTTP cục bộ (khuyên dùng để kiểm tra URL sạch & font)
- **Python 3**:
  ```powershell
  python -m http.server 8080
  ```
  Sau đó truy cập: `http://localhost:8080/`
- **VS Code Live Server**: Nhấn chuột phải vào `index.html` -> chọn **Open with Live Server**.

## 4. Hướng dẫn triển khai lên Hosting / VPS

### A. Shared Hosting (Apache / cPanel)
1. Tải các tệp public (`index.html`, `404.html`, `manifest.json`, `robots.txt`, `sitemap.xml`, `assets/`, `config/`, `css/`, `js/`) lên thư mục `public_html/`.
2. **Không tải** `README.md`, `Prompt.md`, `frontchu.md`, `security/`, `deploy/`.
3. Sao chép nội dung `deploy/apache.htaccess` thành tệp `.htaccess` đặt trong `public_html/`.
4. Bật SSL/HTTPS trong cPanel và bỏ dấu `#` ở đoạn redirect HTTPS trong `.htaccess`.

### B. VPS (Nginx)
1. Đưa các tệp public vào `/var/www/KYTHUAT.PORTFOLIO/`.
2. Dùng `deploy/nginx.conf.example` làm mẫu tạo file cấu hình tại `/etc/nginx/sites-available/portfolio`.
3. Cài đặt chứng chỉ SSL miễn phí bằng Certbot (`Let's Encrypt`), chạy `nginx -t` và `systemctl reload nginx`.

### C. Static Hosting (Cloudflare Pages / Netlify)
1. Deploy thư mục dự án (xóa hoặc loại trừ các file `.md` nội bộ).
2. Sao chép `deploy/static-headers.txt` thành tệp `_headers` ở thư mục gốc publish.

## 5. Danh sách thông tin cần thay thế trước khi đưa lên Internet

- [ ] **Tên miền chính thức**: Thay `https://yourdomain.com` trong `index.html` (meta Open Graph, canonical), `robots.txt`, `sitemap.xml`, `config/site-config.js`, `deploy/nginx.conf.example`.
- [x] **Ảnh chân dung thật**: Đã tích hợp `assets/images/profile/image.png` vào đầu trang Portfolio và bản CV. (Gợi ý: có thể nén sang `.webp` để tối ưu thêm tốc độ tải trên di động).
- [ ] **Email liên hệ chính thức**: Điền vào trường `contact.email` trong `config/site-config.js` (hệ thống sẽ tự động kích hoạt liên kết `mailto:` cho cả nút Email và form liên hệ).
- [ ] **Liên kết TikTok**: Điền vào trường `contact.tiktokUrl` trong `config/site-config.js` khi sẵn sàng.
- [ ] **File CV PDF chính thức (tùy chọn)**: Đặt tệp PDF vào `assets/documents/cv/` và cập nhật `cv.filePath` + đổi `cv.isPrintableTemplate: false` trong `config/site-config.js` (mặc định nút Tải CV hiện mở bản CV chuẩn A4 có thể in/lưu PDF ngay).
- [ ] **Xóa tài liệu nội bộ trước khi upload**: Không đẩy `Prompt.md`, `frontchu.md`, `README.md`, `security/`, `deploy/` lên thư mục public.
