/**
 * Vu Minh Hieu - Enterprise Developer Portfolio
 * Multilingual (VI / EN), Case Study Architecture Modal, Copy UX & Scroll Interactions
 */

const i18nData = {
  vi: {
    skip_to_content: "Chuyển đến nội dung chính",
    nav_home: "Trang chủ",
    nav_about: "Giới thiệu",
    nav_arch: "Kiến trúc",
    nav_skills: "Kỹ năng",
    nav_experience: "Kinh nghiệm",
    nav_projects: "Dự án",
    nav_contact: "Liên hệ",
    hero_badge: "Sẵn sàng cho vai trò Senior Fullstack / Mobile & IoT Architect",
    hero_greeting: "Xin chào, tôi là",
    hero_subtitle: "Kỹ sư Phần mềm Fullstack với 3+ năm thực chiến thiết kế Backend hiệu năng cao (.NET 8, Microservices, BFF Gateway), Super App đa nền tảng (Flutter, React MFE) và vận hành song song 2 hệ sinh thái IoT Smart Home (AWS IoT Core & Tuya SDK) tại Sunhouse Group & Brother Vietnam.",
    btn_explore_projects: "Xem Case Studies",
    btn_view_arch: "Kiến trúc hệ thống",
    btn_contact_me: "Liên hệ",
    hero_float_title: "Chuẩn Enterprise",
    metric_exp: "Năm Kinh Nghiệm Production",
    metric_iot: "Hệ Sinh Thái IoT Song Song (AWS & Tuya)",
    metric_systems: "Hệ Thống Enterprise & Super App",
    metric_award: "Nhân Viên Tiêu Biểu (Brother VN)",
    tag_about: "Hồ sơ năng lực",
    about_title: "Về Bản Thân",
    about_desc: "Tư duy hệ thống, ưu tiên tính ổn định, bảo mật, khả năng mở rộng quy mô và giá trị vận hành dài hạn.",
    about_edu_badge: "Kỹ thuật Phần mềm • Đại học Công nghiệp Hà Nội (HaUI)",
    about_p1: "Tôi là Kỹ sư Phần mềm Fullstack tốt nghiệp ngành Kỹ thuật Phần mềm tại Đại học Công Nghiệp Hà Nội (HaUI). Với nền tảng kỹ thuật vững chắc và tư duy kiến trúc hệ thống chuẩn mực, tôi đã trực tiếp thiết kế kiến trúc và phát triển các sản phẩm công nghệ trọng yếu tại <strong>Tập đoàn SUNHOUSE</strong> và <strong>Brother Industrial Vietnam</strong>.",
    about_p2: "Thế mạnh cốt lõi của tôi tập trung vào 4 mũi nhọn: thiết kế Backend .NET 8 theo Clean Architecture & Microservices (YARP BFF Gateway, Redis, CQRS MediatR); phát triển Super App Flutter (Clean Architecture + Riverpod 2.x, Custom 2D Canvas) kèm cầu nối Native (Kotlin, Swift, Objective-C); vận hành song song 2 hệ sinh thái Smart Home IoT (AWS IoT Core MQTT + ESP32 BLE và Tuya SmartLife SDK / Sweeper P2P); cùng năng lực SQL Performance Tuning chuyên sâu.",
    about_h1_title: "Chuẩn Mực & Bền Vững",
    about_h1_desc: "Áp dụng triệt để SOLID, Clean Architecture, Feature-first và Clean Code.",
    about_h2_title: "IoT & Real-time",
    about_h2_desc: "Làm chủ ESP32 BLE, AWS IoT MQTT SigV4 và Tuya SmartLife SDK.",
    about_h3_title: "Tối Ưu Hiệu Năng CSDL",
    about_h3_desc: "Chứng chỉ SQL Tuning, phân tích Execution Plan và chiến lược Indexing.",
    about_h4_title: "Văn Hóa Doanh Nghiệp",
    about_h4_desc: "Kinh nghiệm triển khai quốc tế chuẩn Horenso, Kaizen của Nhật Bản.",
    tag_arch: "Tư duy kiến trúc",
    arch_title: "Bản Thiết Kế Hệ Thống Chuẩn Enterprise",
    arch_desc: "Mô hình kiến trúc tham chiếu đa tầng kết hợp Super App Flutter, Backend .NET 8 BFF và Dual-Track Smart Home IoT Cloud.",
    arch_l1: "Tầng Client & Native Bridge",
    arch_l2: "Tầng Gateway & Microservices (.NET 8)",
    arch_l3: "Tầng Dual IoT Cloud & Dữ liệu",
    adr1_title: "Optimistic UI + ACK Correlation",
    adr1_desc: "Thay vì chờ round-trip MQTT khiến nút bấm bị giật/nháy, UI cập nhật trạng thái tức thì kết hợp DebounceState và đối chiếu ACK correlation ID; tự động rollback nếu quá timeout.",
    adr2_title: "Capability-driven IoT Abstraction",
    adr2_desc: "Tách biệt tầng Domain khỏi SDK cụ thể của AWS IoT hay Tuya bằng Adapter/Repository pattern, giúp ứng dụng vận hành song song 2 hệ phần cứng trên cùng một trải nghiệm hợp nhất.",
    adr3_title: "SQL Execution Plan & Dapper",
    adr3_desc: "Sử dụng Dapper cho các luồng đọc/ghi tải cao kết hợp tái cấu trúc Indexing và Stored Procedures dựa trên Execution Plan, tránh N+1 và giảm tải CPU máy chủ CSDL.",
    tag_skills: "Năng lực cốt lõi",
    skills_title: "Ma Trận Kỹ Năng Kỹ Thuật",
    skills_desc: "Hệ thống kỹ năng được cấu trúc theo 4 trụ cột kỹ thuật chuẩn Enterprise Mobile & Backend Architect.",
    pillar1_title: "Backend, Microservices & Architecture",
    pillar1_desc: "Thiết kế Backend API hiệu năng cao, cơ chế phân tán, API Gateway BFF, xử lý luồng dữ liệu realtime và tuân thủ các nguyên lý kiến trúc hướng đối tượng.",
    pillar2_title: "Mobile (Flutter), Native Bridge & Frontend",
    pillar2_desc: "Phát triển Super App đa nền tảng Flutter (iOS/Android/Desktop), viết cầu nối Native Platform Channels và xây dựng kiến trúc Web Micro-frontends.",
    pillar3_title: "Smart Home IoT, Cloud & Firmware",
    pillar3_desc: "Vận hành song song 2 giải pháp Smart Home IoT: AWS IoT Core MQTT kết nối vi điều khiển ESP32 và tích hợp Tuya SmartLife SDK / Sweeper P2P SDK.",
    pillar4_title: "Database, DevOps & Quality Standards",
    pillar4_desc: "Tối ưu hóa hiệu năng truy vấn CSDL chuyên sâu, thiết kế cấu trúc dữ liệu quy mô lớn, xây dựng luồng tự động hóa CI/CD và quy trình chất lượng chuẩn quốc tế.",
    tag_exp: "Hành trình nghề nghiệp",
    exp_title: "Kinh Nghiệm Làm Việc",
    exp_desc: "Kinh nghiệm thực chiến tại các tập đoàn sản xuất và công nghệ hàng đầu.",
    job1_role: "Fullstack Developer (.NET & Flutter)",
    job1_company: "Công ty Công nghệ và Ứng dụng Sunhouse (Sunhouse Group JSC)",
    job1_period: "10/2025 - Hiện tại",
    job1_b1: "Phát triển hệ sinh thái Super App eSunhouse V2 (Flutter iOS/Android, cấu trúc feature modules theo Clean Architecture + Riverpod 2.x), hệ thống Backend API (.NET 8, Dapper, PostgreSQL/SQL Server, Redis) và Web Micro-frontends (Shell App / CRM MFE theo Module Federation).",
    job1_b2: "<strong>Kiến trúc AWS IoT Core & ESP32:</strong> Triển khai BLE Provisioning (Protocomm Security 1, ECDH Curve25519, AES-CTR); xây dựng kênh điều khiển realtime qua AWS IoT Core MQTT (SigV4 WebSocket, AWS Cognito/STS) kết hợp SignalR Hub, cơ chế Optimistic UI + DebounceState + ACK correlation chống nháy giao diện, TCP Network Guard và điều khiển giọng nói Tiếng Việt (NLP Voice Control).",
    job1_b3: "<strong>Tích hợp Tuya SDK, Sweeper P2P & Tuya Cloud song song AWS:</strong> Xây dựng cầu nối Native (Kotlin, Swift, Objective-C) tích hợp Tuya SmartLife App SDK & Tuya Cloud để ghép nối, điều khiển thiết bị theo DP Schema, quản lý kịch bản (Scene SDK) và chia sẻ thiết bị; thiết kế luồng cấp phát Tuya Credential (HMAC-SHA256) từ Backend và giải mã luồng P2P Binary/LZ4 (Sweeper SDK) để vẽ bản đồ Robot Laser 2D realtime trên Flutter bằng Custom Canvas.",
    job1_b4: "<strong>Phát triển nghiệp vụ e-Warranty, DMS & Loyalty:</strong> Xây dựng phân hệ kích hoạt/tra cứu bảo hành điện tử, nhập kho đại lý (DMS), tích xu đổi quà Sunhouse Xu (Idempotency, Contextual Palette phân hạng thành viên), Banner sự kiện động và tích hợp Firebase FCM, Zalo ZNS, MinIO.",
    job2_role: "Software Engineer (.NET & Cross-platform)",
    job2_company: "Brother Industrial Vietnam",
    job2_period: "11/2023 - 10/2025",
    job2_b1: "Thiết kế kiến trúc và phát triển toàn diện (Fullstack) các hệ thống phần mềm quản lý nội bộ, tự động hóa quy trình nghiệp vụ, thúc đẩy chuyển đổi số (DX) và cắt giảm chi phí vận hành cho các phòng ban nhà máy.",
    job2_b2: "Xây dựng các module thư viện lõi dùng chung (Core Shared Libraries) giúp chuẩn hóa kiến trúc, tăng tốc độ phân phối tính năng và đảm bảo hoàn thành xuất sắc KPI bộ phận.",
    job2_b3: "<strong>Tối ưu hóa hiệu năng CSDL (SQL Performance Tuning):</strong> Tái cấu trúc truy vấn phức tạp, thiết kế chiến lược Indexing tối ưu và tinh chỉnh Stored Procedures, giúp tăng tốc độ xử lý và cắt giảm lãng phí tài nguyên máy chủ cho các hệ thống trọng yếu đang vận hành.",
    job2_b4: "Trực tiếp xử lý sự cố (Troubleshooting), bảo trì và nâng cấp các hệ thống phần mềm trọng yếu tại nhà máy Việt Nam và chi nhánh quốc tế (Nhật Bản, Hong Kong). Đạt giải thưởng <strong>Nhân viên tiêu biểu năm - Xếp loại A+</strong> trong kỳ đánh giá nhân sự (12/2024).",
    tag_projects: "Case Studies Kiến Trúc",
    projects_title: "Dự Án Trọng Điểm",
    projects_desc: "Mỗi dự án được trình bày theo cấu trúc Bối cảnh → Kiến trúc & Trade-offs → Tác động thực tế.",
    cs_challenge: "Bài toán:",
    cs_solution: "Kiến trúc:",
    cs_impact: "Kết quả:",
    btn_case_detail: "<span>Chi tiết kiến trúc</span> <i class='bx bx-right-arrow-alt'></i>",
    p1_title: "Hệ Sinh Thái Super App, Smart Home IoT & Bảo Hành Điện Tử (eSunhouse V2)",
    p1_challenge: "Hợp nhất 2 hệ sinh thái phần cứng (ESP32 AWS IoT & Tuya SDK) cùng e-Warranty, DMS, Loyalty trên 1 Super App.",
    p1_solution: "Clean Arch + Riverpod 2.x, Native Channels (Kotlin/Swift), AWS MQTT SigV4 + Optimistic UI, giải mã Sweeper P2P LZ4 lên 2D Canvas, .NET 8 BFF.",
    p1_impact: "Điều khiển thiết bị mượt mà không nháy UI, bản đồ Robot Laser 2D realtime, giao dịch xu Loyalty đảm bảo Idempotency.",
    p2_title: "Hệ Thống Quản Lý Đặt Hàng & Phê Duyệt Điện Tử (OMS)",
    p2_challenge: "Quy trình đặt hàng & trình ký giấy tại Phòng Kỹ thuật Phát triển chậm, khó truy vết trạng thái.",
    p2_solution: "Solo Fullstack .NET 8, Dapper & EF Core, SQL Server, luồng e-Approval đa cấp kèm phân quyền ma trận và audit log.",
    p2_impact: "Số hóa 100% quy trình đặt hàng nội bộ, loại bỏ thủ tục giấy tờ và rút ngắn thời gian phê duyệt liên phòng ban.",
    p3_title: "Ứng Dụng Đa Nền Tảng Quản Lý Vận Chuyển Rack Quốc Tế",
    p3_challenge: "Hệ thống theo dõi giá đỡ hàng (Rack) xuyên biên giới bị trễ tiến độ, thiếu hỗ trợ đa nền tảng & đa ngôn ngữ.",
    p3_solution: "Flutter Cross-platform (iOS, Desktop, Web) kết hợp ASP.NET Core API, QR Scanner tốc độ cao và i18n (VI/EN/JP).",
    p3_impact: "Giải cứu thành công tiến độ dự án và đưa vào vận hành thực tế tại chi nhánh Hong Kong & Nhật Bản.",
    p4_title: "Hệ Thống Quản Lý Thay Đổi Thiết Kế Kỹ Thuật (WPF)",
    p4_challenge: "Công cụ legacy cũ thiếu ổn định, tiềm ẩn rủi ro sai lệch phiên bản bản vẽ kỹ thuật tại xưởng bảo dưỡng.",
    p4_solution: "Tái thiết kế trên WPF (C#, XAML, MVVM), tích hợp Chữ ký số điện tử (e-Signature) và QR định danh bản vẽ.",
    p4_impact: "Chuẩn hóa luồng phát hành bản vẽ bảo mật cao, loại bỏ hoàn toàn điểm nghẽn của hệ thống legacy.",
    tag_certs: "Bảo chứng chuyên môn",
    certs_title: "Chứng Chỉ & Giải Thưởng",
    certs_desc: "Quá trình liên tục nâng cấp chuyên môn kỹ thuật và những ghi nhận xuất sắc trong công việc.",
    award_title: "Nhân Viên Tiêu Biểu Năm - Đạt Loại A+",
    award_desc: "Đạt xếp loại A+ xuất sắc trong kỳ đánh giá nhân sự năm; khen thưởng Nhân viên tiêu biểu có đóng góp chuyển đổi số và phong trào công ty.",
    cert1_desc: "Chứng chỉ chuyên sâu về phân tích Execution Plan, tối ưu hóa chỉ mục (Indexing Strategy), Stored Procedures và tinh chỉnh hiệu năng hệ thống CSDL lớn.",
    cert2_desc: "Lập trình ứng dụng đa nền tảng Flutter chuyên nghiệp, State Management Riverpod, Custom Paint/Canvas và tối ưu hóa hiệu năng render UI.",
    cert3_desc: "Nền tảng kiến trúc hướng đối tượng (OOP), cấu trúc dữ liệu, MVC và lập trình hệ thống web chuyên nghiệp.",
    tag_contact: "Kết nối",
    contact_title: "Thông Tin Liên Hệ",
    contact_desc: "Sẵn sàng trao đổi về các cơ hội hợp tác, dự án công nghệ hoặc vị trí Senior Fullstack / Tech Lead.",
    contact_card_title: "Liên Hệ Trực Tiếp",
    contact_card_desc: "Tôi luôn sẵn sàng phản hồi nhanh chóng qua các kênh liên lạc dưới đây.",
    lbl_location: "Địa Điểm",
    lbl_phone: "Điện Thoại / Zalo",
    form_name: "Họ và tên của bạn",
    form_email: "Email liên hệ",
    form_msg: "Tin nhắn / Lời nhắn",
    btn_send_msg: "Gửi Tin Nhắn",
    footer_subtitle: "Fullstack Software Engineer (.NET 8 • Flutter • IoT Cloud)",
    toast_copied: "Đã sao chép: ",
    toast_mailto: "Đang mở trình gửi email..."
  },
  en: {
    skip_to_content: "Skip to main content",
    nav_home: "Home",
    nav_about: "About",
    nav_arch: "Architecture",
    nav_skills: "Skills",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_badge: "Available for Senior Fullstack / Mobile & IoT Architect Roles",
    hero_greeting: "Hi, I am",
    hero_subtitle: "Fullstack Software Engineer with 3+ years of production experience architecting high-throughput .NET 8 Microservices, cross-platform Flutter Super Apps, and dual-track Smart Home IoT ecosystems (AWS IoT Core & Tuya SDK) at Sunhouse Group & Brother Vietnam.",
    btn_explore_projects: "Explore Case Studies",
    btn_view_arch: "System Architecture",
    btn_contact_me: "Contact",
    hero_float_title: "Enterprise Grade",
    metric_exp: "Years Production Experience",
    metric_iot: "Dual IoT Cloud Ecosystems (AWS & Tuya)",
    metric_systems: "Enterprise & Super App Systems",
    metric_award: "Top Performer A+ (Brother VN)",
    tag_about: "Professional Profile",
    about_title: "About Me",
    about_desc: "System thinking mindset prioritizing stability, security, scalability, and long-term business value.",
    about_edu_badge: "Software Engineering • Hanoi University of Industry (HaUI)",
    about_p1: "I am a Fullstack Software Engineer holding a Bachelor's Degree in Software Engineering from Hanoi University of Industry (HaUI). With deep engineering fundamentals and enterprise architectural mindset, I have actively led the design and implementation of mission-critical systems at <strong>SUNHOUSE Group</strong> and <strong>Brother Industrial Vietnam</strong>.",
    about_p2: "My core expertise focuses on four pillars: Designing .NET 8 Backend systems following Clean Architecture & Microservices (YARP BFF Gateway, Redis, CQRS MediatR); Engineering Flutter Super Apps (Clean Architecture + Riverpod 2.x, Custom 2D Canvas) with Native Bridges (Kotlin, Swift, Objective-C); Operating dual-track Smart Home IoT ecosystems (AWS IoT Core MQTT + ESP32 BLE and Tuya SmartLife SDK / Sweeper P2P); and In-depth SQL Performance Tuning.",
    about_h1_title: "Standard & Resilient",
    about_h1_desc: "Strict adherence to SOLID principles, Clean Architecture, Feature-first modular design, and Clean Code.",
    about_h2_title: "IoT & Real-time Systems",
    about_h2_desc: "Deep mastery of ESP32 BLE hardware provisioning, AWS IoT MQTT SigV4, and Tuya SmartLife SDKs.",
    about_h3_title: "Database Optimization",
    about_h3_desc: "Certified SQL Database Performance Tuning, query execution plan analysis, and stored procedure optimization.",
    about_h4_title: "Enterprise Culture",
    about_h4_desc: "International delivery experience following Japanese corporate standards (Horenso, Kaizen).",
    tag_arch: "Architectural Thinking",
    arch_title: "Enterprise Reference Architecture",
    arch_desc: "Multi-layered reference blueprint combining Flutter Super App, .NET 8 BFF Backend, and Dual-Track Smart Home IoT Cloud.",
    arch_l1: "Client & Native Bridge Layer",
    arch_l2: "Gateway & Microservices Layer (.NET 8)",
    arch_l3: "Dual IoT Cloud & Tuned Data Layer",
    adr1_title: "Optimistic UI + ACK Correlation",
    adr1_desc: "Instead of waiting for MQTT round-trips that cause UI flicker, state updates optimistically with DebounceState and ACK correlation ID tracking; auto-rollbacks on timeout.",
    adr2_title: "Capability-driven IoT Abstraction",
    adr2_desc: "Decoupled Domain from vendor SDKs (AWS IoT & Tuya) via Adapter/Repository patterns, enabling two hardware ecosystems to run seamlessly under one unified UX.",
    adr3_title: "SQL Execution Plan & Dapper",
    adr3_desc: "Leveraged Dapper for high-throughput read/write paths alongside Execution Plan-driven Indexing and Stored Procedure tuning to eliminate N+1 and reduce DB CPU load.",
    tag_skills: "Core Competencies",
    skills_title: "Technical Skills Matrix",
    skills_desc: "Structured across 4 foundational engineering pillars aligned with Enterprise Mobile & Backend Architect standards.",
    pillar1_title: "Backend, Microservices & Architecture",
    pillar1_desc: "Architecting high-throughput distributed APIs, BFF Gateway pattern, real-time message broadcasting, and domain-driven design.",
    pillar2_title: "Mobile (Flutter), Native Bridge & Frontend",
    pillar2_desc: "Delivering cross-platform Super Apps on Flutter (iOS/Android/Desktop), low-level Native Platform Channels, and Web Micro-frontends.",
    pillar3_title: "Smart Home IoT, Cloud & Firmware",
    pillar3_desc: "Dual-track Smart Home IoT engineering: AWS IoT Core MQTT for ESP32 microcontrollers alongside Tuya SmartLife App SDK & Sweeper P2P.",
    pillar4_title: "Database, DevOps & Quality Standards",
    pillar4_desc: "High-performance database query tuning, high-scale schema design, automated CI/CD pipelines, and international software quality standards.",
    tag_exp: "Career Journey",
    exp_title: "Work Experience",
    exp_desc: "Proven production track record across tier-one manufacturing and technology corporations.",
    job1_role: "Fullstack Developer (.NET & Flutter)",
    job1_company: "Sunhouse Technology and Application JSC (Sunhouse Group)",
    job1_period: "10/2025 - Present",
    job1_b1: "Architected and delivered the eSunhouse V2 Super App ecosystem (Flutter iOS/Android, feature-first Clean Architecture + Riverpod 2.x), Backend APIs (.NET 8, Dapper, PostgreSQL/SQL Server, Redis), and Web Micro-frontends (Shell App / CRM MFE via Module Federation).",
    job1_b2: "<strong>AWS IoT Core & ESP32 Architecture:</strong> Engineered BLE Provisioning (Protocomm Security 1, ECDH Curve25519, AES-CTR); built real-time device control channels via AWS IoT Core MQTT (SigV4 WebSocket, AWS Cognito/STS) integrated with SignalR Hub, Optimistic UI + DebounceState + ACK correlation for flicker-free UX, TCP Network Guard, and Vietnamese Voice Control (NLP).",
    job1_b3: "<strong>Dual Tuya SDK, Sweeper P2P & Tuya Cloud Integration:</strong> Developed Native Platform Channels (Kotlin, Swift, Objective-C) integrating Tuya SmartLife App SDK & Tuya Cloud for device pairing, DP Schema control, Scene automation, and device sharing; designed Backend Tuya Credential provisioning (HMAC-SHA256) and decoded binary/LZ4 P2P streams (Sweeper SDK) to render real-time 2D Laser Robot Maps on Flutter.",
    job1_b4: "<strong>e-Warranty, DMS & Loyalty Modules:</strong> Developed digital warranty activation/lookup, dealer inventory workflows (DMS), Loyalty points redemption (Sunhouse Xu with Idempotency and Contextual Palette tiering), dynamic event banners, and Firebase FCM, Zalo ZNS, MinIO integrations.",
    job2_role: "Software Engineer (.NET & Cross-platform)",
    job2_company: "Brother Industrial Vietnam",
    job2_period: "11/2023 - 10/2025",
    job2_b1: "Architected and developed full-stack internal management systems, automating business workflows, driving Digital Transformation (DX), and reducing operational overhead across manufacturing departments.",
    job2_b2: "Engineered Core Shared Libraries to standardize software architecture, accelerate feature delivery, and consistently achieve departmental KPIs.",
    job2_b3: "<strong>SQL Performance Tuning:</strong> Refactored complex queries, designed optimal indexing strategies, and tuned Stored Procedures to significantly boost throughput and eliminate server resource bottlenecks for high-load systems.",
    job2_b4: "Led troubleshooting, maintenance, and system upgrades for core applications across Vietnamese manufacturing plants and international branches (Japan, Hong Kong). Awarded <strong>Employee of the Year - Rated A+</strong> in annual performance review (12/2024).",
    tag_projects: "Architectural Case Studies",
    projects_title: "Featured Projects",
    projects_desc: "Each project is structured by Context → Architecture & Trade-offs → Business Impact.",
    cs_challenge: "Challenge:",
    cs_solution: "Architecture:",
    cs_impact: "Impact:",
    btn_case_detail: "<span>Architecture Details</span> <i class='bx bx-right-arrow-alt'></i>",
    p1_title: "eSunhouse V2 Super App, Smart Home IoT & e-Warranty Ecosystem",
    p1_challenge: "Unify dual hardware ecosystems (ESP32 AWS IoT & Tuya SDK) alongside e-Warranty, DMS, and Loyalty in one Super App.",
    p1_solution: "Clean Arch + Riverpod 2.x, Native Channels (Kotlin/Swift), AWS MQTT SigV4 + Optimistic UI, Sweeper P2P LZ4 2D Canvas, .NET 8 BFF.",
    p1_impact: "Flicker-free device control, real-time 2D Laser Robot mapping, and idempotent Loyalty coin transactions.",
    p2_title: "Order Management & Electronic Approval System (OMS)",
    p2_challenge: "Paper-based internal purchasing and requisition approvals in Engineering Dept were slow and hard to trace.",
    p2_solution: "Solo Fullstack .NET 8, Dapper & EF Core, SQL Server, multi-stage e-Approval workflow with matrix RBAC and audit logging.",
    p2_impact: "100% digitized internal ordering, eliminated paperwork, and accelerated cross-department approval cycle times.",
    p3_title: "Cross-platform International Rack Logistics Management App",
    p3_challenge: "Cross-border cargo rack tracking system was behind schedule and lacked cross-platform & multi-language support.",
    p3_solution: "Flutter Cross-platform (iOS, Desktop, Web) backed by ASP.NET Core API, high-speed QR Scanner, and i18n (VI/EN/JP).",
    p3_impact: "Rescued delivery timeline and deployed into production across Hong Kong and Japan branches.",
    p4_title: "Engineering Design Change Management System (WPF)",
    p4_challenge: "Unstable legacy tools risked drawing version mismatches across maintenance engineering workflows.",
    p4_solution: "Re-architected on WPF (C#, XAML, MVVM) with secure digital signatures (e-Signature) and drawing QR identification.",
    p4_impact: "Standardized secure drawing release pipelines and eliminated legacy system bottlenecks.",
    tag_certs: "Verified Expertise",
    certs_title: "Certifications & Honors",
    certs_desc: "Continuous technical advancement and professional recognitions.",
    award_title: "Employee of the Year - Rated A+",
    award_desc: "Awarded top rating A+ in annual corporate review; honored as outstanding contributor for Digital Transformation and company initiatives.",
    cert1_desc: "Advanced certification covering SQL query execution plans, indexing strategies, stored procedure tuning, and high-concurrency database optimization.",
    cert2_desc: "Professional cross-platform engineering with Flutter, Riverpod state management, custom 2D Canvas rendering, and UI performance profiling.",
    cert3_desc: "Comprehensive foundation in Object-Oriented Programming (OOP), data structures, MVC architecture, and enterprise Java Web development.",
    tag_contact: "Get in Touch",
    contact_title: "Contact Information",
    contact_desc: "Open to discussing collaborative engineering initiatives, high-impact projects, or Senior Fullstack / Tech Lead roles.",
    contact_card_title: "Direct Contact",
    contact_card_desc: "Feel free to reach out directly through any of the channels below.",
    lbl_location: "Location",
    lbl_phone: "Phone / Zalo",
    form_name: "Your Full Name",
    form_email: "Your Email Address",
    form_msg: "Message / Inquiry",
    btn_send_msg: "Send Message",
    footer_subtitle: "Fullstack Software Engineer (.NET 8 • Flutter • IoT Cloud)",
    toast_copied: "Copied: ",
    toast_mailto: "Opening email client..."
  }
};

