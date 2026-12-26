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
      'nav.tech': 'Công nghệ',
      'nav.projects': 'Dự án',
      'nav.research': 'R&D',
      'nav.achievements': 'Thành tích',
      'nav.academy': 'Academy',
      'nav.career': 'Định hướng',
      'nav.contact': 'Liên hệ',
      'controls.light': 'Sáng',
      'controls.dark': 'Tối',

      'hero.eyebrow': 'SOFTWARE ENGINEER · WEB & BACKEND · AI AGENT',
      'hero.role': 'Kỹ sư Phần mềm chuyên Web & Backend | Node.js · Express.js · MySQL | Tích hợp AI Agent',
      'hero.desc1': 'Kỹ sư CNTT Đại học Trà Vinh (2026) chuyên Web & Backend (Node.js, Express.js, MySQL) — làm chủ từ phân tích nghiệp vụ, thiết kế API đến giao diện và tích hợp AI Agent.',
      'hero.ctaProjects': 'Xem dự án',
      'hero.ctaCv': 'Tải CV',
      'hero.ctaContact': 'Liên hệ',
      'hero.location': 'Vĩnh Long, Việt Nam',
      'hero.university': 'Đại học Trà Vinh',

      'skills.eyebrow': '02 • Năng lực kỹ thuật',
      'skills.title': 'Kỹ năng chuyên môn',
      'skills.s1Title': '01. Phát triển Web & Backend',
      'skills.s1Desc': 'Thiết kế và phát triển ứng dụng Web & Backend trên nền tảng JavaScript, Node.js, Express.js; xây dựng RESTful API, xử lý CRUD và thiết kế CSDL MySQL.',
      'skills.s2Title': '02. Phân tích & Thiết kế nghiệp vụ',
      'skills.s2Desc': 'Khảo sát yêu cầu, chuẩn hóa quy trình nghiệp vụ, mô hình hóa chức năng & dữ liệu (ERD) để xây dựng giải pháp bám sát vận hành thực tế.',
      'skills.s3Title': '03. Tích hợp Trí tuệ nhân tạo (AI)',
      'skills.s3Desc': 'Nghiên cứu và tích hợp AI Agent, Chatbot AI, RAG và thuật toán gợi ý cá nhân hóa vào các hệ thống quản lý và tự động hóa quy trình.',
      'skills.s4Title': '04. Quy trình kiểm thử & Triển khai',
      'skills.s4Desc': 'Quản lý phiên bản mã nguồn, kiểm thử API, kiểm soát chất lượng, tài liệu hóa phần mềm và triển khai vận hành ứng dụng lên môi trường Hosting/VPS.',
      'about.eyebrow': '02 • Hồ sơ kỹ thuật',
      'about.title': 'Giới thiệu',
      'about.p1': 'Tôi là Kỹ sư Công nghệ thông tin tốt nghiệp Đại học Trà Vinh (2026), tham gia phát triển các hệ thống Web & Backend với tư duy giải quyết bài toán thực tế: API có cấu trúc rõ ràng, cơ sở dữ liệu thiết kế chuẩn hóa, luồng nghiệp vụ tin cậy cùng giao diện thân thiện với người dùng.',
      'about.p2': 'Công việc của tôi không chỉ dừng lại ở viết mã nguồn mà còn bao gồm khảo sát yêu cầu, phân tích & thiết kế nghiệp vụ (ERD), kiểm thử API, tài liệu hóa phần mềm, triển khai lên Hosting/VPS và tích hợp Trí tuệ nhân tạo (AI Chatbot, RAG, AI Agent). Đồng thời, tôi duy trì thương hiệu AN TECH ACADEMY nhằm hệ thống hóa tri thức lập trình và tiếp tục củng cố nền tảng Software Engineering.',
      'about.noteText': 'Tôi ứng dụng AI để hỗ trợ nghiên cứu, phát triển và gỡ lỗi nhanh hơn, nhưng luôn ưu tiên nắm vững nền tảng kỹ thuật, kiểm soát chất lượng mã nguồn, kiểm thử và viết tài liệu rõ ràng.',
      'about.t1': 'Web & REST API',
      'about.t2': 'Thiết kế cơ sở dữ liệu',
      'about.t3': 'Phân tích nghiệp vụ',
      'about.t4': 'Triển khai hệ thống',
      'about.t5': 'Kiểm thử & Tài liệu',
      'about.t6': 'Tích hợp AI & Agent',

      'skills.softTitle': 'Kỹ năng mềm',
      'skills.soft1': 'Thuyết trình',
      'skills.soft2': 'Sử dụng AI vào trong công việc',
      'skills.soft3': 'Chịu khó học hỏi',
      'skills.soft4': 'Quản lý sắp xếp thời gian hợp lý',
      'skills.noteLabel': 'Điểm đặc biệt',
      'skills.noteText': 'Tôi ứng dụng AI để hỗ trợ nghiên cứu, phát triển và tối ưu quy trình lập trình, đồng thời chú trọng nắm vững nền tảng kỹ thuật, kiểm soát chất lượng mã nguồn, kiểm thử và tài liệu hóa phần mềm.',

      'tech.eyebrow': '04 • Công nghệ sử dụng',
      'tech.title': 'Hệ sinh thái Công nghệ',
      'tech.lead': 'Nền tảng chính tập trung vào hệ sinh thái JavaScript & Node.js, kết hợp cơ sở dữ liệu, ứng dụng AI và các công nghệ từng triển khai thực tế.',
      'tech.c1Title': 'Backend (Node.js)',
      'tech.c1List': 'Node.js · Express.js · JavaScript (ES6+) · RESTful API · CRUD · Middleware & Routing · npm',
      'tech.c2Title': 'Cơ sở dữ liệu',
      'tech.c2List': 'MySQL · SQL · Thiết kế CSDL (ERD) · Chuẩn hóa & truy vấn dữ liệu',
      'tech.c3Title': 'Công cụ & Triển khai',
      'tech.c3List': 'Git · GitHub · Visual Studio Code · Postman · Web Hosting / VPS',
      'tech.c4Title': 'AI & Ứng dụng',
      'tech.c4List': 'AI Agent · AI Chatbot · RAG · Xử lý ngôn ngữ tự nhiên (NLP) · Thuật toán gợi ý',
      'tech.c5Title': 'Frontend',
      'tech.c5List': 'React · Tailwind CSS · HTML5 · CSS3 · JavaScript (ES6+) · Responsive UI',
      'tech.c6Title': 'Cũng từng sử dụng',
      'tech.c6List': 'PHP · Mô hình MVC · Python Flask API · GraphQL',

      'eduExp.eyebrow': '03 • Học vấn & Kinh nghiệm',
      'eduExp.title': 'Học vấn & Kinh nghiệm thực tế',
      'edu.badge': 'Học vấn',
      'edu.school': 'Đại học Trà Vinh',
      'edu.degree': 'Kỹ sư Công nghệ thông tin',
      'edu.gpaLabel': 'GPA tích lũy',
      'edu.gpaNote': 'Thang điểm 4.0',
      'edu.thesisLabel': 'Đồ án tốt nghiệp',
      'edu.thesisNote': 'Đánh giá xuất sắc',

      'courses.title': 'Các môn học chuyên ngành tiêu biểu',
      'courses.sub': 'Nền tảng kỹ thuật cốt lõi & đồ án môn học nổi bật — Đại học Trà Vinh',
      'courses.badge': '10 môn • A / B+',
      'courses.c1Title': 'Phát triển ứng dụng Web với mã nguồn mở',
      'courses.c1Desc': 'Phát triển ứng dụng Web bằng PHP theo mô hình MVC, quản lý phiên và kết nối cơ sở dữ liệu.',
      'courses.c1Proj': 'Dự án: Website cửa hàng váy cưới Thiên Thần tích hợp Chatbot tư vấn khách hàng.',
      'courses.c2Title': 'Lập trình ứng dụng trên Windows',
      'courses.c2Desc': 'Lập trình ứng dụng desktop bằng C# (.NET), thiết kế giao diện nghiệp vụ và thao tác cơ sở dữ liệu.',
      'courses.c2Proj': 'Dự án: Phần mềm quản lý thư viện (độc giả, đầu sách, mượn/trả và thống kê).',
      'courses.c3Title': 'Cơ sở trí tuệ nhân tạo',
      'courses.c3Desc': 'Thuật toán tìm kiếm (A*, DFS, BFS), xác suất thống kê, bài toán phân loại và Cây quyết định (Decision Tree).',
      'courses.c3Proj': 'Đồ án: Xây dựng hệ thống nhận diện trái cây qua camera.',
      'courses.c4Title': 'Phát triển ứng dụng hướng dịch vụ',
      'courses.c4Desc': 'Kiến trúc hướng dịch vụ (SOA/API) và 11 giao thức: HTTP/HTTPS, REST, SOAP, GraphQL, gRPC, WebSocket, Webhook, SSE, JSON-RPC, MQTT và AMQP.',
      'courses.c4Proj': 'Đồ án: Hệ thống quản lý Nhà hàng Phương Nam Trà Vinh.',
      'courses.c5Title': 'Khai phá dữ liệu',
      'courses.c5Desc': 'Các kỹ thuật khai phá dữ liệu: phân cụm K-Means, phân lớp KNN, Naive Bayes, Luật kết hợp (Association Rules) và thuật toán Apriori.',
      'courses.c6Title': 'Xây dựng phần mềm hướng đối tượng',
      'courses.c6Desc': 'Phân tích nghiệp vụ bài toán, thiết kế UML (Use Case, Actor, Sơ đồ lớp, Sơ đồ tuần tự, Sơ đồ hoạt động) và Cơ sở dữ liệu (ERD).',
      'courses.c6Proj': 'Đồ án: Hệ thống quản lý Tour du lịch.',
      'courses.c7Title': 'Hệ quản trị cơ sở dữ liệu',
      'courses.c7Desc': 'SQL Server (T-SQL), mô hình hóa ER & chuẩn hóa lược đồ quan hệ, truy vấn, Stored Procedure, Function, Trigger, giao dịch ACID, tối ưu Index, phân quyền và sao lưu/phục hồi.',
      'courses.c7Proj': 'Dự án: Hệ thống quản lý thư viện.',
      'courses.c8Title': 'Công nghệ phần mềm',
      'courses.c8Desc': 'Quy trình phát triển phần mềm (Waterfall, Agile/Scrum), khảo sát & đặc tả yêu cầu (SRS), thiết kế kiến trúc hệ thống, kiểm thử phần mềm, quản lý dự án và bảo trì.',
      'courses.c8Proj': 'Dự án: Xây dựng Website Nhà hàng Ẩm thực Phương Nam Trà Vinh.',
      'courses.c9Title': 'Tương tác người – máy',
      'courses.c9Desc': 'Thiết kế UI/UX & trải nghiệm người dùng, khảo sát – phân tích đối tượng sử dụng, thiết kế giao diện mẫu (Wireframe/Prototype) và kiểm thử theo quy trình thác nước (Waterfall).',
      'courses.c9Proj': 'Dự án: Xây dựng ứng dụng học chữ cho người lớn tuổi ít học.',
      'courses.c10Title': 'Lập trình hướng đối tượng',
      'courses.c10Desc': '4 trụ cột OOP (Đóng gói – Encapsulation, Kế thừa – Inheritance, Đa hình – Polymorphism, Trừu tượng – Abstraction), Lớp & Đối tượng, Interface, Abstract Class, Overloading/Overriding và xử lý ngoại lệ.',

      'exp.job1Title': 'Nhân viên Nhân sự & CNTT (HR/IT)',
      'exp.job1Org': 'Trung tâm Phát triển & Giáo dục HappyKidsCK • Hình thức: Online',
      'exp.job1Time': '09/2026 – Hiện tại',
      'exp.job1Sup': 'Người giám sát: Bà Nguyễn Thị Kiều – Giám đốc Trung tâm Phát triển & Giáo dục HappyKidsCK.',
      'exp.job1b1': 'Vận hành CNTT, quản lý dữ liệu nhân sự & học viên tại 2 cơ sở Tân Nhựt và Càng Long.',
      'exp.job1b2': 'Phát triển phần mềm quản lý nhân viên (2 cơ sở Tân Nhựt & Càng Long), phần mềm quản lý học viên, điểm danh và số hóa quy trình vận hành.',
      'exp.tvuTitle': 'Hợp đồng phát triển phần mềm',
      'exp.tvuOrg': 'Khoa Công nghệ Thông tin – Đại học Trà Vinh (TVU)',
      'exp.tvuB1': 'Người giám sát: ThS. Lê Phong Dũ – Phó Trưởng Khoa Công nghệ Thông tin.',
      'exp.tvuB2': 'Thực hiện hợp đồng phân tích yêu cầu, thiết kế hệ thống và phát triển phần mềm phục vụ công tác quản lý cho Khoa Công nghệ Thông tin TVU.',
      'exp.ilingoTitle': 'Phần mềm App Script Quản lý Học viên',
      'exp.ilingoOrg': 'Trung tâm Ngoại ngữ iLINGO',
      'exp.ilingoTime': 'Dự án thực tế',
      'exp.ilingoB1': 'Người giám sát: Ông Huỳnh Văn Diễn – Giám đốc Trung tâm Ngoại ngữ iLINGO.',
      'exp.ilingoB2': 'Phát triển phần mềm Google Apps Script quản lý học viên, lớp học và tự động hóa quy trình vận hành, báo cáo cho Trung tâm Ngoại ngữ iLINGO.',
      'exp.ilingoB3': 'Công nghệ: Google Apps Script, Google Sheets, JavaScript (ES6+), HTML5/CSS3.',
      'exp.thaovyTitle': 'Website Nhà xe Thảo Vy',
      'exp.thaovyOrg': 'Nhà xe Thảo Vy',
      'exp.thaovyTime': 'Dự án thực tế',
      'exp.thaovyB1': 'Người giám sát: Anh Duy Phong – Chủ Nhà xe Thảo Vy.',
      'exp.thaovyB2': 'Thiết kế và phát triển website giới thiệu dịch vụ vận tải hành khách, tra cứu tuyến đường, lịch xuất bến và hỗ trợ đặt vé trực tuyến tối ưu trên di động.',
      'exp.thaovyB3': 'Công nghệ: React, Tailwind CSS, JavaScript, RESTful API, Responsive UI.',
      'exp.internTitle': 'Thực tập sinh Công nghệ thông tin',
      'exp.internOrg': 'Trung tâm Học liệu và Hỗ trợ Học thuật tại Đại học Trà Vinh',
      'exp.internB1': 'Dự án: Chatbot tư vấn bạn đọc – Thư viện TVU.',
      'exp.internSup': 'Người giám sát: Cô Huỳnh Như và Thầy Triệu Nhân Đạt.',
      'exp.internB2': 'Tham gia xây dựng chatbot hỗ trợ bạn đọc tra cứu thông tin, tìm kiếm tài liệu và tiếp cận các dịch vụ của thư viện.',
      'exp.internB3': 'Công nghệ: PHP, MySQL, AI, Xử lý ngôn ngữ tự nhiên (NLP).',
      'exp.job2Title': 'Dự án phần mềm cá nhân & thực tế',
      'exp.job2Org': 'Hợp đồng dịch vụ',
      'exp.job2Time': '10/2024 – Hiện tại',
      'exp.job2b1': 'Thiết kế và triển khai website quản lý, Chatbot AI và hệ thống gợi ý sản phẩm.',
      'exp.job2b2': 'Nghiên cứu giải pháp tự động hóa nội dung và quy trình bằng AI Agent.',
      'exp.acadTitle': 'Đồ án học thuật & Khóa luận tốt nghiệp',
      'exp.acadOrg': 'Đại học Trà Vinh • Giám sát: ThS. Phạm Minh Đương',
      'exp.acad1Title': '1. Thực tập đồ án Cơ sở ngành',
      'exp.acad1Desc': 'Đề tài: Thiết kế frontend cho website Nhà hàng Ẩm thực Phương Nam Trà Vinh. Giám sát: ThS. Phạm Minh Đương.',
      'exp.acad2Title': '2. Thực tập đồ án Chuyên ngành',
      'exp.acad2Desc': 'Đề tài: Xây dựng website Nhà hàng Ẩm thực Phương Nam Trà Vinh. Giám sát: ThS. Phạm Minh Đương.',
      'exp.acad3Title': '3. Khóa luận tốt nghiệp',
      'exp.acad3Desc': 'Đề tài: Xây dựng hệ thống quản lý nhà hàng kết hợp gợi ý sản phẩm theo hướng cá nhân hóa người dùng. Giám sát: ThS. Phạm Minh Đương.',

      'projects.eyebrow': '05 • Dự án',
      'projects.title': 'Dự án phần mềm & Hệ thống AI',
      'projects.lead': 'Chọn danh mục hoặc chạm vào từng dự án để xem chi tiết.',
      'projects.filterAll': 'Tất cả (8)',
      'projects.filterThesis': 'Đồ án tốt nghiệp (1)',
      'projects.filterClient': 'Dự án khách hàng (7)',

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

      'contact.pending': 'Chờ cập nhật',
      'contact.locLabel': 'Địa điểm',
      'contact.emailBtn': 'Email',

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
      'nav.tech': 'Tech Stack',
      'nav.projects': 'Projects',
      'nav.research': 'R&D',
      'nav.achievements': 'Achievements',
      'nav.academy': 'Academy',
      'nav.career': 'Career',
      'nav.contact': 'Contact',
      'controls.light': 'Light',
      'controls.dark': 'Dark',

      'hero.eyebrow': 'SOFTWARE ENGINEER · WEB & BACKEND · AI AGENT',
      'hero.role': 'Software Engineer — Web & Backend | Node.js · Express.js · MySQL | AI Agent Integration',
      'hero.desc1': 'IT Engineer from Tra Vinh University (2026) specializing in Web & Backend (Node.js, Express.js, MySQL) — covering business analysis, API design, user interfaces, and AI Agent integration.',
      'hero.ctaProjects': 'Projects',
      'hero.ctaCv': 'Download CV',
      'hero.ctaContact': 'Contact',
      'hero.location': 'Vinh Long, Vietnam',
      'hero.university': 'Tra Vinh University',

      'skills.eyebrow': '02 • Technical Skills',
      'skills.title': 'Technical Skills',
      'skills.s1Title': '01. Web & Backend Engineering',
      'skills.s1Desc': 'Designing and building Web & Backend applications with JavaScript, Node.js, and Express.js; developing RESTful APIs, CRUD workflows, and MySQL schemas.',
      'skills.s2Title': '02. Business Analysis & System Design',
      'skills.s2Desc': 'Gathering requirements, mapping business workflows, and modeling features & relational schemas (ERD) to deliver practical software solutions.',
      'skills.s3Title': '03. Applied AI Integration',
      'skills.s3Desc': 'Researching and integrating AI Agents, AI Chatbots, RAG pipelines, and personalized recommendation logic into management and automation systems.',
      'skills.s4Title': '04. Testing, Quality & Deployment',
      'skills.s4Desc': 'Version control, API verification, code quality review, technical documentation, and deploying production web applications to Hosting/VPS.',
      'about.eyebrow': '02 • Technical Profile',
      'about.title': 'About',
      'about.p1': 'I am an Information Technology Engineer graduating from Tra Vinh University (2026), building Web & Backend systems with a practical engineering mindset: well-structured APIs, normalized databases, reliable business workflows, and user-focused interfaces.',
      'about.p2': 'My work goes beyond writing application code to cover requirement analysis, business & database modeling (ERD), API testing, technical documentation, Hosting/VPS deployment, and Applied AI integration (AI Chatbots, RAG, AI Agents). Alongside engineering, I build AN TECH ACADEMY to share structured programming knowledge while continuously strengthening my Software Engineering foundations.',
      'about.noteText': 'I use AI to accelerate research, implementation, and debugging, while prioritizing strong technical fundamentals, code quality review, testing, and clear documentation.',
      'about.t1': 'Web & REST API',
      'about.t2': 'Database Design',
      'about.t3': 'Business Analysis',
      'about.t4': 'System Deployment',
      'about.t5': 'Testing & Docs',
      'about.t6': 'AI & Agent Integration',

      'skills.softTitle': 'Soft Skills',
      'skills.soft1': 'Presentation',
      'skills.soft2': 'Applying AI in Work',
      'skills.soft3': 'Eager to Learn',
      'skills.soft4': 'Effective Time Management',
      'skills.noteLabel': 'Key Highlight',
      'skills.noteText': 'I apply AI to accelerate research, development, and engineering workflows while maintaining strong technical fundamentals, code quality control, thorough testing, and clear software documentation.',

      'tech.eyebrow': '04 • Tech Stack',
      'tech.title': 'Technology Ecosystem',
      'tech.lead': 'Centered on the JavaScript & Node.js ecosystem, supported by relational databases, applied AI, and hands-on web technologies.',
      'tech.c1Title': 'Backend (Node.js)',
      'tech.c1List': 'Node.js · Express.js · JavaScript (ES6+) · RESTful API · CRUD · Middleware & Routing · npm',
      'tech.c2Title': 'Databases',
      'tech.c2List': 'MySQL · SQL · Database Design (ERD) · Schema Normalization & Querying',
      'tech.c3Title': 'Tools & Deployment',
      'tech.c3List': 'Git · GitHub · Visual Studio Code · Postman · Web Hosting / VPS',
      'tech.c4Title': 'AI & Applications',
      'tech.c4List': 'AI Agent · AI Chatbot · RAG · Natural Language Processing (NLP) · Recommendation Systems',
      'tech.c5Title': 'Frontend',
      'tech.c5List': 'React · Tailwind CSS · HTML5 · CSS3 · JavaScript (ES6+) · Responsive UI',
      'tech.c6Title': 'Also Worked With',
      'tech.c6List': 'PHP · MVC Pattern · Python Flask API · GraphQL',

      'eduExp.eyebrow': '03 • Education & Experience',
      'eduExp.title': 'Education & Experience',
      'edu.badge': 'Education',
      'edu.school': 'Tra Vinh University',
      'edu.degree': 'Bachelor of Engineering in Information Technology',
      'edu.gpaLabel': 'Cumulative GPA',
      'edu.gpaNote': '4.0 Scale',
      'edu.thesisLabel': 'Graduation Thesis',
      'edu.thesisNote': 'Distinction evaluation',

      'courses.title': 'Featured Major Coursework',
      'courses.sub': 'Core CS/SE foundations & standout course projects — Tra Vinh University',
      'courses.badge': '10 Courses • A / B+',
      'courses.c1Title': 'Open-Source Web Application Development',
      'courses.c1Desc': 'Built web applications with PHP (MVC architecture), session handling, and relational databases.',
      'courses.c1Proj': 'Project: Thien Than Bridal Shop Website with an integrated Customer Advisory Chatbot.',
      'courses.c2Title': 'Windows Application Programming',
      'courses.c2Desc': 'Desktop application engineering with C# (.NET), business UI design, and database operations.',
      'courses.c2Proj': 'Project: Library Management Software (readers, catalog, borrowing/returns, and statistics).',
      'courses.c3Title': 'Foundations of Artificial Intelligence',
      'courses.c3Desc': 'Search algorithms (A*, DFS, BFS), probability & statistics, classification, and Decision Trees.',
      'courses.c3Proj': 'Project: Camera-Based Fruit Recognition System.',
      'courses.c4Title': 'Service-Oriented Application Development',
      'courses.c4Desc': 'Service-Oriented Architecture (SOA/API) and 11 protocols: HTTP/HTTPS, REST, SOAP, GraphQL, gRPC, WebSocket, Webhook, SSE, JSON-RPC, MQTT, and AMQP.',
      'courses.c4Proj': 'Project: Phuong Nam Tra Vinh Restaurant Management System.',
      'courses.c5Title': 'Data Mining',
      'courses.c5Desc': 'Core data mining algorithms: K-Means clustering, KNN & Naive Bayes classification, Association Rules, and Apriori.',
      'courses.c6Title': 'Object-Oriented Software Construction',
      'courses.c6Desc': 'Business requirement analysis, UML modeling (Use Case, Actor, Class, Sequence, and Activity Diagrams), and ERD database design.',
      'courses.c6Proj': 'Project: Tour & Travel Management System.',
      'courses.c7Title': 'Database Management Systems',
      'courses.c7Desc': 'SQL Server (T-SQL), ER modeling & relational normalization, queries, Stored Procedures, Functions, Triggers, ACID transactions, Index tuning, security, and backup/recovery.',
      'courses.c7Proj': 'Project: Library Management System.',
      'courses.c8Title': 'Software Engineering',
      'courses.c8Desc': 'Software development lifecycles (Waterfall, Agile/Scrum), requirements specification (SRS), system architecture design, software testing, project management, and maintenance.',
      'courses.c8Proj': 'Project: Phuong Nam Tra Vinh Cuisine Restaurant Website.',
      'courses.c9Title': 'Human-Computer Interaction',
      'courses.c9Desc': 'UI/UX design, user research & analysis, wireframing/prototyping, and usability evaluation following the Waterfall process.',
      'courses.c9Proj': 'Project: Literacy Learning Application for Older Adults with Limited Schooling.',
      'courses.c10Title': 'Object-Oriented Programming',
      'courses.c10Desc': '4 pillars of OOP (Encapsulation, Inheritance, Polymorphism, Abstraction), Classes & Objects, Interfaces, Abstract Classes, Overloading/Overriding, and exception handling.',

      'exp.job1Title': 'HR & IT Specialist (HR/IT)',
      'exp.job1Org': 'HappyKidsCK Development & Education Center • Remote (Online)',
      'exp.job1Time': '09/2026 – Present',
      'exp.job1Sup': 'Supervisor: Ms. Nguyen Thi Kieu – Director, HappyKidsCK Development & Education Center.',
      'exp.job1b1': 'Operate internal IT systems and manage HR & student data across 2 branches (Tan Nhut & Cang Long).',
      'exp.job1b2': 'Develop the HappyKidsCK Employee Management Software (Tan Nhut & Cang Long branches), student management & attendance apps, and digitize workflows.',
      'exp.tvuTitle': 'Software Development Contract',
      'exp.tvuOrg': 'Faculty of Information Technology – Tra Vinh University (TVU)',
      'exp.tvuB1': 'Supervisor: MSc. Le Phong Du – Vice Dean, Faculty of Information Technology.',
      'exp.tvuB2': 'Delivered contracted requirement analysis, system design, and software development for management operations at TVU IT Faculty.',
      'exp.ilingoTitle': 'Apps Script Student Management Software',
      'exp.ilingoOrg': 'iLINGO Foreign Language Center',
      'exp.ilingoTime': 'Client Project',
      'exp.ilingoB1': 'Supervisor: Mr. Huynh Van Dien – Director, iLINGO Foreign Language Center.',
      'exp.ilingoB2': 'Developed a Google Apps Script student management system for learner records, class administration, and automated operational reporting at iLINGO Foreign Language Center.',
      'exp.ilingoB3': 'Technologies: Google Apps Script, Google Sheets, JavaScript (ES6+), HTML5/CSS3.',
      'exp.thaovyTitle': 'Thao Vy Coach Lines Website',
      'exp.thaovyOrg': 'Thao Vy Coach Lines',
      'exp.thaovyTime': 'Client Project',
      'exp.thaovyB1': 'Supervisor: Mr. Duy Phong – Owner, Thao Vy Coach Lines.',
      'exp.thaovyB2': 'Designed and built a mobile-first passenger transport website featuring route lookup, departure timetables, and online ticket booking.',
      'exp.thaovyB3': 'Technologies: React, Tailwind CSS, JavaScript, RESTful API, Responsive UI.',
      'exp.internTitle': 'Information Technology Intern',
      'exp.internOrg': 'Center for Learning Resources and Academic Support, Tra Vinh University',
      'exp.internB1': 'Project: Reader Advisory Chatbot – TVU Library.',
      'exp.internSup': 'Supervisors: Ms. Huynh Nhu & Mr. Trieu Nhan Dat.',
      'exp.internB2': 'Contributed to building a chatbot assisting readers with information lookup, resource search, and library services.',
      'exp.internB3': 'Technologies: PHP, MySQL, AI, Natural Language Processing (NLP).',
      'exp.job2Title': 'Personal & Real-World Software Projects',
      'exp.job2Org': 'Service Contract',
      'exp.job2Time': '10/2024 – Present',
      'exp.job2b1': 'Built management web apps, AI chatbots, and recommendation modules.',
      'exp.job2b2': 'Researched AI Agent automation for technical content and operations.',
      'exp.acadTitle': 'Academic Projects & Graduation Thesis',
      'exp.acadOrg': 'Tra Vinh University • Supervisor: MSc. Pham Minh Duong',
      'exp.acad1Title': '1. Foundation Major Project',
      'exp.acad1Desc': 'Topic: Frontend Design for Phuong Nam Tra Vinh Restaurant Website. Supervisor: MSc. Pham Minh Duong.',
      'exp.acad2Title': '2. Specialized Major Project',
      'exp.acad2Desc': 'Topic: Developing the Phuong Nam Tra Vinh Restaurant Website. Supervisor: MSc. Pham Minh Duong.',
      'exp.acad3Title': '3. Graduation Thesis',
      'exp.acad3Desc': 'Topic: Building a Restaurant Management System with Personalized User Product Recommendations. Supervisor: MSc. Pham Minh Duong.',

      'projects.eyebrow': '05 • Projects',
      'projects.title': 'Software & AI Projects',
      'projects.lead': 'Filter by category or tap any project card for details.',
      'projects.filterAll': 'All (8)',
      'projects.filterThesis': 'Graduation Thesis (1)',
      'projects.filterClient': 'Client Projects (7)',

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

      'contact.pending': 'Pending update',
      'contact.locLabel': 'Location',
      'contact.emailBtn': 'Email',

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
