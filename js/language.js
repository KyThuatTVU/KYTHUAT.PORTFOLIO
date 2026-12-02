/**
 * Language Module (VI / EN)
 * Nội dung súc tích, tối ưu đọc nhanh trên điện thoại, song ngữ Việt - Anh đầy đủ.
 */
window.PortfolioLanguage = (() => {
  const STORAGE_KEY = 'portfolio_lang';

  const translations = {
    vi: {
      pageTitle: 'Nguyễn Huỳnh Kỹ Thuật | Software Engineer – Kỹ sư Phần mềm',
      'a11y.skip': 'Chuyển đến nội dung chính',
      'brand.roleShort': 'Software Engineer',
      'nav.home': 'Trang chủ',
      'nav.about': 'Giới thiệu',
      'nav.eduExp': 'Học vấn & Kinh nghiệm',
      'nav.education': 'Học vấn',
      'nav.experience': 'Kinh nghiệm',
      'nav.skills': 'Kỹ năng',
      'nav.projects': 'Dự án',
      'nav.research': 'R&D',
      'nav.achievements': 'Thành tích',
      'nav.academy': 'Academy',
      'nav.career': 'Định hướng',
      'nav.contact': 'Liên hệ',
      'controls.light': 'Sáng',
      'controls.dark': 'Tối',

      'hero.role': 'SOFTWARE ENGINEER – KỸ SƯ PHẦN MỀM',
      'hero.desc1': 'Kỹ sư Công nghệ thông tin tốt nghiệp Đại học Trà Vinh năm 2026. Tập trung vào phân tích yêu cầu, thiết kế hệ thống, phát triển phần mềm, nghiên cứu AI và tự động hóa quy trình ứng dụng thực tế.',
      'hero.ctaProjects': 'Xem dự án',
      'hero.ctaCv': 'Tải CV',
      'hero.ctaContact': 'Liên hệ',
      'hero.location': 'Vĩnh Long, Việt Nam',
      'hero.university': 'Đại học Trà Vinh',

      'skills.eyebrow': '02 • Năng lực kỹ thuật',
      'skills.title': 'Kỹ năng chuyên môn',
      'skills.s1Title': '01. Phát triển phần mềm',
      'skills.s1Desc': 'Có khả năng phân tích, thiết kế và phát triển giao diện người dùng, xử lý Backend, xây dựng API và phát triển các ứng dụng web.',
      'skills.s2Title': '02. Phân tích và thiết kế nghiệp vụ',
      'skills.s2Desc': 'Có kỹ năng khảo sát yêu cầu, phân tích quy trình nghiệp vụ, xây dựng mô hình hoạt động, xác định chức năng và thiết kế giải pháp phù hợp với nhu cầu thực tế.',
      'skills.s3Title': '03. Trí tuệ nhân tạo',
      'skills.s3Desc': 'Có khả năng nghiên cứu, phát triển và tích hợp AI Agent, Chatbot AI, RAG và các thuật toán gợi ý vào hệ thống phần mềm.',
      'skills.s4Title': '04. Ứng dụng AI Agent trong lập trình',
      'skills.s4Desc': 'Có khả năng ứng dụng AI Agent vào quy trình phát triển phần mềm, hỗ trợ phân tích yêu cầu, thiết kế hệ thống, viết mã nguồn, phát hiện lỗi, kiểm thử và tối ưu hóa quy trình lập trình.',
      'skills.s5Title': '05. Kỹ thuật phần mềm và kiểm thử',
      'skills.s5Desc': 'Có kỹ năng mô hình hóa hệ thống, thiết kế phần mềm, kiểm thử và đảm bảo chất lượng sản phẩm.',
      'skills.s6Title': '06. Công cụ phát triển và triển khai',
      'skills.s6Desc': 'Sử dụng Git, GitHub, Visual Studio Code, Postman và các công cụ hỗ trợ kiểm thử API, triển khai ứng dụng web.',
      'skills.noteLabel': 'Điểm đặc biệt',
      'skills.noteText': 'Tôi ứng dụng AI để hỗ trợ nghiên cứu, phát triển và tối ưu quy trình lập trình, đồng thời chú trọng nắm vững nền tảng kỹ thuật, kiểm soát chất lượng mã nguồn, kiểm thử và tài liệu hóa phần mềm.',

      'eduExp.eyebrow': '03 • Học vấn & Kinh nghiệm',
      'eduExp.title': 'Học vấn & Kinh nghiệm thực tế',
      'edu.badge': 'Học vấn',
      'edu.school': 'Đại học Trà Vinh',
      'edu.degree': 'Kỹ sư Công nghệ thông tin',
      'edu.thesisLabel': 'Đồ án tốt nghiệp',
      'edu.thesisNote': 'Đánh giá xuất sắc',

      'exp.job1Title': 'Nhân viên Nhân sự & CNTT (HR/IT)',
      'exp.job1Time': '09/2026 – Hiện tại',
      'exp.job1b1': 'Vận hành CNTT, quản lý dữ liệu nhân sự & học viên.',
      'exp.job1b2': 'Phát triển phần mềm nghiệp vụ và số hóa quy trình vận hành.',
      'exp.job2Title': 'Dự án phần mềm cá nhân & thực tế',
      'exp.job2Org': 'Hợp đồng dịch vụ',
      'exp.job2Time': '10/2024 – Hiện tại',
      'exp.job2b1': 'Thiết kế và triển khai website quản lý, Chatbot AI và hệ thống gợi ý sản phẩm.',
      'exp.job2b2': 'Nghiên cứu giải pháp tự động hóa nội dung và quy trình bằng AI Agent.',

      'career.eyebrow': '04 • Định hướng',
      'career.title': 'Định hướng nghề nghiệp',
      'career.c1': 'Phát triển phần mềm chuẩn quy trình, dễ bảo trì.',
      'career.c2': 'Thiết kế kiến trúc hệ thống tin cậy và tối ưu.',
      'career.c3': 'Ứng dụng AI Agent, Chatbot vào sản phẩm thực tế.',
      'career.c4': 'Xây dựng API an toàn và xử lý dữ liệu ổn định.',
      'career.c5': 'Phát triển ứng dụng web mượt mà trên mọi thiết bị.',

      'projects.eyebrow': '05 • Dự án',
      'projects.title': 'Dự án phần mềm & Hệ thống AI',
      'projects.lead': 'Chọn danh mục hoặc chạm vào từng dự án để xem chi tiết.',
      'projects.filterAll': 'Tất cả (7)',
      'projects.filterAi': 'AI & Chatbot',
      'projects.filterMgmt': 'Quản lý',
      'projects.filterWeb': 'Web',

      'research.eyebrow': '06 • Research & Development',
      'research.title': 'Nghiên cứu AI Agent & Tự động hóa',
      'research.r1Title': 'Hệ thống xây dựng bài giảng IT bằng AI Agent',
      'research.r1Desc': 'Tự động hóa phân tích đề cương, soạn nội dung chuyên môn và ví dụ mã nguồn cho môn học CNTT.',
      'research.r2Title': 'Hệ thống thiết kế PowerPoint bằng AI Agent',
      'research.r2Desc': 'Chuyển đổi giáo án và tài liệu kỹ thuật thành bộ slide trực quan, bố cục nhất quán.',
      'research.r3Title': 'Phần mềm chấm công tự động',
      'research.r3Desc': 'Tự động ghi nhận thời gian làm việc, tổng hợp dữ liệu công và xuất báo cáo nhân sự.',

      'achievements.eyebrow': '07 • Thành tích',
      'achievements.title': 'Thành tích & Ghi nhận',
      'achievements.a1Title': 'Đồ án tốt nghiệp 9.8/10',
      'achievements.a1Desc': 'Kết quả bảo vệ đồ án tốt nghiệp xuất sắc ngành CNTT — Đại học Trà Vinh.',
      'achievements.a2Tag': 'Giải thưởng TVU',
      'achievements.a2Title': 'Giải Khuyến khích Thiết kế Poster Văn hóa đọc TVU',
      'achievements.a2Desc': 'Ghi nhận năng lực thiết kế trực quan và truyền tải thông điệp sáng tạo.',
      'achievements.a3Tag': 'Chứng nhận',
      'achievements.a3Title': 'Chứng nhận Tập huấn Tư duy sáng tạo',
      'achievements.a3Desc': 'Ứng dụng tư duy thiết kế và giải quyết vấn đề sáng tạo trong kỹ thuật.',
      'achievements.a4Tag': 'Lãnh đạo',
      'achievements.a4Title': 'Bí thư Chi đoàn DA22TTC – 3 nhiệm kỳ',
      'achievements.a4Desc': 'Điều phối hoạt động tập thể và kết nối sinh viên xuyên suốt 3 nhiệm kỳ.',

      'academy.eyebrow': '08 • Thương hiệu chuyên môn',
      'academy.slogan': '“Học lập trình cùng An.”',
      'academy.lead': 'Chia sẻ tri thức lập trình, biên soạn học liệu hệ thống và ứng dụng AI Agent trong giáo dục công nghệ.',
      'academy.p1Title': 'Biên soạn giáo trình',
      'academy.p1Desc': 'Hệ thống hóa kiến thức lập trình theo lộ trình chuẩn kỹ thuật.',
      'academy.p2Title': 'Bài giảng lập trình',
      'academy.p2Desc': 'Nội dung trực quan kèm ví dụ thực hành dễ áp dụng.',
      'academy.p3Title': 'Video giáo dục công nghệ',
      'academy.p3Desc': 'Sản xuất video hướng dẫn ngắn gọn, thực tế cho người học.',
      'academy.p4Title': 'AI Agent trong giáo dục',
      'academy.p4Desc': 'Nghiên cứu ứng dụng AI Agent hỗ trợ soạn bài và trình chiếu.',

      'contact.eyebrow': '09 • Liên hệ',
      'contact.title': 'Kết nối & Hợp tác',
      'contact.infoTitle': 'Kênh liên hệ',
      'contact.pending': 'Chờ cập nhật',
      'contact.locLabel': 'Địa điểm',
      'contact.emailBtn': 'Liên hệ qua Email',
      'contact.githubBtn': 'Mở GitHub',
      'contact.formTitle': 'Gửi lời nhắn',
      'contact.fName': 'Họ tên / Doanh nghiệp *',
      'contact.fEmail': 'Email phản hồi *',
      'contact.fSubject': 'Chủ đề *',
      'contact.fMessage': 'Nội dung *',
      'contact.fSubmit': 'Gửi thông điệp',

      'footer.desc': 'Kỹ sư CNTT Đại học Trà Vinh (2026) • AN TECH ACADEMY — Học lập trình cùng An.',
      'footer.quickLinks': 'Điều hướng',
      'footer.moreLinks': 'Khác',
      'footer.slogan': 'Học lập trình cùng An.'
    },
    en: {
      pageTitle: 'Nguyen Huynh Ky Thuat | Software Engineer Portfolio',
      'a11y.skip': 'Skip to main content',
      'brand.roleShort': 'Software Engineer',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.eduExp': 'Education & Experience',
      'nav.education': 'Education',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.research': 'R&D',
      'nav.achievements': 'Achievements',
      'nav.academy': 'Academy',
      'nav.career': 'Career',
      'nav.contact': 'Contact',
      'controls.light': 'Light',
      'controls.dark': 'Dark',

      'hero.role': 'SOFTWARE ENGINEER',
      'hero.desc1': 'Information Technology Engineer graduating from Tra Vinh University in 2026. Focused on requirement analysis, system design, software development, AI research, and practical workflow automation.',
      'hero.ctaProjects': 'Projects',
      'hero.ctaCv': 'Download CV',
      'hero.ctaContact': 'Contact',
      'hero.location': 'Vinh Long, Vietnam',
      'hero.university': 'Tra Vinh University',

      'skills.eyebrow': '02 • Technical Skills',
      'skills.title': 'Technical Skills',
      'skills.s1Title': '01. Software Development',
      'skills.s1Desc': 'Capable of analyzing, designing, and developing user interfaces, Backend processing, APIs, and web applications.',
      'skills.s2Title': '02. Business Analysis & Design',
      'skills.s2Desc': 'Skilled in requirement discovery, business workflow analysis, operational modeling, feature definition, and designing practical solutions.',
      'skills.s3Title': '03. Artificial Intelligence',
      'skills.s3Desc': 'Capable of researching, developing, and integrating AI Agents, AI Chatbots, RAG, and recommendation algorithms into software systems.',
      'skills.s4Title': '04. AI Agents in Software Engineering',
      'skills.s4Desc': 'Experienced in applying AI Agents across the software development lifecycle for requirement analysis, system design, coding, debugging, testing, and workflow optimization.',
      'skills.s5Title': '05. Software Engineering & Testing',
      'skills.s5Desc': 'Skilled in system modeling, software architecture design, testing, and ensuring product quality.',
      'skills.s6Title': '06. Development & Deployment Tools',
      'skills.s6Desc': 'Proficient with Git, GitHub, Visual Studio Code, Postman, API testing tools, and web application deployment.',
      'skills.noteLabel': 'Key Highlight',
      'skills.noteText': 'I apply AI to accelerate research, development, and engineering workflows while maintaining strong technical fundamentals, code quality control, thorough testing, and clear software documentation.',

      'eduExp.eyebrow': '03 • Education & Experience',
      'eduExp.title': 'Education & Experience',
      'edu.badge': 'Education',
      'edu.school': 'Tra Vinh University',
      'edu.degree': 'Bachelor of Engineering in Information Technology',
      'edu.thesisLabel': 'Graduation Thesis',
      'edu.thesisNote': 'Distinction evaluation',

      'exp.job1Title': 'HR & IT Specialist (HR/IT)',
      'exp.job1Time': '09/2026 – Present',
      'exp.job1b1': 'Operate internal IT systems and manage HR & student data.',
      'exp.job1b2': 'Develop operational software and digitize workflows.',
      'exp.job2Title': 'Personal & Real-World Software Projects',
      'exp.job2Org': 'Service Contract',
      'exp.job2Time': '10/2024 – Present',
      'exp.job2b1': 'Built management web apps, AI chatbots, and recommendation modules.',
      'exp.job2b2': 'Researched AI Agent automation for technical content and operations.',

      'career.eyebrow': '04 • Career Direction',
      'career.title': 'Career Direction',
      'career.c1': 'Maintainable, well-engineered software systems.',
      'career.c2': 'Reliable and scalable system architectures.',
      'career.c3': 'Applied AI Agents and intelligent chatbots.',
      'career.c4': 'Secure APIs and resilient data operations.',
      'career.c5': 'Fast, mobile-friendly modern web applications.',

      'projects.eyebrow': '05 • Projects',
      'projects.title': 'Software & AI Projects',
      'projects.lead': 'Filter by category or tap any project card for details.',
      'projects.filterAll': 'All (7)',
      'projects.filterAi': 'AI & Chatbots',
      'projects.filterMgmt': 'Management',
      'projects.filterWeb': 'Web',

      'research.eyebrow': '06 • Research & Development',
      'research.title': 'AI Agent & Automation R&D',
      'research.r1Title': 'AI Agent IT Lecture Generation System',
      'research.r1Desc': 'Automates syllabus analysis, structured lesson drafting, and code examples for IT courses.',
      'research.r2Title': 'AI Agent PowerPoint Design System',
      'research.r2Desc': 'Converts technical documents and lesson plans into clean, consistent presentation decks.',
      'research.r3Title': 'Automated Attendance Software',
      'research.r3Desc': 'Automates timekeeping, attendance aggregation, and periodic HR reports.',

      'achievements.eyebrow': '07 • Achievements',
      'achievements.title': 'Achievements & Recognition',
      'achievements.a1Title': 'Graduation Thesis 9.8/10',
      'achievements.a1Desc': 'Top distinction in the IT Engineering thesis defense at Tra Vinh University.',
      'achievements.a2Tag': 'TVU Award',
      'achievements.a2Title': 'Consolation Prize — TVU Reading Culture Poster Contest',
      'achievements.a2Desc': 'Recognized for visual design and clear creative communication.',
      'achievements.a3Tag': 'Certificate',
      'achievements.a3Title': 'Creative Thinking Training Certificate',
      'achievements.a3Desc': 'Applied design thinking and creative problem-solving methodologies.',
      'achievements.a4Tag': 'Leadership',
      'achievements.a4Title': 'Youth Union Secretary — DA22TTC (3 Terms)',
      'achievements.a4Desc': 'Led student initiatives and class coordination across three terms.',

      'academy.eyebrow': '08 • Professional Brand',
      'academy.slogan': '“Learn Programming with An.”',
      'academy.lead': 'Sharing programming knowledge, structured curricula, and AI Agent research in tech education.',
      'academy.p1Title': 'Curriculum Authoring',
      'academy.p1Desc': 'Structured programming paths grounded in software engineering.',
      'academy.p2Title': 'Coding Lectures',
      'academy.p2Desc': 'Visual lessons paired with practical code examples.',
      'academy.p3Title': 'Tech Education Videos',
      'academy.p3Desc': 'Concise, hands-on technical tutorial videos.',
      'academy.p4Title': 'AI Agents in Education',
      'academy.p4Desc': 'Applying AI Agents to lesson authoring and slide design.',

      'contact.eyebrow': '09 • Contact',
      'contact.title': 'Connect & Collaborate',
      'contact.infoTitle': 'Official Channels',
      'contact.pending': 'Pending update',
      'contact.locLabel': 'Location',
      'contact.emailBtn': 'Contact via Email',
      'contact.githubBtn': 'Open GitHub',
      'contact.formTitle': 'Send a Message',
      'contact.fName': 'Name / Organization *',
      'contact.fEmail': 'Reply Email *',
      'contact.fSubject': 'Subject *',
      'contact.fMessage': 'Message *',
      'contact.fSubmit': 'Send Message',

      'footer.desc': 'IT Engineer, Tra Vinh University (2026) • AN TECH ACADEMY — Learn Programming with An.',
      'footer.quickLinks': 'Navigation',
      'footer.moreLinks': 'More',
      'footer.slogan': 'Learn Programming with An.'
    }
  };

  let currentLang = 'vi';

  function getLang() {
    return currentLang;
  }

  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations.vi[key] || key;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    document.documentElement.lang = currentLang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    const langLabel = document.getElementById('langLabel');
    if (langLabel) {
      langLabel.textContent = currentLang.toUpperCase();
    }

    const nameInput = document.getElementById('senderName');
    const subjectInput = document.getElementById('senderSubject');
    const msgInput = document.getElementById('senderMessage');
    if (nameInput) nameInput.placeholder = currentLang === 'en' ? 'Your name or company...' : 'Nhập họ tên...';
    if (subjectInput) subjectInput.placeholder = currentLang === 'en' ? 'Hiring / Project collaboration...' : 'Tuyển dụng / Hợp tác dự án...';
    if (msgInput) msgInput.placeholder = currentLang === 'en' ? 'Write your message...' : 'Nhập nội dung trao đổi...';

    window.PortfolioUtils.safeSetStorage(STORAGE_KEY, currentLang);
    window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: currentLang } }));
  }

  function init() {
    const defaultLang = (window.SITE_CONFIG && window.SITE_CONFIG.defaults.language) || 'vi';
    const saved = window.PortfolioUtils.safeGetStorage(STORAGE_KEY, defaultLang);
    applyLanguage(saved);

    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = currentLang === 'vi' ? 'en' : 'vi';
        applyLanguage(next);
        window.PortfolioUtils.showToast(
          next === 'en' ? 'Switched language to English' : 'Đã chuyển sang Tiếng Việt'
        );
      });
    }
  }

  return { init, getLang, t, applyLanguage };
})();