// Detailed Case Study Modal Data
const caseStudyDetails = {
  p1: {
    company: "SUNHOUSE GROUP (10/2025 - Present)",
    vi: {
      title: "eSunhouse V2 Super App & Dual-Track Smart Home IoT",
      sections: [
        { heading: "1. Bối cảnh & Ràng buộc (Context & Constraints)", body: "Phải vận hành đồng thời 2 dòng phần cứng IoT khác biệt hoàn toàn (ESP32 tự chủ qua AWS IoT Core và thiết bị OEM qua Tuya SDK) cùng các phân hệ thương mại e-Warranty, DMS, Loyalty trên cùng 1 ứng dụng Flutter." },
        { heading: "2. Giải pháp Kiến trúc (Architecture & Decisions)", items: [
          "<strong>Mobile Clean Architecture:</strong> Tổ chức feature-first modular với Riverpod 2.x, tách biệt tầng Domain khỏi SDK cụ thể.",
          "<strong>AWS IoT Track:</strong> ESP32 BLE Provisioning (Protocomm Security 1, ECDH Curve25519, AES-CTR); kênh điều khiển MQTT SigV4 WebSocket qua Cognito/STS; Optimistic UI + DebounceState + ACK correlation chống nháy trạng thái.",
          "<strong>Tuya IoT Track:</strong> Native Platform Channels (Kotlin/Swift/Obj-C) bọc Tuya SmartLife SDK; giải mã luồng P2P Binary/LZ4 (Sweeper SDK) vẽ bản đồ Robot Laser 2D realtime bằng Flutter Custom Canvas.",
          "<strong>Backend .NET 8:</strong> YARP BFF Gateway, CQRS MediatR, cấp phát Tuya Credential (HMAC-SHA256), tích xu Loyalty đảm bảo Idempotency."
        ]},
        { heading: "3. Giá trị & Tác động (Impact)", body: "Trải nghiệm điều khiển hợp nhất, mượt mà không giật lag trên iOS/Android, hỗ trợ điều khiển giọng nói Tiếng Việt (NLP) và mở rộng nhanh thiết bị mới qua DP Schema." }
      ]
    },
    en: {
      title: "eSunhouse V2 Super App & Dual-Track Smart Home IoT",
      sections: [
        { heading: "1. Context & Constraints", body: "Required operating two completely different IoT hardware ecosystems (in-house ESP32 on AWS IoT Core and OEM devices on Tuya SDK) alongside e-Warranty, DMS, and Loyalty in a single Flutter Super App." },
        { heading: "2. Architecture & Key Decisions", items: [
          "<strong>Mobile Clean Architecture:</strong> Feature-first modular structure with Riverpod 2.x, isolating Domain logic from vendor SDKs.",
          "<strong>AWS IoT Track:</strong> ESP32 BLE Provisioning (Protocomm Security 1, ECDH Curve25519, AES-CTR); MQTT SigV4 WebSocket via Cognito/STS; Optimistic UI + DebounceState + ACK correlation for flicker-free controls.",
          "<strong>Tuya IoT Track:</strong> Custom Native Platform Channels (Kotlin/Swift/Obj-C) wrapping Tuya SmartLife SDK; decoded binary/LZ4 P2P streams (Sweeper SDK) to render real-time 2D Laser Robot Maps on Flutter Custom Canvas.",
          "<strong>.NET 8 Backend:</strong> YARP BFF Gateway, CQRS MediatR, Backend Tuya Credential provisioning (HMAC-SHA256), and idempotent Loyalty transactions."
        ]},
        { heading: "3. Business Impact", body: "Unified, flicker-free smart home control across iOS/Android, Vietnamese NLP Voice Control, and rapid onboarding of new devices via capability-driven DP Schemas." }
      ]
    }
  },
  p2: {
    company: "BROTHER INDUSTRIAL VIETNAM (01/2025 - 06/2025)",
    vi: {
      title: "Hệ Thống Quản Lý Đặt Hàng & Phê Duyệt Điện Tử (OMS)",
      sections: [
        { heading: "1. Bối cảnh & Ràng buộc", body: "Phòng Kỹ thuật Phát triển sử dụng quy trình đặt hàng và trình ký giấy thủ công, tốn nhiều thời gian luân chuyển hồ sơ và khó tra cứu lịch sử phê duyệt." },
        { heading: "2. Giải pháp Kiến trúc", items: [
          "Thiết kế Fullstack trên nền tảng .NET 8 (ASP.NET Core), kết hợp Dapper cho truy vấn hiệu năng cao và EF Core cho nghiệp vụ CRUD.",
          "Xây dựng động cơ phê duyệt điện tử đa cấp (e-Approval) kèm phân quyền ma trận theo phòng ban/chức danh và Audit Log đầy đủ.",
          "Tối ưu truy vấn SQL Server (Indexing & Stored Procedures) đảm bảo phản hồi nhanh khi tra cứu dữ liệu đơn hàng lớn."
        ]},
        { heading: "3. Giá trị & Tác động", body: "Số hóa 100% quy trình đặt hàng nội bộ, loại bỏ hoàn toàn giấy tờ thủ công và rút ngắn thời gian xử lý đơn hàng." }
      ]
    },
    en: {
      title: "Order Management & Electronic Approval System (OMS)",
      sections: [
        { heading: "1. Context & Constraints", body: "The Engineering Development Dept relied on paper-based order requisitions and physical signatures, causing bottlenecks and poor traceability." },
        { heading: "2. Architecture & Key Decisions", items: [
          "Solo Fullstack architecture on .NET 8 (ASP.NET Core), combining Dapper for high-throughput queries and EF Core for transactional workflows.",
          "Built a multi-tier electronic approval (e-Approval) engine with matrix RBAC permissions and complete audit trails.",
          "Tuned SQL Server Indexing and Stored Procedures for fast reporting across large order histories."
        ]},
        { heading: "3. Business Impact", body: "100% digitized internal ordering, eliminated paper trails, and accelerated cross-department approval cycle times." }
      ]
    }
  },
  p3: {
    company: "BROTHER INDUSTRIAL VIETNAM (12/2024 - 02/2025)",
    vi: {
      title: "Ứng Dụng Đa Nền Tảng Quản Lý Vận Chuyển Rack Quốc Tế",
      sections: [
        { heading: "1. Bối cảnh & Ràng buộc", body: "Dự án theo dõi vòng đời giá đỡ hàng (Rack) xuất nhập khẩu bị chậm tiến độ, cần chạy đồng thời trên iOS, Desktop và Web cho nhiều chi nhánh quốc tế." },
        { heading: "2. Giải pháp Kiến trúc", items: [
          "Sử dụng Flutter Cross-platform (1 codebase cho iOS, Desktop, Web) kết nối ASP.NET Core Web API & SQL Server.",
          "Tích hợp trình quét QR Code tốc độ cao phục vụ kiểm đếm tại kho vận.",
          "Thiết kế kiến trúc đa ngôn ngữ i18n (Tiếng Việt / Tiếng Anh / Tiếng Nhật) phục vụ vận hành xuyên quốc gia."
        ]},
        { heading: "3. Giá trị & Tác động", body: "Giải cứu thành công tiến độ dự án và đưa vào vận hành ổn định tại nhà máy Việt Nam cùng chi nhánh Hong Kong và Nhật Bản." }
      ]
    },
    en: {
      title: "Cross-platform International Rack Logistics Management App",
      sections: [
        { heading: "1. Context & Constraints", body: "A cross-border cargo rack tracking initiative was behind schedule and required unified support across iOS, Desktop, and Web for international branches." },
        { heading: "2. Architecture & Key Decisions", items: [
          "Engineered a single-codebase Flutter Cross-platform app (iOS, Desktop, Web) backed by ASP.NET Core Web API and SQL Server.",
          "Integrated hardware-accelerated QR Code scanning for high-speed warehouse rack check-in/out.",
          "Built comprehensive i18n localization (Vietnamese / English / Japanese) for international logistics teams."
        ]},
        { heading: "3. Business Impact", body: "Rescued the overdue schedule and successfully deployed into production across Vietnam, Hong Kong, and Japan branches." }
      ]
    }
  },
  p4: {
    company: "BROTHER INDUSTRIAL VIETNAM (09/2024 - 12/2024)",
    vi: {
      title: "Hệ Thống Quản Lý Thay Đổi Thiết Kế Kỹ Thuật (WPF)",
      sections: [
        { heading: "1. Bối cảnh & Ràng buộc", body: "Công cụ legacy cũ quản lý sửa đổi bản vẽ kỹ thuật tại phòng Kỹ thuật Bảo dưỡng thường xuyên gặp lỗi và thiếu cơ chế xác thực phiên bản." },
        { heading: "2. Giải pháp Kiến trúc", items: [
          "Tái cấu trúc hoàn toàn trên Desktop WPF (C#, XAML) theo mô hình MVVM chuẩn mực.",
          "Tích hợp Chữ ký số điện tử (e-Signature) và sinh mã QR định danh trực tiếp trên bản vẽ phát hành.",
          "Chuẩn hóa luồng kiểm duyệt phiên bản bản vẽ trên SQL Server."
        ]},
        { heading: "3. Giá trị & Tác động", body: "Loại bỏ hoàn toàn điểm nghẽn của hệ thống legacy, đảm bảo tính toàn vẹn và bảo mật của bản vẽ kỹ thuật sản xuất." }
      ]
    },
    en: {
      title: "Engineering Design Change Management System (WPF)",
      sections: [
        { heading: "1. Context & Constraints", body: "Legacy tools for managing technical drawing revisions in Maintenance Engineering were unstable and lacked reliable version verification." },
        { heading: "2. Architecture & Key Decisions", items: [
          "Re-architected on Desktop WPF (C#, XAML) following strict MVVM separation of concerns.",
          "Integrated secure digital signatures (e-Signature) and automated QR code identifiers on released drawings.",
          "Standardized revision approval workflows backed by SQL Server."
        ]},
        { heading: "3. Business Impact", body: "Eliminated legacy bottlenecks and ensured strict version integrity and security for manufacturing technical drawings." }
      ]
    }
  }
};

