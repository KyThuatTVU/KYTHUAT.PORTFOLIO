/**
 * Contact & CV Action Module
 * Xử lý biểu mẫu liên hệ, nút liên hệ Email, đồng bộ trạng thái cấu hình và tải CV.
 */
window.PortfolioContact = (() => {
  function syncConfigDisplay() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;

    const isEn = window.PortfolioLanguage.getLang() === 'en';
    const emailDisplay = document.getElementById('contactEmailDisplay');
    const tiktokDisplay = document.getElementById('contactTiktokDisplay');

    if (emailDisplay) {
      if (cfg.contact.email) {
        emailDisplay.innerHTML = `<a href="mailto:${window.PortfolioUtils.escapeHtml(cfg.contact.email)}" style="color:var(--blue-700);">${window.PortfolioUtils.escapeHtml(cfg.contact.email)}</a>`;
      } else {
        emailDisplay.textContent = isEn ? cfg.contact.emailStatusEn : cfg.contact.emailStatusVi;
      }
    }

    if (tiktokDisplay) {
      if (cfg.contact.tiktokUrl) {
        tiktokDisplay.innerHTML = `<a href="${window.PortfolioUtils.escapeHtml(cfg.contact.tiktokUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--blue-700);">TikTok &nearr;</a>`;
      } else {
        tiktokDisplay.textContent = isEn ? cfg.contact.tiktokStatusEn : cfg.contact.tiktokStatusVi;
      }
    }
  }

  function handleCvDownload() {
    const cfg = window.SITE_CONFIG;
    const isEn = window.PortfolioLanguage.getLang() === 'en';
    const cvPath = (cfg && cfg.cv && cfg.cv.filePath) || 'assets/documents/cv/Nguyen-Huynh-Ky-Thuat-CV.html';

    // Mở bản CV chuẩn A4 để xem trực tiếp và lưu PDF hoặc tải tệp CV PDF khi đã cập nhật
    if (cfg && cfg.cv && cfg.cv.isPrintableTemplate) {
      const win = window.open(cvPath, '_blank', 'noopener,noreferrer');
      if (!win) {
        window.location.href = cvPath;
      }
      window.PortfolioUtils.showToast(
        isEn
          ? 'Opened printable CV preview (use Print -> Save as PDF).'
          : 'Đã mở bản xem trước CV chuẩn A4 (có thể nhấn In / Lưu thành PDF).'
      );
      return;
    }

    const link = document.createElement('a');
    link.href = cvPath;
    link.download = (cfg && cfg.cv && cfg.cv.fileName) || 'Nguyen-Huynh-Ky-Thuat-CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.PortfolioUtils.showToast(
      isEn ? 'Downloading CV...' : 'Đang tải xuống hồ sơ CV...'
    );
  }

  function handleEmailAction() {
    const cfg = window.SITE_CONFIG;
    const isEn = window.PortfolioLanguage.getLang() === 'en';

    if (cfg && cfg.contact && cfg.contact.email) {
      const subject = encodeURIComponent(
        isEn ? 'Contact from Portfolio — Software Engineer Opportunity' : 'Liên hệ từ Portfolio — Nguyễn Huỳnh Kỹ Thuật'
      );
      window.location.href = `mailto:${cfg.contact.email}?subject=${subject}`;
      return;
    }

    // Khi Email đang ở trạng thái "Chờ cập nhật", điều hướng đến biểu mẫu để soạn sẵn tin nhắn
    const nameField = document.getElementById('senderName');
    if (nameField) nameField.focus();
    window.PortfolioUtils.showToast(
      isEn
        ? 'Official email is pending update in config/site-config.js. Please compose via the form or connect on GitHub.'
        : 'Email chính thức đang chờ cập nhật trong config/site-config.js. Bạn có thể soạn lời nhắn tại biểu mẫu hoặc kết nối qua GitHub.',
      4200
    );
  }

  function validateForm() {
    const isEn = window.PortfolioLanguage.getLang() === 'en';
    const fields = [
      { id: 'senderName', errId: 'errName', type: 'text' },
      { id: 'senderEmail', errId: 'errEmail', type: 'email' },
      { id: 'senderSubject', errId: 'errSubject', type: 'text' },
      { id: 'senderMessage', errId: 'errMessage', type: 'textarea' }
    ];

    let valid = true;
    const values = {};

    fields.forEach(({ id, errId, type }) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(errId);
      if (!input || !errEl) return;

      const val = input.value.trim();
      values[id] = val;
      errEl.textContent = '';

      if (!val) {
        errEl.textContent = isEn ? 'This field is required.' : 'Vui lòng nhập thông tin này.';
        valid = false;
      } else if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        errEl.textContent = isEn ? 'Please enter a valid email address.' : 'Vui lòng nhập địa chỉ email hợp lệ.';
        valid = false;
      } else if (type === 'textarea' && val.length < 10) {
        errEl.textContent = isEn ? 'Message should be at least 10 characters.' : 'Nội dung cần tối thiểu 10 ký tự.';
        valid = false;
      }
    });

    return { valid, values };
  }

  function init() {
    syncConfigDisplay();

    const cvBtn = document.getElementById('downloadCvBtn');
    if (cvBtn) cvBtn.addEventListener('click', handleCvDownload);

    const emailBtn = document.getElementById('emailActionBtn');
    if (emailBtn) emailBtn.addEventListener('click', handleEmailAction);

    const form = document.getElementById('contactForm');
    const statusBox = document.getElementById('formStatus');

    if (form) {
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const { valid, values } = validateForm();
        if (!valid) return;

        const isEn = window.PortfolioLanguage.getLang() === 'en';
        const cfg = window.SITE_CONFIG;
        const formatted = [
          `Người gửi / Sender: ${values.senderName}`,
          `Email: ${values.senderEmail}`,
          `Chủ đề / Subject: ${values.senderSubject}`,
          '',
          values.senderMessage
        ].join('\n');

        if (cfg && cfg.contact && cfg.contact.email) {
          const mailtoUrl = `mailto:${cfg.contact.email}?subject=${encodeURIComponent(values.senderSubject)}&body=${encodeURIComponent(formatted)}`;
          window.location.href = mailtoUrl;

          if (statusBox) {
            statusBox.className = 'form-status show success';
            statusBox.textContent = isEn
              ? 'Your mail client has been opened with the prepared message.'
              : 'Ứng dụng Email đã được mở với nội dung soạn sẵn.';
          }
          form.reset();
          return;
        }

        const copied = await window.PortfolioUtils.copyToClipboard(formatted);
        if (statusBox) {
          statusBox.className = 'form-status show info';
          statusBox.textContent = isEn
            ? (copied
              ? 'Official email is pending configuration. Your formatted message has been copied to clipboard so you can send it right away once updated, or reach out via GitHub.'
              : 'Message validated. Official email is pending update in config/site-config.js; you can also connect via GitHub (KyThuatTVU).')
            : (copied
              ? 'Email chính thức đang ở trạng thái chờ cập nhật. Nội dung lời nhắn chuẩn đã được sao chép vào bộ nhớ tạm để bạn gửi ngay khi cần hoặc kết nối qua GitHub (KyThuatTVU).'
              : 'Nội dung đã hợp lệ. Email chính thức đang chờ cập nhật trong config/site-config.js — bạn có thể kết nối trực tiếp qua GitHub (KyThuatTVU).');
        }
        window.PortfolioUtils.showToast(
          isEn ? 'Message validated & copied to clipboard.' : 'Đã xác thực và sao chép nội dung lời nhắn.'
        );
      });
    }

    window.addEventListener('portfolio:langchange', syncConfigDisplay);
  }

  return { init };
})();
