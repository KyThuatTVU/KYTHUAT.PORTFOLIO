/**
 * Site Configuration
 * Cập nhật thông tin tên miền, email, mạng xã hội và CV tại đây trước khi triển khai chính thức.
 * Lưu ý: KHÔNG lưu API key, mật khẩu hay thông tin bí mật trong tệp này.
 */
window.SITE_CONFIG = Object.freeze({
  brand: {
    fullName: 'Nguyễn Huỳnh Kỹ Thuật',
    roleVi: 'Software Engineer – Kỹ sư Phần mềm',
    roleEn: 'Software Engineer',
    academyName: 'AN TECH ACADEMY',
    academySloganVi: 'Học lập trình cùng An.',
    academySloganEn: 'Learn Programming with An.',
    locationVi: 'Vĩnh Long, Việt Nam',
    locationEn: 'Vinh Long, Vietnam',
    graduationYear: 2026
  },
  domain: 'https://yourdomain.com',
  contact: {
    email: 'nguyenhuynhkithuat84tv@gmail.com',
    emailStatusVi: 'nguyenhuynhkithuat84tv@gmail.com',
    emailStatusEn: 'nguyenhuynhkithuat84tv@gmail.com',
    githubUsername: 'KyThuatTVU',
    githubUrl: 'https://github.com/KyThuatTVU',
    tiktokHandle: '@techcungan',
    tiktokUrl: 'https://www.tiktok.com/@techcungan',
    tiktokStatusVi: '@techcungan',
    tiktokStatusEn: '@techcungan',
    zaloPhone: '0388853044',
    zaloUrl: 'https://zalo.me/0388853044'
  },
  cv: {
    // Có thể thay bằng đường dẫn file PDF chính thức: 'assets/documents/cv/Nguyen-Huynh-Ky-Thuat-CV.pdf'
    filePath: 'assets/documents/cv/Nguyen-Huynh-Ky-Thuat-CV.html',
    fileName: 'Nguyen-Huynh-Ky-Thuat-Software-Engineer-CV.html',
    isPrintableTemplate: true
  },
  defaults: {
    theme: 'light', // 'light' (60% White - 30% Blue - 10% Green buttons) | 'dark'
    language: 'vi' // 'vi' | 'en'
  }
});