let currentLang = localStorage.getItem('portfolio_lang') || 'vi';

function setLanguage(lang) {
  if (!i18nData[lang]) return;
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  const dict = i18nData[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.title = lang === 'vi'
    ? "Vũ Minh Hiếu | Kỹ Sư Phần Mềm Fullstack (.NET 8 & Flutter)"
    : "Vu Minh Hieu | Fullstack Software Engineer (.NET 8 & Flutter)";
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    const prefix = i18nData[currentLang]?.toast_copied || 'Copied: ';
    showToast(prefix + text);
  } catch {
    showToast(text);
  }
}

// Mobile Menu Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu) navMenu.classList.remove('show');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll Active Link Highlight
const sections = document.querySelectorAll('section[id]');
function highlightActiveSection() {
  const scrollY = window.pageYOffset;
  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 110;
    const sectionId = current.getAttribute('id');
    const navLink = document.querySelector(`.nav-menu a[href*="#${sectionId}"]`);

    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add('active-link');
      } else {
        navLink.classList.remove('active-link');
      }
    }
  });
}
window.addEventListener('scroll', highlightActiveSection, { passive: true });

// Case Study Modal
const caseModal = document.getElementById('case-modal');
const modalCompany = document.getElementById('modal-company');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function openCaseModal(projectId) {
  const data = caseStudyDetails[projectId];
  if (!data || !caseModal) return;
  const content = data[currentLang] || data.vi;

  modalCompany.textContent = data.company;
  modalTitle.textContent = content.title;
  modalBody.innerHTML = content.sections.map(sec => {
    if (sec.items) {
      return `<div class="modal-section"><h4>${sec.heading}</h4><ul>${sec.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
    }
    return `<div class="modal-section"><h4>${sec.heading}</h4><p>${sec.body}</p></div>`;
  }).join('');

  caseModal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose?.focus();
}

function closeCaseModal() {
  if (!caseModal || caseModal.hidden) return;
  caseModal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('.btn-case-detail').forEach(btn => {
  btn.addEventListener('click', () => openCaseModal(btn.getAttribute('data-project')));
});

modalClose?.addEventListener('click', closeCaseModal);
caseModal?.addEventListener('click', (e) => {
  if (e.target === caseModal) closeCaseModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCaseModal();
});

// Copy buttons & Contact Form
document.getElementById('btn-copy-email-hero')?.addEventListener('click', () => copyText('hieuvm.bo.01@gmail.com'));
document.querySelectorAll('.btn-icon-copy').forEach(btn => {
  btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy') || ''));
});

document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('c-name')?.value.trim() || '';
  const email = document.getElementById('c-email')?.value.trim() || '';
  const msg = document.getElementById('c-msg')?.value.trim() || '';
  const subject = encodeURIComponent(`[Portfolio Contact] ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
  showToast(i18nData[currentLang]?.toast_mailto || 'Opening email client...');
  window.location.href = `mailto:hieuvm.bo.01@gmail.com?subject=${subject}&body=${body}`;
});

// Language Switcher
document.getElementById('btn-lang-vi')?.addEventListener('click', () => setLanguage('vi'));
document.getElementById('btn-lang-en')?.addEventListener('click', () => setLanguage('en'));

document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
  highlightActiveSection();
});

/*===== POLISH: scroll progress, header shadow, reveal on scroll =====*/
(() => {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);
  const header = document.getElementById('header');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    header && header.classList.toggle('scrolled', scrollY > 20);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const targets = document.querySelectorAll('.section-header, .metric-card, .arch-blueprint, .adr-card, .skill-pillar-card, .timeline-item, .project-card, .cert-card, .contact-card, .about-grid');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  targets.forEach(t => { t.classList.add('reveal'); io.observe(t); });
})();
