/**
 * Projects Module
 * Dữ liệu 6 dự án thực tế (song ngữ VI/EN), bộ lọc danh mục và hộp thoại xem chi tiết.
 */
window.PortfolioProjects = (() => {
  const PROJECTS = [
    {
      id: 'restaurant-ai',
      category: 'ai',
      image: 'assets/images/projects/restaurant-ai.svg',
      github: 'https://github.com/KyThuatTVU',
      techs: ['System Design', 'Web App', 'Database', 'AI Recommendation'],
      vi: {
        categoryLabel: 'AI & Quản lý',
        title: 'Hệ thống quản lý nhà hàng kết hợp gợi ý sản phẩm cá nhân hóa',
        summary: 'Hệ thống quản lý vận hành nhà hàng toàn diện tích hợp thuật toán gợi ý món ăn cá nhân hóa theo hành vi và sở thích khách hàng.',
        role: 'Phân tích yêu cầu, Thiết kế hệ thống & Phát triển phần mềm',
        problem: 'Nhà hàng thường gặp khó khăn trong đồng bộ đơn hàng, quản lý bàn và nâng cao giá trị đơn hàng do thiếu gợi ý phù hợp cho từng thực khách.',
        solution: 'Xây dựng hệ thống quản lý thực đơn, bàn, hóa đơn và kho kết hợp mô-đun gợi ý món ăn cá nhân hóa dựa trên lịch sử gọi món và đặc trưng sản phẩm.',
        highlights: [
          'Quản lý quy trình đặt bàn, gọi món, thanh toán và báo cáo doanh thu tập trung.',
          'Gợi ý món ăn cá nhân hóa giúp tối ưu trải nghiệm khách hàng.',
          'Cơ sở dữ liệu chuẩn hóa đảm bảo truy vấn nhanh và minh bạch số liệu.'
        ]
      },
      en: {
        categoryLabel: 'AI & Management',
        title: 'Restaurant Management System with Personalized Product Recommendations',
        summary: 'Comprehensive restaurant operations platform integrated with a personalized dish recommendation module tailored to customer preferences.',
        role: 'Requirement Analysis, System Design & Software Development',
        problem: 'Restaurants often struggle to synchronize table orders, billing, and tailored menu recommendations for returning guests.',
        solution: 'Engineered a unified management system for menus, tables, invoices, and analytics combined with a personalized recommendation engine.',
        highlights: [
          'Centralized management of table booking, ordering, billing, and revenue reporting.',
          'Personalized menu recommendations enhancing customer experience.',
          'Normalized relational database schema for fast, reliable operational queries.'
        ]
      }
    },
    {
      id: 'tvu-it-faculty',
      category: 'web',
      image: 'assets/images/projects/tvu-it-faculty.svg',
      github: 'https://github.com/KyThuatTVU',
      techs: ['Web System', 'Information Architecture', 'Database', 'Responsive UI'],
      vi: {
        categoryLabel: 'Hệ thống Web',
        title: 'Website Quản lý Khoa CNTT – TVU',
        summary: 'Nền tảng web phục vụ quản lý thông tin, thông báo học thuật, giảng viên và hoạt động chuyên môn tại Khoa Công nghệ thông tin – Đại học Trà Vinh.',
        role: 'Thiết kế kiến trúc thông tin & Phát triển ứng dụng web',
        problem: 'Thông tin học thuật, lịch trình và tài nguyên khoa cần một cổng quản trị thống nhất, dễ tra cứu cho giảng viên và sinh viên.',
        solution: 'Thiết kế hệ thống quản trị nội dung và hiển thị thông tin khoa có phân quyền rõ ràng, giao diện chuẩn mực và tương thích mọi thiết bị.',
        highlights: [
          'Tổ chức danh mục tin tức, thông báo, chương trình đào tạo và đội ngũ khoa học.',
          'Cấu trúc quản trị phân quyền giúp cập nhật nội dung thuận tiện và an toàn.',
          'Tối ưu trải nghiệm tra cứu nhanh trên cả máy tính và điện thoại.'
        ]
      },
      en: {
        categoryLabel: 'Web System',
        title: 'IT Faculty Management Website – TVU',
        summary: 'Academic web portal managing announcements, faculty profiles, and departmental operations for the Faculty of Information Technology at Tra Vinh University.',
        role: 'Information Architecture & Web Application Development',
        problem: 'Academic announcements, schedules, and faculty resources needed a unified, easy-to-navigate management portal for staff and students.',
        solution: 'Built a role-based departmental web platform with structured content management and responsive access across devices.',
        highlights: [
          'Structured directories for academic news, programs, and faculty information.',
          'Role-based administration streamlining content publishing and maintenance.',
          'Fast, responsive interface across desktop and mobile devices.'
        ]
      }
    },
    {
      id: 'celras-chatbot',
      category: 'ai',
      image: 'assets/images/projects/celras-chatbot.svg',
      github: 'https://github.com/KyThuatTVU',
      techs: ['AI Chatbot', 'NLP', 'Knowledge Base', 'Web Integration'],
      vi: {
        categoryLabel: 'AI & Chatbot',
        title: 'CELRAS TVU – Chatbot AI',
        summary: 'Trợ lý ảo ứng dụng trí tuệ nhân tạo hỗ trợ giải đáp câu hỏi tự động 24/7, giảm tải công tác tư vấn thủ công cho đơn vị đào tạo.',
        role: 'Thiết kế luồng hội thoại AI & Tích hợp hệ thống',
        problem: 'Số lượng câu hỏi lặp lại lớn khiến đội ngũ hỗ trợ mất nhiều thời gian phản hồi và người dùng phải chờ đợi ngoài giờ hành chính.',
        solution: 'Xây dựng Chatbot AI kết hợp cơ sở tri thức chuẩn hóa, hiểu ngữ cảnh câu hỏi tiếng Việt và phản hồi tức thì, chính xác.',
        highlights: [
          'Xử lý câu hỏi ngôn ngữ tự nhiên tiếng Việt mạch lạc, phản hồi nhanh.',
          'Cơ sở tri thức dễ mở rộng và cập nhật theo từng giai đoạn vận hành.',
          'Giao diện hội thoại trực quan, dễ dàng tích hợp lên nền tảng web.'
        ]
      },
      en: {
        categoryLabel: 'AI & Chatbot',
        title: 'CELRAS TVU – AI Chatbot',
        summary: 'AI-powered virtual assistant providing 24/7 automated Q&A support, significantly reducing repetitive manual inquiries.',
        role: 'AI Conversation Flow Design & System Integration',
        problem: 'High volumes of repetitive questions created bottlenecks for support teams and delayed responses outside office hours.',
        solution: 'Developed an AI Chatbot backed by a structured knowledge base capable of understanding Vietnamese queries and answering accurately in real time.',
        highlights: [
          'Natural Vietnamese query understanding with rapid response times.',
          'Maintainable knowledge base easy to expand as policies evolve.',
          'Clean conversational widget ready for seamless web embedding.'
        ]
      }
    },
    {
      id: 'happykids-students',
      category: 'management',
      image: 'assets/images/projects/happykids-mgmt.svg',
      github: 'https://github.com/KyThuatTVU',
      techs: ['Software Engineering', 'Student Records', 'Database', 'Digitization'],
      vi: {
        categoryLabel: 'Quản lý',
        title: 'Phần mềm quản lý học viên HappyKidsCK',
        summary: 'Giải pháp số hóa quản lý hồ sơ học viên, phân lớp, lịch học và theo dõi thông tin phụ huynh tập trung tại HappyKidsCK.',
        role: 'Phân tích nghiệp vụ HR/IT & Phát triển phần mềm',
        problem: 'Lưu trữ hồ sơ học viên rời rạc trên sổ sách và bảng tính dễ phát sinh trùng lặp, khó tra cứu nhanh khi vận hành nhiều lớp.',
        solution: 'Xây dựng phần mềm quản lý học viên tập trung giúp chuẩn hóa hồ sơ, phân lớp linh hoạt và tra cứu thông tin học viên tức thì.',
        highlights: [
          'Quản lý tập trung hồ sơ học viên, thông tin phụ huynh và lịch sử học tập.',
          'Phân lớp, sắp xếp lịch học và cập nhật trạng thái học viên nhanh chóng.',
          'Chuẩn hóa cơ sở dữ liệu phục vụ báo cáo vận hành tại HappyKidsCK.'
        ]
      },
      en: {
        categoryLabel: 'Management',
        title: 'HappyKidsCK Student Management Software',
        summary: 'Centralized platform digitizing student profiles, class assignments, schedules, and parent contacts at HappyKidsCK.',
        role: 'HR/IT Business Analysis & Software Development',
        problem: 'Scattered student files across notebooks and spreadsheets caused duplicates and slow lookup across multiple classes.',
        solution: 'Built a unified student management system standardizing profiles, class rosters, and rapid record search.',
        highlights: [
          'Centralized management of student profiles, parent details, and learning history.',
          'Streamlined class grouping, scheduling, and enrollment status updates.',
          'Clean relational data structure supporting daily operations at HappyKidsCK.'
        ]
      }
    },
    {
      id: 'happykids-attendance',
      category: 'management',
      image: 'assets/images/projects/happykids-attendance.svg',
      github: 'https://github.com/KyThuatTVU',
      techs: ['Attendance System', 'Reporting', 'Database', 'Process Automation'],
      vi: {
        categoryLabel: 'Quản lý',
        title: 'Phần mềm điểm danh HappyKidsCK',
        summary: 'Ứng dụng chuyên biệt phục vụ điểm danh học viên theo từng buổi học, theo dõi chuyên cần và tự động tổng hợp báo cáo định kỳ.',
        role: 'Phân tích quy trình & Phát triển phần mềm',
        problem: 'Điểm danh thủ công trên giấy tốn thời gian kiểm đếm, dễ sai sót khi tổng hợp số buổi học vào cuối tháng.',
        solution: 'Phát triển phần mềm điểm danh nhanh theo ca học, ghi nhận trạng thái có mặt/vắng/trễ theo thời gian thực và tự động xuất thống kê.',
        highlights: [
          'Điểm danh nhanh theo từng lớp và từng buổi học ngay trên thiết bị.',
          'Theo dõi tỷ lệ chuyên cần và lịch sử vắng/có mặt minh bạch.',
          'Tự động tổng hợp báo cáo định kỳ, giảm sai sót nhập liệu thủ công.'
        ]
      },
      en: {
        categoryLabel: 'Management',
        title: 'HappyKidsCK Attendance Software',
        summary: 'Dedicated attendance tracking application for session check-ins, real-time status monitoring, and automated periodic reports.',
        role: 'Workflow Analysis & Software Development',
        problem: 'Paper-based attendance tracking was slow and prone to errors during end-of-month reconciliation.',
        solution: 'Developed a dedicated session check-in application logging present/absent/late statuses in real time with automated summaries.',
        highlights: [
          'Fast per-class and per-session attendance check-in.',
          'Transparent attendance rate tracking and session history.',
          'Automated periodic reporting reducing manual reconciliation effort.'
        ]
      }
    },
    {
      id: 'thaovy-bus',
      category: 'web',
      image: 'assets/images/projects/thaovy-bus.svg',
      github: 'https://github.com/KyThuatTVU',
      techs: ['Web Application', 'Booking Flow', 'Database Design', 'UX/UI'],
      vi: {
        categoryLabel: 'Hệ thống Web',
        title: 'Website Nhà xe Thảo Vy',
        summary: 'Website giới thiệu dịch vụ vận tải hành khách, tra cứu tuyến đường, giờ xuất bến và hỗ trợ đặt vé trực tuyến thuận tiện.',
        role: 'Thiết kế hệ thống & Phát triển ứng dụng web',
        problem: 'Hành khách cần kênh tra cứu lịch trình minh bạch và đặt chỗ nhanh chóng thay vì chỉ liên hệ qua điện thoại truyền thống.',
        solution: 'Xây dựng ứng dụng web với luồng tìm chuyến, xem giá vé, chọn lộ trình và gửi yêu cầu đặt vé rõ ràng, thân thiện trên thiết bị di động.',
        highlights: [
          'Tra cứu tuyến xe, lịch trình và thông tin điểm đón/trả trực quan.',
          'Quy trình đặt vé tinh gọn, tối ưu trải nghiệm người dùng trên di động.',
          'Bố cục rõ ràng giúp tăng độ tin cậy cho thương hiệu vận tải.'
        ]
      },
      en: {
        categoryLabel: 'Web System',
        title: 'Thao Vy Coach Lines Website',
        summary: 'Passenger transport web application for browsing routes, departure schedules, and convenient online ticket booking.',
        role: 'System Design & Web Application Development',
        problem: 'Passengers needed a transparent digital channel to inspect schedules and book seats rather than relying solely on phone calls.',
        solution: 'Created a mobile-friendly web platform with route lookup, fare transparency, and a streamlined booking workflow.',
        highlights: [
          'Clear route, timetable, and pickup/drop-off lookup.',
          'Streamlined mobile-first ticket booking experience.',
          'Trustworthy, clean interface elevating brand credibility.'
        ]
      }
    },
    {
      id: 'tvu-library-bot',
      category: 'ai',
      image: 'assets/images/projects/tvu-library-bot.svg',
      github: 'https://github.com/KyThuatTVU',
      techs: ['AI Chatbot', 'Information Retrieval', 'Library Services', 'Automation'],
      vi: {
        categoryLabel: 'AI & Chatbot',
        title: 'Chatbot tư vấn bạn đọc – Thư viện TVU',
        summary: 'Hệ thống trợ lý AI hỗ trợ sinh viên và bạn đọc tra cứu hướng dẫn mượn/trả tài liệu, nội quy và dịch vụ tại Thư viện Đại học Trà Vinh.',
        role: 'Nghiên cứu giải pháp AI & Phát triển hệ thống',
        problem: 'Bạn đọc mới thường gặp nhiều thắc mắc về quy trình làm thẻ, tra cứu giáo trình, mượn trả sách và thời gian hoạt động thư viện.',
        solution: 'Phát triển Chatbot tư vấn chuyên biệt cho nghiệp vụ thư viện, cung cấp hướng dẫn từng bước nhanh chóng và chính xác.',
        highlights: [
          'Giải đáp tự động các quy trình mượn/trả tài liệu và dịch vụ thư viện.',
          'Hỗ trợ bạn đọc tra cứu thông tin nhanh mà không cần xếp hàng chờ đợi.',
          'Giảm áp lực tư vấn cơ bản cho cán bộ thư viện trong mùa cao điểm.'
        ]
      },
      en: {
        categoryLabel: 'AI & Chatbot',
        title: 'Reader Advisory Chatbot – TVU Library',
        summary: 'AI assistant helping students and readers navigate borrowing rules, library services, and resource lookup at Tra Vinh University Library.',
        role: 'AI Solution Research & Software Development',
        problem: 'New students frequently had questions about library cards, borrowing policies, book lookup, and operating hours.',
        solution: 'Engineered a domain-specific library advisory chatbot delivering step-by-step guidance instantaneously.',
        highlights: [
          'Automated guidance for borrowing/returning procedures and library rules.',
          'Instant self-service lookup reducing wait times for students.',
          'Relieves repetitive front-desk inquiries during peak academic periods.'
        ]
      }
    }
  ];

  let activeFilter = 'all';
  let activeModalId = null;

  function renderGrid() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    const lang = window.PortfolioLanguage.getLang();
    const filtered = activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeFilter);

    const { escapeHtml } = window.PortfolioUtils;

    grid.innerHTML = filtered.map((project) => {
      const content = project[lang];
      const techsHtml = project.techs
        .map((tech) => `<span class="badge badge-blue">${escapeHtml(tech)}</span>`)
        .join('');

      return `
        <article class="card project-card reveal is-visible" data-project-id="${escapeHtml(project.id)}" tabindex="0" role="button" aria-label="${escapeHtml(content.title)}">
          <div class="project-thumb">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(content.title)}" width="640" height="360" loading="lazy" decoding="async">
            <span class="badge badge-solid-blue project-cat-badge">${escapeHtml(content.categoryLabel)}</span>
          </div>
          <div class="project-body">
            <h3 class="card-title">${escapeHtml(content.title)}</h3>
            <p class="project-summary">${escapeHtml(content.summary)}</p>
            <div class="project-techs" style="margin-bottom:0;">${techsHtml}</div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.project-card').forEach((card) => {
      const id = card.getAttribute('data-project-id');
      card.addEventListener('click', () => openModal(id));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openModal(id);
        }
      });
    });
  }

  function renderModalContent(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    const lang = window.PortfolioLanguage.getLang();
    const content = project[lang];
    const { escapeHtml } = window.PortfolioUtils;

    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    if (!modalCategory || !modalTitle || !modalBody) return;

    modalCategory.textContent = content.categoryLabel;
    modalTitle.textContent = content.title;

    const labels = lang === 'en'
      ? {
          role: 'Role & Scope',
          problem: 'Problem Context',
          solution: 'Engineering Solution',
          highlights: 'Key Highlights',
          tech: 'Core Technologies & Focus',
          github: 'View Repositories on GitHub'
        }
      : {
          role: 'Vai trò triển khai',
          problem: 'Bài toán thực tế',
          solution: 'Giải pháp kỹ thuật',
          highlights: 'Điểm nổi bật chính',
          tech: 'Công nghệ & Trọng tâm',
          github: 'Xem mã nguồn trên GitHub'
        };

    const highlightsHtml = content.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const techsHtml = project.techs
      .map((tech) => `<span class="badge badge-blue">${escapeHtml(tech)}</span>`)
      .join('');

    modalBody.innerHTML = `
      <img class="modal-image" src="${escapeHtml(project.image)}" alt="${escapeHtml(content.title)}" width="640" height="360">
      <div class="modal-section">
        <h4>${escapeHtml(labels.role)}</h4>
        <p class="card-text"><strong>${escapeHtml(content.role)}</strong></p>
      </div>
      <div class="modal-section">
        <h4>${escapeHtml(labels.problem)}</h4>
        <p class="card-text">${escapeHtml(content.problem)}</p>
      </div>
      <div class="modal-section">
        <h4>${escapeHtml(labels.solution)}</h4>
        <p class="card-text">${escapeHtml(content.solution)}</p>
      </div>
      <div class="modal-section">
        <h4>${escapeHtml(labels.highlights)}</h4>
        <ul class="bullet-list">${highlightsHtml}</ul>
      </div>
      <div class="modal-section">
        <h4>${escapeHtml(labels.tech)}</h4>
        <div class="tag-cloud">${techsHtml}</div>
      </div>
      <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:22px; flex-wrap:wrap;">
        <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          ${escapeHtml(labels.github)} &nearr;
        </a>
      </div>
    `;
  }

  function openModal(projectId) {
    const backdrop = document.getElementById('projectModal');
    if (!backdrop) return;
    activeModalId = projectId;
    renderModalContent(projectId);
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('modalCloseBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const backdrop = document.getElementById('projectModal');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeModalId = null;
  }

  function init() {
    renderGrid();

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        document.querySelectorAll('.filter-btn').forEach((item) => {
          const isActive = item === btn;
          item.classList.toggle('active', isActive);
          item.setAttribute('aria-selected', String(isActive));
        });
        renderGrid();
      });
    });

    const backdrop = document.getElementById('projectModal');
    const closeBtn = document.getElementById('modalCloseBtn');

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
    if (backdrop) {
      backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) closeModal();
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && activeModalId) {
        closeModal();
      }
    });

    window.addEventListener('portfolio:langchange', () => {
      renderGrid();
      if (activeModalId) renderModalContent(activeModalId);
    });
  }

  return { init };
})();
