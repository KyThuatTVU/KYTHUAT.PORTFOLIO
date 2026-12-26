/**
 * Projects Module
 * Bố cục thẻ ngang tối giản kiểu kỹ sư (không dùng ảnh minh họa giả),
 * phân tách rõ: Đồ án tốt nghiệp (1) & Dự án thực hiện cho khách hàng (7).
 */
window.PortfolioProjects = (() => {
  const GROUPS = [
    {
      key: 'thesis',
      vi: 'Đồ án tốt nghiệp',
      en: 'Graduation Thesis'
    },
    {
      key: 'client',
      vi: 'Dự án thực hiện cho khách hàng',
      en: 'Client Projects'
    }
  ];

  const PROJECTS = [
    // 01. ĐỒ ÁN TỐT NGHIỆP
    {
      id: 'restaurant-ai',
      number: '01',
      category: 'thesis',
      featured: true,
      github: 'https://github.com/KyThuatTVU',
      techs: ['Node.js', 'Express.js', 'React', 'MySQL', 'RESTful API', 'Recommendation'],
      vi: {
        categoryLabel: 'Đồ án tốt nghiệp • 9.8/10',
        title: 'Hệ thống quản lý nhà hàng kết hợp gợi ý sản phẩm cá nhân hóa',
        summary: 'Ứng dụng web quản lý vận hành nhà hàng tích hợp gợi ý món ăn cá nhân hóa cho khách hàng.',
        role: 'Đồ án tốt nghiệp (9.8/10) — Phân tích yêu cầu, Thiết kế hệ thống & Phát triển phần mềm',
        problem: 'Nhà hàng thường gặp khó khăn trong đồng bộ đơn hàng, quản lý bàn và nâng cao trải nghiệm gọi món do thiếu gợi ý phù hợp cho từng thực khách.',
        solution: 'Xây dựng hệ thống quản lý thực đơn, bàn, hóa đơn và doanh thu kết hợp mô-đun gợi ý món ăn cá nhân hóa dựa trên lịch sử gọi món và đặc trưng sản phẩm.',
        highlights: [
          'Quản lý thực đơn, bàn ăn, đặt món, hóa đơn và thống kê doanh thu tập trung.',
          'Tích hợp mô-đun gợi ý món ăn cá nhân hóa dựa trên lịch sử gọi món và đặc trưng sản phẩm.',
          'Thiết kế cơ sở dữ liệu quan hệ chuẩn hóa, xây dựng RESTful API xử lý CRUD và phân quyền vai trò.'
        ]
      },
      en: {
        categoryLabel: 'Graduation Thesis • 9.8/10',
        title: 'Restaurant Management System with Personalized Product Recommendations',
        summary: 'Web application managing restaurant operations integrated with personalized dish recommendations.',
        role: 'Graduation Thesis (9.8/10) — Requirement Analysis, System Design & Software Development',
        problem: 'Restaurants often struggle to synchronize table orders, billing, and tailored menu recommendations for returning guests.',
        solution: 'Engineered a unified system for menus, tables, invoices, and analytics combined with a personalized dish recommendation module.',
        highlights: [
          'Centralized management of menus, tables, orders, invoices, and revenue summaries.',
          'Personalized dish recommendations powered by order history and item attributes.',
          'Normalized relational database schema with CRUD RESTful APIs and role-based access.'
        ]
      }
    },

    // 02. DỰ ÁN KHÁCH HÀNG
    {
      id: 'celras-chatbot',
      number: '02',
      category: 'client',
      github: 'https://github.com/KyThuatTVU',
      techs: ['AI Chatbot', 'RAG', 'NLP', 'JavaScript', 'RESTful API'],
      vi: {
        categoryLabel: 'Dự án khách hàng',
        title: 'CELRAS TVU – Chatbot AI',
        summary: 'Trợ lý hỏi đáp tự động ứng dụng AI hỗ trợ sinh viên và bạn đọc tra cứu thông tin nhanh chóng 24/7.',
        role: 'Thiết kế luồng hội thoại AI & Tích hợp hệ thống',
        problem: 'Số lượng câu hỏi lặp lại lớn khiến đội ngũ hỗ trợ mất nhiều thời gian phản hồi và người dùng phải chờ đợi ngoài giờ hành chính.',
        solution: 'Xây dựng Chatbot AI kết hợp cơ sở tri thức chuẩn hóa (RAG), hiểu ngữ cảnh câu hỏi tiếng Việt và phản hồi tức thì.',
        highlights: [
          'Xây dựng luồng hỏi đáp tiếng Việt tự nhiên kết hợp cơ sở tri thức chuẩn hóa (RAG).',
          'Giảm tải công tác giải đáp các câu hỏi lặp lại về quy trình, học liệu và dịch vụ hỗ trợ.',
          'Tích hợp giao diện hội thoại trực quan, dễ sử dụng trên cả máy tính và điện thoại.'
        ]
      },
      en: {
        categoryLabel: 'Client Project',
        title: 'CELRAS TVU – AI Chatbot',
        summary: 'AI-powered Q&A virtual assistant providing 24/7 automated information lookup for students and readers.',
        role: 'AI Conversation Flow Design & System Integration',
        problem: 'High volumes of repetitive inquiries slowed down manual support teams and delayed answers outside office hours.',
        solution: 'Built a RAG-backed Vietnamese AI Chatbot with a structured knowledge base for accurate, real-time responses.',
        highlights: [
          'Natural Vietnamese Q&A pipeline powered by a structured RAG knowledge base.',
          'Reduces repetitive inquiries covering procedures, learning resources, and support services.',
          'Clean conversational interface responsive across desktop and mobile devices.'
        ]
      }
    },
    {
      id: 'tvu-it-faculty',
      number: '03',
      category: 'client',
      github: 'https://github.com/KyThuatTVU',
      techs: ['PHP', 'MVC', 'MySQL', 'HTML5 / CSS3', 'JavaScript'],
      vi: {
        categoryLabel: 'Dự án khách hàng',
        title: 'Website Giới thiệu và Quản lý Khoa Công nghệ Thông tin, Đại học Trà Vinh',
        summary: 'Cổng thông tin và quản lý hoạt động học thuật, thông báo, giảng viên và chương trình đào tạo cấp khoa.',
        role: 'Thiết kế kiến trúc thông tin & Phát triển ứng dụng web',
        problem: 'Thông tin học thuật, lịch trình và tài nguyên khoa cần một cổng quản trị thống nhất, dễ tra cứu cho giảng viên và sinh viên.',
        solution: 'Thiết kế hệ thống quản trị nội dung theo mô hình MVC có phân quyền rõ ràng, giao diện chuẩn mực và tương thích mọi thiết bị.',
        highlights: [
          'Xây dựng trang quản trị nội dung có phân quyền cho quản trị viên và biên tập nội dung.',
          'Tổ chức danh mục tin tức, thông báo học thuật, đội ngũ giảng viên và tài nguyên tra cứu rõ ràng.',
          'Thiết kế giao diện tương thích đa thiết bị, tối ưu tốc độ tải trang và trải nghiệm tra cứu.'
        ]
      },
      en: {
        categoryLabel: 'Client Project',
        title: 'IT Faculty Introduction & Management Website – Tra Vinh University',
        summary: 'Departmental web portal managing announcements, faculty profiles, and academic programs.',
        role: 'Information Architecture & Web Application Development',
        problem: 'Academic announcements, schedules, and departmental resources needed a unified, searchable management portal.',
        solution: 'Implemented an MVC content management web portal with role-based permissions and responsive design.',
        highlights: [
          'Role-based admin dashboard for content managers and faculty staff.',
          'Structured directories for academic announcements, curriculum details, and faculty profiles.',
          'Fast, responsive web layout optimized for quick lookup on any screen.'
        ]
      }
    },
    {
      id: 'happykids-students',
      number: '04',
      category: 'client',
      github: 'https://github.com/KyThuatTVU',
      techs: ['Node.js', 'Express.js', 'MySQL', 'CRUD', 'RESTful API'],
      vi: {
        categoryLabel: 'Dự án khách hàng',
        title: 'Phần mềm quản lý học viên HappyKidsCK',
        summary: 'Phần mềm số hóa quản lý hồ sơ học viên, phân lớp, lịch học và thông tin phụ huynh tại trung tâm.',
        role: 'Phân tích nghiệp vụ & Phát triển phần mềm',
        problem: 'Lưu trữ hồ sơ học viên rời rạc trên sổ sách và bảng tính dễ phát sinh trùng lặp, khó tra cứu nhanh khi vận hành nhiều lớp.',
        solution: 'Xây dựng phần mềm quản lý học viên tập trung giúp chuẩn hóa hồ sơ, phân lớp linh hoạt và tra cứu thông tin tức thì.',
        highlights: [
          'Chuẩn hóa lưu trữ hồ sơ học viên tập trung thay thế quản lý rời rạc trên sổ sách và bảng tính.',
          'Hỗ trợ phân lớp, cập nhật trạng thái học tập và tra cứu nhanh thông tin phụ huynh.',
          'Thiết kế cơ sở dữ liệu rõ ràng phục vụ quản lý vận hành hằng ngày tại đơn vị.'
        ]
      },
      en: {
        categoryLabel: 'Client Project',
        title: 'HappyKidsCK Student Management Software',
        summary: 'Operational software digitizing student records, class assignments, schedules, and parent contacts.',
        role: 'Business Analysis & Software Development',
        problem: 'Scattered student files across notebooks and spreadsheets caused duplicates and slow lookup across classes.',
        solution: 'Built a centralized student management system standardizing profiles, class rosters, and rapid search.',
        highlights: [
          'Centralized digital student profiles replacing fragmented paper logs and spreadsheets.',
          'Streamlined class grouping, enrollment updates, and quick parent contact lookup.',
          'Clean relational MySQL schema supporting daily center operations.'
        ]
      }
    },
    {
      id: 'happykids-attendance',
      number: '05',
      category: 'client',
      github: 'https://github.com/KyThuatTVU',
      techs: ['Node.js', 'Express.js', 'MySQL', 'CRUD', 'Reporting'],
      vi: {
        categoryLabel: 'Dự án khách hàng',
        title: 'Phần mềm điểm danh HappyKidsCK',
        summary: 'Ứng dụng điểm danh học viên theo từng buổi học, theo dõi chuyên cần và tự động tổng hợp báo cáo.',
        role: 'Phân tích quy trình & Phát triển phần mềm',
        problem: 'Điểm danh thủ công trên giấy tốn thời gian kiểm đếm, dễ sai sót khi tổng hợp số buổi học vào cuối tháng.',
        solution: 'Phát triển phần mềm điểm danh nhanh theo ca học, ghi nhận trạng thái theo thời gian thực và tự động xuất thống kê định kỳ.',
        highlights: [
          'Ghi nhận trạng thái điểm danh (có mặt, vắng, trễ) theo từng lớp và từng ca học nhanh chóng.',
          'Lưu trữ lịch sử chuyên cần minh bạch, hỗ trợ tra cứu theo ngày và theo học viên.',
          'Tự động tổng hợp dữ liệu điểm danh định kỳ, giảm sai sót kiểm đếm thủ công.'
        ]
      },
      en: {
        categoryLabel: 'Client Project',
        title: 'HappyKidsCK Attendance Software',
        summary: 'Dedicated session check-in software tracking student attendance and generating periodic reports.',
        role: 'Workflow Analysis & Software Development',
        problem: 'Manual paper attendance sheets were slow to tally and prone to end-of-month reconciliation errors.',
        solution: 'Developed a dedicated session attendance tool logging statuses in real time with automated summaries.',
        highlights: [
          'Fast per-class and per-session attendance check-in (present, absent, late).',
          'Transparent attendance history searchable by date and student.',
          'Automated periodic reporting reducing manual tallying errors.'
        ]
      }
    },
    {
      id: 'happykids-hr',
      number: '06',
      category: 'client',
      github: 'https://github.com/KyThuatTVU',
      techs: ['Node.js', 'Express.js', 'MySQL', 'Multi-Branch', 'HR Management'],
      vi: {
        categoryLabel: 'Dự án khách hàng',
        title: 'Phần mềm quản lý nhân viên HappyKidsCK (Cơ sở Tân Nhựt & Càng Long)',
        summary: 'Hệ thống quản lý hồ sơ nhân sự, phân ca, theo dõi làm việc và tổng hợp dữ liệu tập trung cho 2 cơ sở Tân Nhựt và Càng Long của HappyKidsCK.',
        role: 'Phân tích nghiệp vụ & Phát triển phần mềm (Giám sát: Bà Nguyễn Thị Kiều – Giám đốc HappyKidsCK)',
        problem: 'Vận hành song song 2 cơ sở Tân Nhựt và Càng Long khiến việc tổng hợp hồ sơ nhân viên, phân công nhân sự và báo cáo gặp khó khăn khi quản lý rời rạc.',
        solution: 'Xây dựng phần mềm quản lý nhân viên đa cơ sở tập trung, phân tách rõ dữ liệu từng chi nhánh và hỗ trợ ban giám đốc theo dõi, tổng hợp nhanh chóng.',
        highlights: [
          'Thực hiện dưới sự giám sát trực tiếp của Giám đốc: Bà Nguyễn Thị Kiều (Trung tâm HappyKidsCK).',
          'Quản lý tập trung hồ sơ nhân viên, phân công công việc và theo dõi nhân sự tại 2 cơ sở Tân Nhựt và Càng Long.',
          'Chuẩn hóa dữ liệu nhân sự liên cơ sở, giúp tra cứu nhanh và hỗ trợ tổng hợp báo cáo quản trị chính xác.'
        ]
      },
      en: {
        categoryLabel: 'Client Project',
        title: 'HappyKidsCK Employee Management Software (Tan Nhut & Cang Long Branches)',
        summary: 'Centralized HR management software handling staff profiles, scheduling, and cross-branch reporting for HappyKidsCK Tan Nhut and Cang Long branches.',
        role: 'Business Analysis & Software Development (Supervisor: Ms. Nguyen Thi Kieu – Director, HappyKidsCK)',
        problem: 'Operating two branches simultaneously (Tan Nhut and Cang Long) made staff tracking, scheduling, and consolidated HR reporting difficult across separate records.',
        solution: 'Developed a centralized multi-branch employee management system separating branch records while providing unified director-level oversight and reporting.',
        highlights: [
          'Supervised directly by Director Ms. Nguyen Thi Kieu (HappyKidsCK Center).',
          'Centralized employee records, shift assignments, and HR tracking across both Tan Nhut and Cang Long branches.',
          'Standardized cross-branch HR data for rapid lookup and accurate management reporting.'
        ]
      }
    },
    {
      id: 'thaovy-bus',
      number: '07',
      category: 'client',
      github: 'https://github.com/KyThuatTVU',
      techs: ['React', 'Tailwind CSS', 'JavaScript', 'RESTful API', 'Responsive UI'],
      vi: {
        categoryLabel: 'Dự án khách hàng',
        title: 'Website Giới thiệu và Quản lý Nhà xe Thảo Vy',
        summary: 'Website giới thiệu dịch vụ vận tải hành khách, tra cứu tuyến đường, lịch xuất bến và hỗ trợ đặt vé trực tuyến.',
        role: 'Thiết kế hệ thống & Phát triển ứng dụng web (Giám sát: Anh Duy Phong – Chủ Nhà xe Thảo Vy)',
        problem: 'Hành khách cần kênh tra cứu lịch trình minh bạch và đặt chỗ nhanh chóng thay vì chỉ liên hệ qua điện thoại truyền thống.',
        solution: 'Xây dựng ứng dụng web với luồng tìm chuyến, xem lộ trình và gửi yêu cầu đặt vé tinh gọn, thân thiện trên thiết bị di động.',
        highlights: [
          'Thực hiện dưới sự giám sát trực tiếp của Anh Duy Phong – Chủ Nhà xe Thảo Vy.',
          'Hiển thị rõ ràng danh sách tuyến xe, giờ khởi hành, điểm đón/trả và thông tin liên hệ nhà xe.',
          'Xây dựng luồng tìm chuyến và gửi yêu cầu đặt vé tinh gọn, dễ thao tác trên điện thoại.',
          'Thiết kế giao diện trực quan, tốc độ tải nhanh giúp nâng cao độ tin cậy thương hiệu.'
        ]
      },
      en: {
        categoryLabel: 'Client Project',
        title: 'Thao Vy Coach Lines Introduction & Management Website',
        summary: 'Passenger transport website for browsing routes, departure times, and submitting online ticket bookings.',
        role: 'System Design & Web Application Development (Supervisor: Mr. Duy Phong – Owner, Thao Vy Coach Lines)',
        problem: 'Passengers needed a transparent digital channel to check schedules and reserve seats beyond phone calls.',
        solution: 'Built a mobile-friendly booking website with clear route timetables and a streamlined reservation flow.',
        highlights: [
          'Supervised directly by Mr. Duy Phong – Owner of Thao Vy Coach Lines.',
          'Clear listing of bus routes, departure schedules, pickup/drop-off points, and contact info.',
          'Mobile-first trip lookup and streamlined ticket reservation flow.',
          'Fast, clean interface strengthening brand credibility.'
        ]
      }
    },
    {
      id: 'ilingo-students',
      number: '08',
      category: 'client',
      github: 'https://github.com/KyThuatTVU',
      techs: ['Google Apps Script', 'Google Sheets', 'JavaScript', 'HTML5 / CSS3', 'Automation'],
      vi: {
        categoryLabel: 'Dự án khách hàng',
        title: 'Phần mềm App Script Quản lý Học viên – Trung tâm Ngoại ngữ iLINGO',
        summary: 'Phần mềm phát triển trên nền tảng Google Apps Script hỗ trợ quản lý hồ sơ học viên, lớp học và tự động hóa quy trình vận hành cho Trung tâm Ngoại ngữ iLINGO.',
        role: 'Phân tích nghiệp vụ & Phát triển phần mềm (Giám sát: Ông Huỳnh Văn Diển – Giám đốc Trung tâm Ngoại ngữ iLINGO)',
        problem: 'Quản lý danh sách học viên, phân lớp và tổng hợp dữ liệu thủ công trên nhiều bảng tính rời rạc dễ phát sinh sai sót và tốn thời gian tra cứu.',
        solution: 'Xây dựng ứng dụng web nội bộ bằng Google Apps Script kết nối trực tiếp Google Sheets giúp nhập liệu chuẩn hóa, tra cứu nhanh và tự động tổng hợp báo cáo.',
        highlights: [
          'Thực hiện dưới sự giám sát trực tiếp của Giám đốc: Ông Huỳnh Văn Diển (Trung tâm Ngoại ngữ iLINGO).',
          'Số hóa quản lý hồ sơ học viên, xếp lớp, lịch học và theo dõi trạng thái học tập tập trung.',
          'Tự động hóa thao tác xử lý dữ liệu và xuất báo cáo ngay trên hệ sinh thái Google Workspace, tiết kiệm chi phí hạ tầng.'
        ]
      },
      en: {
        categoryLabel: 'Client Project',
        title: 'Apps Script Student Management Software – iLINGO Foreign Language Center',
        summary: 'Google Apps Script web application streamlining student records, class rosters, and automated operational workflows for iLINGO Foreign Language Center.',
        role: 'Business Analysis & Software Development (Supervisor: Mr. Huynh Van Dien – Director, iLINGO Foreign Language Center)',
        problem: 'Managing student profiles, class assignments, and summaries manually across disconnected spreadsheets led to errors and slow lookups.',
        solution: 'Built an internal Google Apps Script web app integrated with Google Sheets for standardized data entry, fast search, and automated reporting.',
        highlights: [
          'Supervised by Director Mr. Huynh Van Dien at iLINGO Foreign Language Center.',
          'Digitized student profiles, class grouping, schedules, and enrollment status tracking.',
          'Automated data workflows and reporting directly on Google Workspace with zero extra server overhead.'
        ]
      }
    }
  ];

  let activeFilter = 'all';
  let activeModalId = null;

  function renderCard(project, lang) {
    const content = project[lang];
    const { escapeHtml } = window.PortfolioUtils;

    const highlightsHtml = content.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const techsHtml = project.techs
      .map((tech) => `<span class="project-tech-pill">${escapeHtml(tech)}</span>`)
      .join('');

    const featuredClass = project.featured ? ' thesis-featured' : '';

    return `
      <article class="card project-card${featuredClass} reveal is-visible" data-project-id="${escapeHtml(project.id)}" tabindex="0" role="button" aria-label="${escapeHtml(content.title)}">
        <div class="project-card-top">
          <span class="project-eyebrow">${escapeHtml(content.categoryLabel)}</span>
          <span class="project-num">${escapeHtml(project.number)}</span>
        </div>
        <h3 class="project-card-title">${escapeHtml(content.title)}</h3>
        <p class="project-summary">${escapeHtml(content.summary)}</p>
        <ul class="project-bullets">${highlightsHtml}</ul>
        <div class="project-techs">${techsHtml}</div>
      </article>
    `;
  }

  function renderGrid() {
    const container = document.getElementById('projectsGrid');
    if (!container) return;

    const lang = window.PortfolioLanguage.getLang();
    const { escapeHtml } = window.PortfolioUtils;
    const groupsToShow = activeFilter === 'all'
      ? GROUPS
      : GROUPS.filter((g) => g.key === activeFilter);

    container.innerHTML = groupsToShow.map((group) => {
      const items = PROJECTS.filter((p) => p.category === group.key);
      const countLabel = lang === 'en'
        ? `${items.length} ${items.length > 1 ? 'projects' : 'project'}`
        : `${items.length} dự án`;

      return `
        <div class="project-group">
          <div class="project-group-head">
            <h3 class="project-group-title">${escapeHtml(group[lang])}</h3>
            <span class="badge badge-blue">${escapeHtml(countLabel)}</span>
          </div>
          <div class="projects-list">
            ${items.map((p) => renderCard(p, lang)).join('')}
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.project-card').forEach((card) => {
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
          highlights: 'Key Deliverables',
          tech: 'Technologies Used',
          github: 'View Repositories on GitHub'
        }
      : {
          role: 'Vai trò triển khai',
          problem: 'Bài toán thực tế',
          solution: 'Giải pháp kỹ thuật',
          highlights: 'Hạng mục chính đã thực hiện',
          tech: 'Công nghệ sử dụng',
          github: 'Xem mã nguồn trên GitHub'
        };

    const highlightsHtml = content.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    const techsHtml = project.techs
      .map((tech) => `<span class="project-tech-pill">${escapeHtml(tech)}</span>`)
      .join('');

    modalBody.innerHTML = `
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
        <ul class="project-bullets" style="margin-bottom:0;">${highlightsHtml}</ul>
      </div>
      <div class="modal-section">
        <h4>${escapeHtml(labels.tech)}</h4>
        <div class="project-techs" style="margin-top:8px;">${techsHtml}</div>
      </div>
      <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:20px; flex-wrap:wrap;">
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
