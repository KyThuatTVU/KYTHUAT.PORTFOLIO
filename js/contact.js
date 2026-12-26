/**
 * Contact & CV Action Module
 * Xử lý nút Tải CV, nút Email và nút TikTok ngay trên hàng nút đầu trang.
 */
window.PortfolioContact = (() => {
  function handleCvDownload() {
    const cfg = window.SITE_CONFIG;
    const isEn = window.PortfolioLanguage.getLang() === 'en';
    const cvPath = (cfg && cfg.cv && cfg.cv.filePath) || 'assets/documents/cv/Nguyen-Huynh-Ky-Thuat-CV.html';

    if (cfg && cfg.cv && cfg.cv.isPrintableTemplate) {
      const win = window.open(cvPath, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = cvPath;
      window.PortfolioUtils.showToast(
        isEn
          ? 'Opened printable CV preview (Print -> Save as PDF).'
          : 'Đã mở bản xem trước CV chuẩn A4 (có thể nhấn In / Lưu PDF).'
      );
      return;
    }

    const link = document.createElement('a');
    link.href = cvPath;
    link.download = (cfg && cfg.cv && cfg.cv.fileName) || 'Nguyen-Huynh-Ky-Thuat-CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleEmailAction(event) {
    const cfg = window.SITE_CONFIG;
    const isEn = window.PortfolioLanguage.getLang() === 'en';

    if (cfg && cfg.contact && cfg.contact.email) {
      const email = cfg.contact.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      window.PortfolioUtils.showToast(
        isEn ? `Email copied: ${email}` : `Đã sao chép Email: ${email}`,
        3200
      );
      if (event && event.currentTarget && event.currentTarget.tagName === 'A') {
        return;
      }
      const subject = encodeURIComponent(
        isEn ? 'Contact from Portfolio — Software Engineer' : 'Liên hệ từ Portfolio — Nguyễn Huỳnh Kỹ Thuật'
      );
      window.location.href = `mailto:${email}?subject=${subject}`;
      return;
    }

    if (event) event.preventDefault();
    window.PortfolioUtils.showToast(
      isEn
        ? 'Email is pending update in config/site-config.js.'
        : 'Email đang chờ cập nhật trong config/site-config.js.',
      3200
    );
  }

  function handleTiktokAction(event) {
    const cfg = window.SITE_CONFIG;
    const isEn = window.PortfolioLanguage.getLang() === 'en';

    if (cfg && cfg.contact && cfg.contact.tiktokUrl) {
      if (event && event.currentTarget && event.currentTarget.tagName === 'A') {
        return;
      }
      window.open(cfg.contact.tiktokUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (event) event.preventDefault();
    window.PortfolioUtils.showToast(
      isEn
        ? 'TikTok link is pending update in config/site-config.js.'
        : 'Liên kết TikTok đang chờ cập nhật trong config/site-config.js.',
      3200
    );
  }

  function handleZaloAction(event) {
    const cfg = window.SITE_CONFIG;
    const isEn = window.PortfolioLanguage.getLang() === 'en';
    const zaloPhone = (cfg && cfg.contact && cfg.contact.zaloPhone) || '0388853044';
    const zaloUrl = (cfg && cfg.contact && cfg.contact.zaloUrl) || `https://zalo.me/${zaloPhone}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(zaloPhone).catch(() => {});
    }
    window.PortfolioUtils.showToast(
      isEn ? `Zalo copied: ${zaloPhone}` : `Đã sao chép số Zalo: ${zaloPhone}`,
      3200
    );

    if (event && event.currentTarget && event.currentTarget.tagName === 'A') {
      return;
    }
    window.open(zaloUrl, '_blank', 'noopener,noreferrer');
  }

  function init() {
    const cvBtn = document.getElementById('downloadCvBtn');
    if (cvBtn) cvBtn.addEventListener('click', handleCvDownload);

    const emailBtn = document.getElementById('emailActionBtn');
    if (emailBtn) emailBtn.addEventListener('click', handleEmailAction);

    const tiktokBtn = document.getElementById('tiktokActionBtn');
    if (tiktokBtn) tiktokBtn.addEventListener('click', handleTiktokAction);

    const zaloBtn = document.getElementById('zaloActionBtn');
    if (zaloBtn) zaloBtn.addEventListener('click', handleZaloAction);
  }

  return { init };
})();
