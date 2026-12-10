/* ============================================================================
 * 全站文案归档 / Central text archive
 * ----------------------------------------------------------------------------
 * 站点上所有可见文字（中文 / 英文）都集中在这一个文件里。
 * All visible copy of the site (Chinese / English) lives in this single file.
 *
 * 结构 / Structure
 *   SITE_TEXT.shared        语言无关的数据（图片路径、坐标、分类 id…）
 *   SITE_TEXT.zh            简体中文文案
 *   SITE_TEXT.en            English copy
 *
 * 想改文字时，只需要改 zh / en 两个对象里对应的字段即可，
 * index.html 和 assets/js/script.js 不需要动。
 * To change wording, edit the matching field in zh / en only — never the
 * HTML shell or script.js.
 * ========================================================================== */

window.SITE_TEXT = {

  /* 首次访问：浏览器语言为中文时显示中文，否则显示英文；手动切换后会记住选择。
     First visit: Chinese for Chinese browsers, English otherwise. The manual
     choice is remembered in localStorage; ?lang=zh / ?lang=en forces one. */

  /* ------------------------------------------------------------------------
   * 语言无关的数据 / Language-independent data
   * ---------------------------------------------------------------------- */
  shared: {

    /* 侧栏证书缩略图 / certificate thumbnails in the sidebar */
    certificates: [
      './assets/images/04_certificates/certificate-1.png',
      './assets/images/04_certificates/certificate-5.png',
      './assets/images/04_certificates/certificate-100.jpg',
      './assets/images/04_certificates/certificate-6.png',
      './assets/images/04_certificates/certificate-101.png',
      './assets/images/04_certificates/certificate-7.jpg',
      './assets/images/04_certificates/certificate-4.png',
      './assets/images/04_certificates/certificate-10.jpg',
      './assets/images/04_certificates/certificate-80.png',
      './assets/images/04_certificates/certificate-8.png',
      './assets/images/04_certificates/certificate-3.png',
      './assets/images/04_certificates/certificate-4.png'
    ],

    /* 作品集卡片：src 图片，cat 分类 id，title / caption 指向文案 key
       Portfolio cards: src image, cat category id, title / caption text keys */
    portfolioItems: [
      { src: './assets/images/03_experience/1_club/Campus-Experience-UTRA-SUMO.jpg', cat: 'club', title: 'utra', caption: 'utraPhoto' },
      { src: './assets/images/03_experience/1_club/google_develop_student_club.png', cat: 'club', title: 'gdsc', caption: 'gdscActivity' },
      { src: './assets/images/03_experience/1_club/UTADA-1.png', cat: 'club', title: 'utada', caption: 'utada1' },
      { src: './assets/images/03_experience/1_club/UTADA-2.png', cat: 'club', title: 'utada', caption: 'utada2' },
      { src: './assets/images/03_experience/2_SUMO_Arduino_Design/project-14.jpg', cat: 'club', title: 'sumo', caption: 'sumoBuild' },
      { src: './assets/images/03_experience/2_SUMO_Arduino_Design/project-15.jpg', cat: 'club', title: 'sumo', caption: 'sumoBuild' },
      { src: './assets/images/03_experience/2_SUMO_Arduino_Design/project-16.jpg', cat: 'club', title: 'sumo', caption: 'sumoBuild' },
      { src: './assets/images/03_experience/2_SUMO_Arduino_Design/project-17.jpg', cat: 'club', title: 'sumo', caption: 'sumoBuild' },
      { src: './assets/images/03_experience/2_SUMO_Arduino_Design/project-19.jpg', cat: 'club', title: 'sumo', caption: 'sumoBuild' },
      { src: './assets/images/03_experience/2_SUMO_Arduino_Design/project-31.jpg', cat: 'club', title: 'sumo', caption: 'sumoBuild' },
      { src: './assets/images/03_experience/2_SUMO_Arduino_Design/project-32.jpg', cat: 'club', title: 'sumo', caption: 'sumoBuild' },
      { src: './assets/images/03_experience/2_SUMO_Arduino_Design/SUMO_arduino_draft.png', cat: 'club', title: 'sumo', caption: 'sumoDraft' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/ECE496 Poster_00.png', cat: 'graduate design', title: 'ece496', caption: 'ece496Poster' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/project-75.jpg', cat: 'graduate design', title: 'ece496', caption: 'ece496Build' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/project-76.jpg', cat: 'graduate design', title: 'ece496', caption: 'ece496Build' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/project-77.jpg', cat: 'graduate design', title: 'ece496', caption: 'ece496Build' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/project-78.jpg', cat: 'graduate design', title: 'ece496', caption: 'ece496Build' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/SUMO_arduino_draft.png', cat: 'graduate design', title: 'ece496', caption: 'ece496Draft' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/屏幕截图 2024-04-20 132744.png', cat: 'graduate design', title: 'ece496', caption: 'ece496Ui' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/屏幕截图 2024-04-20 132822.png', cat: 'graduate design', title: 'ece496', caption: 'ece496Ui' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/屏幕截图 2024-04-20 132839.png', cat: 'graduate design', title: 'ece496', caption: 'ece496Ui' },
      { src: './assets/images/03_experience/3_Raspberry_PI_Robot_Design/屏幕截图 2024-04-20 132850.png', cat: 'graduate design', title: 'ece496', caption: 'ece496Ui' },
      { src: './assets/images/03_experience/4_Web_Design/屏幕截图 2023-07-04 161417.png', cat: 'web design', title: 'web', caption: 'webShot' },
      { src: './assets/images/03_experience/4_Web_Design/屏幕截图 2023-07-04 164507.png', cat: 'web design', title: 'web', caption: 'webShot' },
      { src: './assets/images/03_experience/4_Web_Design/屏幕截图 2023-07-04 164624.png', cat: 'web design', title: 'web', caption: 'webShot' },
      { src: './assets/images/03_experience/5_neural_network/project-101.png', cat: 'software design', title: 'nn', caption: 'nnShot' },
      { src: './assets/images/03_experience/5_neural_network/project-102.png', cat: 'software design', title: 'nn', caption: 'nnShot' },
      { src: './assets/images/03_experience/5_neural_network/project-103.png', cat: 'software design', title: 'nn', caption: 'nnShot' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-100.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-101.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-102.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-103.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-104.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-105.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-106.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-107.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-11.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-12.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-13.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/6_DIY_Computer/project-18.jpg', cat: 'hardware design', title: 'diy', caption: 'diy' },
      { src: './assets/images/03_experience/7_GIS_Map_Software/2.PNG', cat: 'software design', title: 'gis', caption: 'gis' },
      { src: './assets/images/03_experience/7_GIS_Map_Software/project-1.PNG', cat: 'software design', title: 'gis', caption: 'gis' },
      { src: './assets/images/03_experience/7_GIS_Map_Software/project-10.png', cat: 'software design', title: 'gis', caption: 'gis' },
      { src: './assets/images/03_experience/7_GIS_Map_Software/project-73.PNG', cat: 'software design', title: 'gis', caption: 'gis' },
      { src: './assets/images/03_experience/7_GIS_Map_Software/project-74.PNG', cat: 'software design', title: 'gis', caption: 'gis' },
      { src: './assets/images/03_experience/8_machine_shop/Machine_shop.png', cat: 'hardware design', title: 'machining', caption: 'machiningOverview' },
      { src: './assets/images/03_experience/8_machine_shop/project-21.jpg', cat: 'hardware design', title: 'machining', caption: 'machining' },
      { src: './assets/images/03_experience/8_machine_shop/project-5.jpg', cat: 'hardware design', title: 'machining', caption: 'machining' },
      { src: './assets/images/03_experience/8_machine_shop/project-6.jpg', cat: 'hardware design', title: 'machining', caption: 'machining' },
      { src: './assets/images/03_experience/8_machine_shop/project-8.jpg', cat: 'hardware design', title: 'machining', caption: 'machining' },
      { src: './assets/images/03_experience/9_FPGA/project-1.jpg', cat: 'hardware design', title: 'fpga', caption: 'fpga' },
      { src: './assets/images/03_experience/9_FPGA/project-2.jpg', cat: 'hardware design', title: 'fpga', caption: 'fpga' },
      { src: './assets/images/03_experience/9_FPGA/project-3.jpg', cat: 'hardware design', title: 'fpga', caption: 'fpga' },
      { src: './assets/images/03_experience/9_FPGA/project-4.jpg', cat: 'hardware design', title: 'fpga', caption: 'fpga' },
      { src: './assets/images/03_experience/9_FPGA/project-7.jpg', cat: 'hardware design', title: 'fpga', caption: 'fpga' },
      { src: './assets/images/03_experience/9_FPGA/project-73.png', cat: 'hardware design', title: 'fpga', caption: 'fpga' },
      { src: './assets/images/03_experience/10_Software_植物大战僵尸/project-100.jpg', cat: 'software design', title: 'pvz', caption: 'pvz' },
      { src: './assets/images/03_experience/10_Software_植物大战僵尸/project-101.jpg', cat: 'software design', title: 'pvz', caption: 'pvz' },
      { src: './assets/images/03_experience/11_SQL数据库的管理/SQL航班大纲.png', cat: 'software design', title: 'sql', caption: 'sqlSchema' },
      { src: './assets/images/03_experience/11_SQL数据库的管理/SQL航班数据1.png', cat: 'software design', title: 'sql', caption: 'sqlData' },
      { src: './assets/images/03_experience/12_KUKA/图片1.png', cat: 'hardware design', title: 'kuka', caption: 'kuka' },
      { src: './assets/images/03_experience/12_KUKA/图片2.png', cat: 'hardware design', title: 'kuka', caption: 'kuka' },
      { src: './assets/images/03_experience/12_KUKA/图片3.jpg', cat: 'hardware design', title: 'kuka', caption: 'kuka' },
      { src: './assets/images/03_experience/13_新能源动力电池/图片1.png', cat: 'work experience', title: 'catl', caption: 'catl' },
      { src: './assets/images/03_experience/13_新能源动力电池/图片2.png', cat: 'work experience', title: 'catl', caption: 'catl' },
      { src: './assets/images/03_experience/14_锦凌实习经历/图片1.png', cat: 'work experience', title: 'jinling', caption: 'jinling' },
      { src: './assets/images/03_experience/14_锦凌实习经历/图片2.png', cat: 'work experience', title: 'jinling', caption: 'jinling' },
      { src: './assets/images/03_experience/14_锦凌实习经历/图片3.png', cat: 'work experience', title: 'jinling', caption: 'jinling' },
      { src: './assets/images/03_experience/14_锦凌实习经历/图片4.png', cat: 'work experience', title: 'jinling', caption: 'jinling' },
      { src: './assets/images/03_experience/15_Client\'s_Chose_Award/client_award1.jpg', cat: 'award', title: 'award', caption: 'award' },
      { src: './assets/images/03_experience/15_Client\'s_Chose_Award/client_award2.jpg', cat: 'award', title: 'award', caption: 'award' },
      { src: './assets/images/03_experience/15_Client\'s_Chose_Award/client_award3.jpg', cat: 'award', title: 'award', caption: 'award' },
      { src: './assets/images/06_graduate/project-79.jpg', cat: 'graduate', title: 'graduate', caption: 'gradPhoto' },
      { src: './assets/images/06_graduate/UTENG Computer Composite 2022-2023.jpg', cat: 'graduate', title: 'graduate', caption: 'gradComposite' },
      { src: './assets/images/05_简历/徐锦涛的简历_2024年_00.png', cat: 'resume', title: 'resume', caption: 'resume1' },
      { src: './assets/images/05_简历/徐锦涛的简历_2024年_01.png', cat: 'resume', title: 'resume', caption: 'resume2' },
      { src: './assets/images/05_简历/徐锦涛的简历_2024年_02.png', cat: 'resume', title: 'resume', caption: 'resume3' },
      { src: './assets/images/05_简历/徐锦涛的简历_2024年_03.png', cat: 'resume', title: 'resume', caption: 'resume4' },
      { src: './assets/images/05_简历/徐锦涛的简历_2024年_04.png', cat: 'resume', title: 'resume', caption: 'resume5' }
    ],

    /* 中国地图：去过的地方（省份名用于省份高亮，经纬度用于打点）
       China map: visited places (Chinese province name drives the highlight) */
    dreamPlaces: [
      { key: 'shenzhen', lat: 22.54, lon: 114.06, province: '广东省' },
      { key: 'zhuhai', lat: 22.35, lon: 113.50, province: '广东省' },
      { key: 'dongguan', lat: 23.02, lon: 113.75, province: '广东省' },
      { key: 'chongqing', lat: 29.56, lon: 106.55, province: '重庆市' },
      { key: 'chengdu', lat: 30.57, lon: 104.07, province: '四川省' },
      { key: 'hongkong', lat: 22.32, lon: 114.17, province: '香港特别行政区' },
      { key: 'macau', lat: 22.12, lon: 113.56, province: '澳门特别行政区' },
      { key: 'ningde', lat: 26.66, lon: 119.55, province: '福建省' },
      { key: 'ningbo', lat: 29.87, lon: 121.55, province: '浙江省' },
      { key: 'shanghai', lat: 31.23, lon: 121.47, province: '上海市' },
      { key: 'xian', lat: 34.34, lon: 108.94, province: '陕西省' },
      { key: 'qinghai', lat: 36.62, lon: 101.78, province: '青海省' },
      { key: 'xinjiang', lat: 43.83, lon: 87.62, province: '新疆维吾尔自治区' }
    ],

    /* 想去的省份（愿望清单打点） / wishlist markers */
    dreamWishes: [
      { key: 'beijing', lat: 39.90, lon: 116.40, province: '北京市' },
      { key: 'yunnan', lat: 25.04, lon: 102.71, province: '云南省' },
      { key: 'tibet', lat: 29.65, lon: 91.14, province: '西藏自治区' },
      { key: 'heilongjiang', lat: 45.80, lon: 126.53, province: '黑龙江省' },
      { key: 'neimenggu', lat: 40.82, lon: 111.75, province: '内蒙古自治区' },
      { key: 'taiwan', lat: 25.03, lon: 121.56, province: '台湾省' }
    ],

    /* 博客卡片配图 / blog card images */
    blogPosts: [
      { key: 'designConf2022', img: './assets/images/blog-1.jpg', date: '2022-02-23' },
      { key: 'bestFonts', img: './assets/images/blog-2.jpg', date: '2022-02-23' },
      { key: 'digest80', img: './assets/images/blog-3.jpg', date: '2022-02-23' },
      { key: 'uiInteractions', img: './assets/images/blog-4.jpg', date: '2022-02-23' },
      { key: 'spacing', img: './assets/images/blog-5.jpg', date: '2022-02-23' },
      { key: 'digest79', img: './assets/images/blog-6.jpg', date: '2022-02-23' },
      { key: 'mota', img: './game/MoTa_V3/screenshots/start.png', date: '2026-12-11' }
    ]
  },

  /* ========================================================================
   * 简体中文 / Simplified Chinese
   * ====================================================================== */
  zh: {
    htmlLang: 'zh-CN',

    meta: {
      title: '徐锦涛 | 个人网站'
    },

    /* 界面通用文案 / shared UI strings */
    ui: {
      themeToggle: '切换白天/黑夜模式',
      langToggle: '切换到英文',
      langButton: 'EN',
      infoMore: '个人信息',
      close: '关闭',
      back: '返回',
      backPortfolio: '返回经历',
      backBlog: '返回生活',
      selectPlaceholder: '选择分类',
      mapTitle: '中国地图',
      zoomIn: '放大',
      zoomOut: '缩小',
      resetView: '重置视图',
      mapHint: '滚轮缩放 · 按住拖动平移 · 双击重置',
      mapError: '地图数据加载失败',
      visited: '已去过',
      notVisited: '未去过',
      wishTag: '想去',
      legendVisited: '去过的省份',
      legendNotVisited: '没去过的省份',
      legendWish: '想去的地方',
      detailWork: '主要工作：',
      detailOutcome: '成果与收获：',
      detailPoints: '内容要点：',
      detailSummary: '总结：',
      noDetail: '暂无更多详情。',
      projectFallback: '项目详情',
      blogFallback: '博客详情',
      certificateAlt: '证书',
      thumbnailAlt: '图片缩略图',
      wishlistTitle: '愿望清单',
      wishlistSub: '想去但还没去过',
      togglePlaces: '折叠/展开 想去的地方',
      toggleFood: '折叠/展开 想吃的美食',
      toggleEvents: '折叠/展开 想参加的活动',
      quoteAlt: '引用图标'
    },

    /* 侧栏个人信息 / sidebar profile */
    profile: {
      name: '徐锦涛',
      tag1: '编程开发人员 / 计算机工程背景',
      tag2: '摄影爱好者 / DIY台式机爱好者',
      avatarAlt: '徐锦涛',
      email: '邮箱',
      phone: '手机',
      birthday: '生日',
      birthdayValue: '1999年11月',
      location: '住址',
      address: '深圳, 广东, 中国',
      emails: [
        { text: 'Danielxujintao@outlook.com', href: 'mailto:danielxujintao@outlook.com' },
        { text: 'Jintao.XU@mail.utoronto.ca', href: 'mailto:jintao.xu@mail.utoronto.ca' }
      ],
      phoneNumber: { text: '+86 188 9985 6822', href: 'tel:+18899856822' }
    },

    /* 导航（顺序固定：主页 / 简历 / 经历 / 生活 / 我的理想）
       The 5 nav entries map to about / resume / portfolio / blog / dreams. */
    nav: [
      { page: 'about', label: '主页' },
      { page: 'resume', label: '简历' },
      { page: 'portfolio', label: '经历' },
      { page: 'blog', label: '生活' },
      { page: 'dreams', label: '我的理想' }
    ],

    /* 自我介绍 / about page */
    about: {
      title: '自我介绍',
      paragraphs: [
        'Hi，很高兴您能够访问我的网站。我来自浙江，本科毕业于多伦多大学，是世界 QS 排名 Top 20 的一所学校，也是加拿大排名第一的大学。我在大学期间主要学习的专业是 <a class="about-text-link" href="https://engineering.calendar.utoronto.ca/section/Electrical-and-Computer-Engineering">电子计算机工程</a>。在大学生活中我有机会参加了很多软件工程相关的项目，例如 SQL 数据库的管理、机械手臂的指令运作、网络聊天界面的实现，以及 AI 垃圾分类等项目。这些项目让我的大学生活过得非常充实，也让我对计算机领域有了更加深刻的印象。',
        '我的第一份工作选择了<a class="about-text-link" href="https://www.catl.com/">宁德时代（CATL）</a>，岗位是软件应用开发工程师，所属电池管理系统部门（BMS）。我选择这个岗位，是因为当今新能源行业的兴起让我对这个行业产生了兴趣。入职后，我被分配到继电器小组，主要进行继电器模块的模型变更，并完成相关的白盒测试、单元测试与 Polyspace 测试。',
        '2024 年 9 月底，我有幸加入 BMS 前端部门，实现了 BMS 内部转组。来到前端之后，岗位职责变更为系统工程师，主要负责奔驰 VANea 项目：与奔驰客户对接需求、了解客户诉求，并协助排查 BMS 相关问题，持续跟进与维护项目状态。2024 年 12 月初，我有幸前往德国奔驰总部，现场参与新车首次电池装车过程，并在现场直接进行问题分析与排查。'
      ],
      servicesTitle: '个人经历',
      services: [
        {
          icon: './assets/images/01_logo/8_battery.svg',
          alt: '电池管理系统图标',
          title: '电池管理系统 BMS',
          lines: [
            '· 熟悉电池管理系统，了解 AUTOSAR 架构',
            '· 具有使用 CANoe、CANape 进行问题排查与分析的能力'
          ]
        },
        {
          icon: './assets/images/01_logo/1_arm.svg',
          alt: '机械手臂建模与控制图标',
          title: '机械手臂的模拟与操控',
          lines: [
            '使用 KUKA 六轴机械手臂完成物品传递',
            '使用 MATLAB 脚本进行编程'
          ]
        },
        {
          icon: './assets/images/01_logo/2_code.svg',
          alt: '编程图标',
          title: '编程',
          lines: [
            '· 具备 C/C++、Python、Arduino、Processing 等开发经验',
            '· 熟悉 Verilog、HTML、CSS、JavaScript、Java 等语言',
            '· 能在 Ubuntu、Linux、Windows、FPGA 环境上完成代码编译与测试',
            '· 使用 Git 进行多人协作的版本管理'
          ]
        },
        {
          icon: './assets/images/01_logo/3_gis.svg',
          alt: 'GIS 地图图标',
          title: '真实地图软件',
          lines: [
            '· 使用 C++ 实现全球部分市区的地图显示',
            '· 实现街道搜索以及两点之间的最短路径'
          ]
        },
        {
          icon: './assets/images/01_logo/5_hardware.svg',
          alt: 'FPGA 图标',
          title: 'FPGA 硬件',
          lines: [
            '实现 FPGA 硬件交互，将开发板做成一台小型游戏机。'
          ]
        },
        {
          icon: './assets/images/01_logo/7_internet.svg',
          alt: '线上网络图标',
          title: '多人线上会议',
          lines: [
            '实现在同一个路由器下，让不同 IP 地址的设备进行线上文字聊天。'
          ]
        },
        {
          icon: './assets/images/01_logo/9_network.svg',
          alt: 'AI 模型图标',
          title: '垃圾分类 AI 模型',
          lines: [
            '制作一个线上软件，能够识别并分类常见生活垃圾，并反馈各垃圾种类的概率。'
          ]
        }
      ],
      clubsTitle: '大学社团经历',
      clubs: [
        {
          logo: './assets/images/01_logo/10_arduino.png',
          alt: 'UTRA',
          title: 'UTRA SUMO',
          body: 'UTRA 是多伦多大学机器人领域的代表社团。我们设计并制作机器人，参加 RoboGames、智能地面车辆竞赛（IGVC）等国际赛事。社团下设五个独立运作的小组，同时举办讲座与工作坊。我们的使命是激发大家对机器人的兴趣，并把参与项目所需的知识教给每一位感兴趣的同学。',
          image: './assets/images/03_experience/1_club/Campus-Experience-UTRA-SUMO.jpg',
          imageAlt: 'UTRA SUMO 社团合影'
        },
        {
          logo: './assets/images/01_logo/14_UTADA.png',
          alt: 'UTADA',
          title: 'UTADA',
          body: '多伦多大学应用开发协会（UTADA）。技术部是协会中人数最多的核心部门，也是社团名称中“开发”二字的起点。技术部的主要工作是面向不同平台开发软件或网页；在项目选择上，技术部开发的项目分为社区相关内容与由成员主导的项目小组。',
          image: './assets/images/03_experience/1_club/UTADA-1.png',
          imageAlt: 'UTADA 社团活动'
        },
        {
          logo: './assets/images/01_logo/13_logo_gdsc.png',
          alt: 'GDSC',
          title: 'GDSC',
          body: 'Google 开发者学生社团（GDSC）是面向对 Google 开发者技术感兴趣的学生、以大学为单位的社区组织。任何对开发者成长感兴趣的本科生或研究生都欢迎加入。加入 GDSC 后，学生可以在同伴互助的学习环境中增长知识，并为本地企业与社区构建解决方案。',
          image: './assets/images/03_experience/1_club/google_develop_student_club.png',
          imageAlt: 'GDSC 社团活动'
        }
      ],
      workTitle: '实习 & 工作经历',
      work: [
        {
          logo: './assets/images/01_logo/11_catl_logo.png',
          alt: 'CATL',
          title: 'CATL',
          body: '宁德时代是全球新能源创新技术的领军企业，致力于为全球新能源应用提供一流的解决方案与服务。'
        },
        {
          logo: './assets/images/01_logo/12_JILN.png',
          alt: '锦凌电子',
          title: '锦凌电子',
          body: '· 制作并优化公司官网并宣传网站项目（与外包技术团队协作设计与规划官网，并给出一些源代码可实施方案）<br>· 同工程研发团队协作完成自动化办公项目（使用 Python 实现批量加水印到工程图）<br>· 创立市场部门，负责公司各网络平台的数据维护与运营，规划公司的未来布局，实时掌控市场行情，并负责与外界对接的宣传资料的审核与管理'
        }
      ],
      certificatesTitle: '证书'
    },

    /* 简历 / resume page */
    resume: {
      title: '简历',
      sections: [
        {
          icon: 'book-outline',
          title: '教育经历',
          items: [
            {
              title: '多伦多大学（University of Toronto）',
              right: '计算机工程（AI Minor） | 本科',
              period: '2018 年 9 月 — 2023 年 6 月',
              body: '<b>学院：</b>应用科学与工程学院（Faculty of Applied Science &amp; Engineering）<br><b>部门：</b>电子与计算机工程系（Department of Electrical and Computer Engineering）<br><b>专业：</b>计算机工程（Computer Engineering）（辅修：人工智能工程）<br><b>学位：</b>多伦多大学应用科学学士学位 &amp; 人工智能工程辅修<br><br><b>主修课程：</b>编程语言、数据结构、算法分析、FPGA 单片机、通讯网络、操作系统、数据库、深度学习<br><br><b>描述：</b>世界 QS 排名 Top 20，加拿大排名第一。<br>在校期间我参与了许多软件工程相关项目，例如 SQL 数据库管理、机械手臂指令控制、网络聊天界面、AI 垃圾分类等。这些经历让我的大学生活非常充实，也让我对计算机领域有了更深的理解。<br><br>多伦多大学的电子与计算机工程（ECE）专业是一门卓越的工程学科，为学生提供广泛的学术与研究机会，覆盖电子工程与计算机工程的多个方向。',
            },
            {
              title: "",
              body: "",
              gallery: [
                './assets/images/04_certificates/certificate-10.jpg',
                './assets/images/04_certificates/certificate-80.png'
              ]
            }
          ]
        },
        {
          icon: 'newspaper-outline',
          title: '工作经历',
          items: [
            {
              title: '软件项目管理工程师 | 新能源行业-电池管理系统',
              org: '宁德时代新能源科技股份有限公司',
              period: '2024 年 1 月 — 至今',
              body: '<b>掌握技能：</b><br>· 熟悉 AUTOSAR，了解 BMS 相关算法<br>· 熟悉 BMS 相关需求，并能按客户要求进行客制化处理<br>· 会使用 CANoe、CANape 进行问题分析与答疑<br>· 能看懂基本硬件电路原理图。<br><br><b>岗位职责：</b><br>· 客户 UDS 需求分析、对接澄清；<br>· 客户端 UDS 测试问题分析、对接并主导问题解决；<br>· 客户 Bootloader / App / 上位机需求分析、对接澄清；<br>· 接收并确认输入软件开发内容，安排软件开发计划；<br>· 管理与维护 BMS 相关的客户需求，并按客户要求记录相应的软件。<br><b>担任项目：</b><br>负责长城混动项目群、欧洲项目群以及美系项目群的 BMS 软件集成编译与问题排查工作。',
              gallery: [
                './assets/images/03_experience/13_新能源动力电池/图片1.png',
                './assets/images/03_experience/13_新能源动力电池/图片2.png'
              ]
            },
            {
              title: 'BMS 系统工程师 | 新能源行业-电池管理系统',
              org: '宁德时代新能源科技股份有限公司',
              period: '2023 年 9 月 — 2024 年 1 月',
              body: '<b>岗位职责：</b><br>· BMS 项目系统方案设计；<br>· BMS 客户需求的沟通、分析与维护；<br>· BMS 项目管理工作，如制定详细的软、硬件以及测试计划，识别重大技术风险；<br>· 客户端问题排查；<br><br><b>担任项目：</b><br>担任奔驰 VANea 项目，对接与解析 BMS 相关的客户需求，反馈与跟进当前项目问题。'
            },
            {
              title: 'BMS 应用软件工程师 | 新能源行业-电池管理系统',
              org: '宁德时代新能源科技股份有限公司',
              period: '2023 年 8 月 — 2023 年 9 月',
              body: '<b>掌握技能：</b><br>· 具备 BMS 软件开发经验，熟练使用 MATLAB/Simulink；<br>· 编写 Python 教程，生成快速抓取数据的工具；<br>· 熟悉 BMS 继电器相关原理；<br>· 具备良好的团队合作精神与沟通能力，能承受一定工作压力。<br><br><b>岗位职责：</b><br>· 担任继电器模块的开发与维护，为不同客户项目群进行客制化需求处理；<br>· 继电器模块相关的问题排查；<br>· 负责继电器模块的单元测试以及 Polyspace 测试检查。'
            }
          ]
        },
        {
          icon: 'file-tray-stacked-outline',
          title: '实习经历',
          items: [
            {
              title: '网络市场专员 | 网络市场部',
              org: '深圳市锦凌电子有限公司',
              period: '2021 年 6 月 — 2022 年 8 月',
              body: '· 制作并优化公司官网并宣传网站项目（与外包技术团队协作设计与规划官网，并给出一些源代码可实施方案）<br>· 同工程研发团队协作完成自动化办公项目（使用 Python 实现批量加水印到工程图）<br>· 创立市场部门，负责公司各网络平台的数据维护与运营，规划公司的未来布局，实时掌控市场行情，并负责与外界对接的宣传资料的审核与管理',
            },
            {
              title: "",
              body: "",
              gallery: [
                './assets/images/03_experience/14_锦凌实习经历/图片1.png',
                './assets/images/03_experience/14_锦凌实习经历/图片2.png',
                './assets/images/03_experience/14_锦凌实习经历/图片3.png',
                './assets/images/03_experience/14_锦凌实习经历/图片4.png'
              ]
            }
          ]
        },
        {
          icon: 'construct-outline',
          title: '项目经历',
          items: [
            {
              title: 'KUKA 机械手臂实现物体自动搬运并躲避障碍（C/C++）',
              org: '小组成员 | 机器控制课程项目',
              period: '2023 年 1 月 — 2023 年 4 月',
              body: '<b>项目背景：</b>在现代生产线中，高效、精确的物体搬运对于提升生产效率和产品质量至关重要。考虑到生产环境中可能出现的障碍物，机械手臂需要具备自主导航和避障功能。本项目旨在利用 KUKA 机械手臂实现物体的自动搬运，并在搬运过程中智能躲避障碍物，确保搬运任务的安全性和高效性。<br><b>项目描述：</b>设计并实现 KUKA 机械手臂的自动搬运路径规划。<br><b>项目职责：</b>在 MATLAB 中编写控制程序，用于生成机器人的运动轨迹、关节角度等，并通过通信连接将控制程序发送到 KUKA 机器人上运行，实现对机器人的控制。<br><b>项目目标：</b>提前计算经过障碍物时是否会碰触到手臂自身，确保机械手臂搬运的准确性和稳定性，确认物体能够安全移动到终点。',
              gallery: [
                './assets/images/03_experience/12_KUKA/图片1.png',
                './assets/images/03_experience/12_KUKA/图片2.png',
                './assets/images/03_experience/12_KUKA/图片3.jpg'
              ]
            },
            {
              title: '垃圾分类深度学习模型设计',
              org: '小组组长 | 深度学习课程项目',
              period: '2021 年 1 月 — 2021 年 5 月',
              body: '<b>项目目标：</b>设计能够对常见生活垃圾进行识别和分类的软件。<br><b>项目职责：</b>负责数据增广、模型搭建与测试。<br><b>项目描述：</b>将已有数据（40 种垃圾）进行深度学习模型训练，使用 Data Augmentation 方法扩大数据，并划分训练集与测试集；按照 ResNet 模型的原理制作垃圾分类模型；不断更新超参数（模型层数、mini-batch size、激活函数、损失函数）来提升训练准确率。<br><b>项目成果：</b>完成线上软件，能够识别并分类常见生活垃圾，并给出各垃圾种类的概率。'
            },
            {
              title: 'SQL 数据库的管理',
              org: '小组组长 | 数据库课程项目',
              period: '2020 年 1 月 — 2020 年 4 月',
              body: '<b>项目经历：</b>使用 SQL 实现航班数据库中的合理行程筛选。<br><b>项目背景：</b>管理和分析航班数据至关重要。为了提供高效的航班查询与推荐系统，我参与了一个项目，目标是从庞大的航班数据库中筛选出合理的单个或多个航班行程。<br><b>项目目标：</b>从航班数据库中提取有效的航班信息；根据用户提供的出发地、目的地、日期等条件筛选合理航班；提供单个或多个航班的组合推荐；以清晰易懂的表格展示航班号、出发地、目的地、起飞时间、到达时间、价格等信息，帮助用户决策。<br><b>项目成果：</b>成功利用 SQL 实现航班数据库中合理行程的筛选和推荐，为用户提供高效便捷的查询与推荐服务。'
            },
            {
              title: 'GIS 地图软件项目',
              org: '小组组长 | C++ 课程项目',
              period: '2019 年 9 月 — 2020 年 5 月',
              body: '<b>项目职责：</b>负责团队搭建、项目布局与任务分配；负责数据结构与数据可视化设计、数据算法分析与设计、用户反馈时间优化设计。<br><b>项目目标：</b>使用 C++ 制作一个 GIS 地图软件，为用户提供搜索功能，例如道路位置搜索、最短路径搜索等。<br><b>项目描述：</b>将 OpenStreetMap 数据导入到类中，使用面向对象方法将数据逐级展示在用户主界面；使用 A* 算法双向搜索寻找最短路径，目标是在 1 秒内给出相对合理的最短路径。'
            },
            {
              title: 'FPGA 可视化交互项目',
              org: '小组组长 | 硬件课程项目',
              period: '2019 年 9 月 — 2019 年 12 月',
              body: '<b>项目职责：</b>负责飞机的控制与数据部分，并实时将数据展示到 LED 灯上。<br><b>项目目标：</b>使用 Verilog 编程语言在 DE1-SOC 板上写一个“飞机躲避”的小游戏项目。<br><b>项目描述：</b>利用 FPGA 板上的 key 控制飞机上下移动，用 switch 控制飞机飞行速度，LED0-1 显示当前速度，HEX0-3 显示飞机躲避障碍数与获取金币数。'
            }
          ]
        },
        {
          icon: 'aperture-outline',
          title: '在校经历',
          items: [
            {
              title: 'Arduino 机器人小车制作项目（C/C++）',
              org: '小组组长 | 机器人社团（UT Robotics Association）',
              period: '2019 年 9 月 — 2020 年 4 月',
              body: '<b>项目目标：</b>制作机器人小车，并在最后的碰撞淘汰赛中获胜。<br><b>项目内容：</b>集成电路制作（PCB Soldering）、3D 打印机器人外壳（CAD Drawing）、嵌入式系统编程（Arduino）。<br><b>项目职责：</b>集成电路模拟与焊接、红外线探测仪与电机输出功率的相互反馈问题、小车底板的 CAD 图纸设计。'
            },
            {
              title: '毕业项目 — Raspberry Pi 室内办公用品运输机器人',
              org: '小组组长 | 毕业项目',
              period: '2019 年 9 月 — 2020 年 4 月',
              body: '<b>项目内容：</b>开发了一款远程控制机器人，用于室内物流运输，具备高清视频传输、自主导航和物品投递功能。<br><b>项目描述：</b><br>· 负责机器人的软硬件架构设计，确保稳定通信和高效数据处理；<br>· 主导机器人硬件组件的选型与集成，确保系统性能达标；<br>· 实现机器人的自主运输算法，优化运输路径和效率。<br><b>项目成果：</b><br>· 机器人能够在复杂室内环境下稳定运行，有效载荷达到 1 公斤；<br>· 实现高清视频流的实时传输，为远程监控提供可靠支持；<br>· 提高室内物流的自动化水平，降低人力成本，提升运输效率。'
            }
          ]
        },
        {
          icon: 'person-outline',
          title: '自我评价',
          items: [
            {
              title: '宁德时代经历：',
              body: '在宁德时代期间，起初上级分配我从事后端的继电器小组工作，主要负责与管理继电器模块中的高压采样模块，并进行相关的白盒测试，测试内容包括单元测试与 Polyspace 测试。2024 年 9 月，我有幸被前端部门看中，实现了 BMS 内部转组。来到前端之后，岗位职责变更为系统工程师，主要负责奔驰 VANea 项目：与奔驰客户对接需求、了解客户诉求，并为客户排查 BMS 相关问题，持续跟进与维护项目状态。2024 年 12 月初，我有幸前往德国奔驰总部，现场参与新车首次电池装车过程，并在现场直接进行问题分析与排查。'
            },
            {
              title: '实习经历：',
              body: '在此次实习中，我的任务主要是为公司制作中英文网站，并在半年内将网站作为公司官网上架开放。制作过程中，我与外包团队共同协商完成整个公司网站的翻新计划，网站搭建主要分为三个步骤。第一，前期规划与布局：规划公司在网页上想展示的内容（公司产品信息、发展历程、展会及荣誉证书、公司新闻、招聘等），并设计首页与详情页的效果图，与设计师和技术人员一同协商可操作性。第二，协同网站技术团队使用 JavaScript、CSS 以及 HTML5 编写网站框架，并按照设计图进行文案布局与颜色调控。第三，测试阶段：确认页面是否完整、浏览是否出现 404、页面后台是否与前台网站匹配、公司资料是否上传无误；后期还负责服务器搭建、购买与配置服务器、购买域名，并将网站源代码上传至服务器。<br>在锦凌的一年中，作为市场部的创始人，我不断维护公司的网络形象并持续扩大部门人员，持续扩大公司网络规模，拓展海外平台的宣传（阿里国际站、Facebook）、小程序、公众号、珍岛以及慧聪网云商铺的建设，并利用 Python 脚本实现批量图片水印处理以及图片上传与裁剪。'
            },
            {
              title: '大学经历：',
              body: '熟练使用各种编程软件与操作系统，适应不同的编程环境。我从 C、C++ 语言开始入门编程，之后结合课程不断学习与拓展不同的编程环境，包括 Python、Processing、Java、Verilog、Git、SQL、HTML、CSS、JavaScript、Markdown、WXML、XML；每种语言都完成了一段有意义的项目。除此之外，我不断更新与完善编程思路与技巧，跟随科技时代的发展，涉及最短路径算法、搜索算法、动态规划、多线程同步/异步操作、数据训练等。我拥有独立思考的逻辑能力，能将复杂问题分块化处理；勤奋好学、善于总结、责任心强、乐于助人。总体而言，我个人比较偏向从事软件方面的工作，愿意在这方面钻研与学习：代码编程、超频与测试、数据算法、模型训练等。在大学四年中，我出色完成了学校各类课程项目，包括 GIS 地图可视化软件设计、TCP/IP 文件传输、Client &amp; Server 多人终端文字传输、碰撞检测等；社团项目（医疗 App 项目、Arduino 机器人小车制作项目）；并自我拓展了许多有意思的项目（Super Mario、Flappy Bird、飞机躲避、植物大战僵尸、魔塔等）。'
            },
            {
              title: '个人描述：',
              body: '我是一名毕业于多伦多大学的本科生，拥有扎实的学术背景和广泛的知识领域。在学习期间，我培养了出色的分析能力和批判性思维，能够独立思考并解决问题。除了学术成就，我还对摄影和 DIY 机箱有着浓厚的兴趣。<br>摄影对我来说，是一种记录生活、感悟世界的方式。它让我更加珍惜每一个瞬间，也让我更加热爱这个充满美好的世界。每当我回顾那些曾经拍摄过的照片，我都会感到无比的幸福和满足，因为那些照片不仅记录了一段段精彩的瞬间，更记录了我对生活的热爱和感悟。此外，我还对 DIY 机箱充满热情，我喜欢亲手打造属于自己的电脑硬件平台，从选择零部件到组装调试，每一个步骤都让我感到兴奋和满足。这种动手实践的过程不仅让我更深入地了解计算机硬件的原理和性能，还培养了我的动手能力和创新思维。我相信，在未来的工作和生活中，我能够充分发挥自己的优势，不断学习和进步，为公司做出实质性的贡献。'
            }
          ]
        }
      ]
    },

    /* 作品集 / portfolio */
    portfolio: {
      title: '经历',
      categories: {
        'all': '全部',
        'club': '社团',
        'software design': '软件设计',
        'graduate design': '毕业设计',
        'web design': '网页设计',
        'hardware design': '硬件设计',
        'work experience': '工作经历',
        'award': '获奖',
        'resume': '简历',
        'graduate': '毕业'
      },
      titles: {
        utra: 'UTRA 社团',
        gdsc: 'GDSC',
        utada: 'UTADA',
        sumo: 'SUMO 机器人',
        ece496: 'ECE496 毕业设计',
        web: '网页设计',
        nn: '神经网络',
        diy: 'DIY 台式机',
        gis: 'GIS 地图软件',
        machining: '机械加工',
        fpga: 'FPGA 实验',
        pvz: '植物大战僵尸',
        sql: 'SQL 数据库',
        kuka: 'KUKA 机械臂',
        catl: '新能源电池实习',
        jinling: '锦凌实习',
        award: '客户选择奖',
        graduate: '毕业纪念',
        resume: '个人简历'
      },
      captions: {
        utraPhoto: 'UTRA 社团 SUMO 机器人竞赛校园经历合影',
        gdscActivity: 'Google 开发者学生社团活动',
        utada1: 'UTADA 社团活动（一）',
        utada2: 'UTADA 社团活动（二）',
        sumoBuild: 'SUMO Arduino 机器人小车设计与制作',
        sumoDraft: 'SUMO 机器人小车 Arduino 设计草图',
        ece496Poster: 'ECE496 毕业设计项目海报',
        ece496Build: '树莓派机器人毕业设计作品',
        ece496Draft: '毕业设计中的 Arduino 设计草图',
        ece496Ui: '树莓派机器人毕业设计——上位机界面 / 调试截图',
        webShot: '网页设计作品——页面效果截图',
        nnShot: '神经网络课程项目——训练与结果可视化',
        diy: 'DIY 台式机组装作品',
        gis: 'GIS 地图可视化软件——界面与地图渲染',
        machiningOverview: '机械加工课程作品总览',
        machining: '机械加工课程作品',
        fpga: 'FPGA 实验作品——电路设计与仿真',
        pvz: '植物大战僵尸小游戏复刻作品',
        sqlSchema: 'SQL 数据库课程——航班管理系统表结构大纲',
        sqlData: 'SQL 数据库课程——航班数据管理',
        kuka: 'KUKA 工业机器人操作与编程',
        catl: '新能源动力电池实习——工作记录',
        jinling: '锦凌实习经历——工作记录',
        award: 'Client\'s Choice Award 客户选择奖证书',
        gradPhoto: '毕业纪念照片',
        gradComposite: '多伦多大学计算机工程系 2022–2023 年级合影',
        resume1: '个人简历（第 1 页）',
        resume2: '个人简历（第 2 页）',
        resume3: '个人简历（第 3 页）',
        resume4: '个人简历（第 4 页）',
        resume5: '个人简历（第 5 页）'
      },
      projects: {
        '1_club': {
          title: 'UTRA / UTADA 社团经历',
          category: 'club',
          intro: '在多伦多大学机器人社团（UTRA）与 UTADA 社团中的参与经历，涵盖团队协作、机器人竞赛与校园活动组织。',
          points: [
            '参与 SUMO 机器人竞赛，负责机械结构与控制程序的协同开发。',
            '组织并参与 Google 开发者学生社团活动，推广编程与开源文化。',
            '在社团活动中承担团队分工、进度协调与现场支持工作。'
          ],
          outcome: '积累了团队协作、项目推进与动手实践的经验，为后续的软硬件项目打下基础。'
        },
        '2_SUMO_Arduino_Design': {
          title: 'SUMO Arduino 机器人小车设计与制作',
          category: 'club',
          intro: '基于 Arduino 平台的相扑（SUMO）机器人小车项目，从方案设计、电路搭建到程序调试的完整实践。',
          points: [
            '完成小车机械结构设计与组装，选用直流电机与传感器方案。',
            '使用 Arduino 编写循迹、避障与对抗控制程序。',
            '通过多轮对拉测试优化电机驱动与反应速度。'
          ],
          outcome: '掌握了嵌入式入门开发、传感器数据采集与机电联调的完整流程。'
        },
        '3_Raspberry_PI_Robot_Design': {
          title: '树莓派机器人毕业设计（ECE496）',
          category: 'graduate design',
          intro: '以树莓派为核心控制器的机器人系统毕业设计，包含上位机界面、传感器融合与运动控制。',
          points: [
            '设计并实现上位机界面，用于状态监控与指令下发。',
            '基于树莓派进行多传感器数据采集与处理。',
            '完成系统联调与现场演示，形成完整设计报告与海报。'
          ],
          outcome: '完成从需求分析、系统设计到实物验证的完整工程闭环，作为毕业设计成果展示。'
        },
        '4_Web_Design': {
          title: '网页设计作品',
          category: 'web design',
          intro: '使用 HTML / CSS / JavaScript 完成的网页设计项目，关注页面布局、视觉风格与交互体验。',
          points: [
            '完成响应式页面布局，兼顾桌面端与移动端显示效果。',
            '设计统一的配色与排版风格，提升页面可读性。',
            '实现基础的交互逻辑与动效。'
          ],
          outcome: '熟悉了前端三件套的协同开发流程与页面还原能力。'
        },
        '5_neural_network': {
          title: '神经网络课程项目',
          category: 'software design',
          intro: '机器学习课程中的神经网络实践项目，涵盖数据处理、模型训练与结果可视化。',
          points: [
            '完成数据清洗、特征处理与训练集划分。',
            '搭建并训练神经网络模型，调整超参数。',
            '对训练过程与预测结果进行可视化分析。'
          ],
          outcome: '理解神经网络的基本原理与训练流程，掌握常见的数据分析工具。'
        },
        '6_DIY_Computer': {
          title: 'DIY 台式机组装',
          category: 'hardware design',
          intro: '个人 DIY 台式机的选型、组装、超频与稳定性测试全过程。',
          points: [
            '根据预算与用途完成 CPU / 主板 / 显卡等硬件选型。',
            '完成整机组装、走线与 BIOS 调试。',
            '进行超频与压力测试，验证系统稳定性。'
          ],
          outcome: '深入理解计算机硬件架构与性能调优，积累了硬件排障经验。'
        },
        '7_GIS_Map_Software': {
          title: 'GIS 地图可视化软件',
          category: 'software design',
          intro: '地理信息系统（GIS）课程项目，实现地图数据的加载、渲染与交互式可视化。',
          points: [
            '实现地图图层加载与渲染逻辑。',
            '支持缩放、平移与要素查询等交互操作。',
            '优化大数据量下的渲染性能。'
          ],
          outcome: '掌握了地理数据的处理与可视化方法，锻炼了面向对象的软件设计能力。'
        },
        '8_machine_shop': {
          title: '机械加工课程作品',
          category: 'hardware design',
          intro: '机械加工实践课程中的加工制作作品，涵盖车、铣、钻等基础工艺。',
          points: [
            '根据图纸完成零件的加工与尺寸控制。',
            '使用车床、铣床等设备进行实际操作。',
            '完成装配与精度检验。'
          ],
          outcome: '建立了工程制造的基本认知，提升了动手实践与精度意识。'
        },
        '9_FPGA': {
          title: 'FPGA 实验作品',
          category: 'hardware design',
          intro: '基于 FPGA 的数字电路实验，使用 Verilog 完成电路设计与仿真验证。',
          points: [
            '使用 Verilog HDL 编写数字逻辑电路。',
            '完成功能仿真与时序验证。',
            '在开发板上进行下载与实测。'
          ],
          outcome: '掌握了数字逻辑设计与硬件描述语言，理解软硬件协同。'
        },
        '10_Software_植物大战僵尸': {
          title: '植物大战僵尸小游戏复刻',
          category: 'software design',
          intro: '个人复刻的《植物大战僵尸》小游戏，实现核心玩法与关卡逻辑。',
          points: [
            '实现植物、僵尸、子弹等游戏对象的逻辑。',
            '设计资源收集与关卡推进机制。',
            '处理碰撞检测与游戏状态管理。'
          ],
          outcome: '锻炼了游戏逻辑设计、面向对象编程与资源管理能力。'
        },
        '11_SQL数据库的管理': {
          title: 'SQL 航班管理系统',
          category: 'software design',
          intro: '数据库课程项目，设计并实现航班信息管理系统的表结构与查询逻辑。',
          points: [
            '设计航班、乘客、订单等数据表及其关系。',
            '编写 SQL 完成增删改查与多表联查。',
            '优化查询语句提升数据检索效率。'
          ],
          outcome: '掌握了关系型数据库设计范式与 SQL 实际应用。'
        },
        '12_KUKA': {
          title: 'KUKA 工业机器人操作与编程',
          category: 'hardware design',
          intro: '工业机器人课程实践，学习 KUKA 机器人的示教操作与程序编写。',
          points: [
            '完成机器人示教与坐标标定。',
            '编写运动轨迹与作业程序。',
            '进行安全操作与现场调试。'
          ],
          outcome: '了解工业机器人的工作原理与编程方法，积累自动化实践经验。'
        },
        '13_新能源动力电池': {
          title: '新能源动力电池实习',
          category: 'work experience',
          intro: '新能源动力电池相关岗位实习，参与生产流程与测试环节的工作记录。',
          points: [
            '了解动力电池的生产工艺与测试流程。',
            '协助完成数据记录与现场支持。',
            '参与团队协作与流程优化讨论。'
          ],
          outcome: '积累了新能源行业的现场经验与工程规范认知。'
        },
        '14_锦凌实习经历': {
          title: '锦凌实习经历',
          category: 'work experience',
          intro: '在锦凌的实习经历，参与实际项目的工作记录与学习总结。',
          points: [
            '参与实际业务项目，熟悉企业工作流程。',
            '完成分配的技术任务并汇报进展。',
            '在实践中巩固专业知识与团队协作能力。'
          ],
          outcome: '完成了从校园到职场的初步过渡，提升了职业素养。'
        },
        '15_Client\'s_Chose_Award': {
          title: 'Client\'s Choice Award 客户选择奖',
          category: 'award',
          intro: '获得 Client\'s Choice Award（客户选择奖），是对项目成果与表现的认可。',
          points: [
            '在项目中获得客户与团队的认可。',
            '体现了交付质量与协作表现。',
            '作为个人能力与成果的证明。'
          ],
          outcome: '该奖项是对过往项目表现的重要肯定。'
        },
        '06_graduate': {
          title: '毕业纪念',
          category: 'graduate',
          intro: '多伦多大学计算机工程系的毕业纪念照片，记录求学阶段的重要时刻。',
          points: [
            '多伦多大学计算机工程系 2022–2023 年级合影。',
            '记录大学生活的收官阶段。',
            '作为个人成长历程的纪念。'
          ],
          outcome: '标志着本科阶段学习生涯的圆满结束。'
        },
        '05_简历': {
          title: '个人简历',
          category: 'resume',
          intro: '个人简历（2024 年版），汇总教育背景、项目经历与技能特长。',
          points: [
            '涵盖教育背景、项目经历与技能列表。',
            '突出软硬件结合的综合能力。',
            '可根据岗位需求持续更新。'
          ],
          outcome: '用于求职与自我展示的完整资料。'
        }
      }
    },

    /* 博客 / blog page */
    blog: {
      title: '生活',
      posts: {
        designConf2022: {
          category: '设计',
          dateText: '2022 年 2 月 23 日',
          title: '2022 年的设计会议',
          excerpt: '回顾 2022 年值得关注的设计会议与行业趋势。',
          intro: '回顾 2022 年值得关注的设计会议与行业趋势，分享参会见闻与学习收获。',
          points: [
            '整理年度设计会议的主题方向与热门议题。',
            '记录参会过程中的心得与灵感。',
            '总结对个人设计实践有启发的要点。'
          ],
          outcome: '通过持续关注行业会议，保持对设计趋势的敏感度。'
        },
        bestFonts: {
          category: '设计',
          dateText: '2022 年 2 月 23 日',
          title: '设计师值得收藏的字体',
          excerpt: '介绍几款适合设计师日常使用的字体，兼顾可读性与美感。',
          intro: '介绍几款适合设计师日常使用的字体，兼顾可读性与美感。',
          points: [
            '对比不同字体在标题与正文中的表现。',
            '分享字体搭配与排版的基本原则。',
            '推荐免费与商用字体的获取渠道。'
          ],
          outcome: '帮助在设计实践中快速选择合适的字体方案。'
        },
        digest80: {
          category: '设计',
          dateText: '2022 年 2 月 23 日',
          title: '设计摘要 #80',
          excerpt: '本期设计摘要，汇总近期值得一看的设计作品与资讯。',
          intro: '本期设计摘要，汇总近期值得一看的设计作品与资讯。',
          points: [
            '精选优秀界面与视觉设计案例。',
            '整理可借鉴的设计手法与细节。',
            '附上相关资源链接便于深入研究。'
          ],
          outcome: '以摘要形式快速获取设计灵感。'
        },
        uiInteractions: {
          category: '设计',
          dateText: '2022 年 2 月 23 日',
          title: '本周 UI 交互精选',
          excerpt: '本周精选的 UI 交互动效案例，分析其实现思路与体验价值。',
          intro: '本周精选的 UI 交互动效案例，分析其实现思路与体验价值。',
          points: [
            '收集一周内优秀的交互与动效案例。',
            '分析动效对用户体验的提升点。',
            '记录可复用的实现技巧。'
          ],
          outcome: '积累交互设计素材，提升页面动效设计能力。'
        },
        spacing: {
          category: '设计',
          dateText: '2022 年 2 月 23 日',
          title: '被忽视的留白艺术',
          excerpt: '探讨留白（spacing）在界面设计中的重要性，以及如何用好它。',
          intro: '探讨留白（spacing）在界面设计中的重要性，以及如何用好它。',
          points: [
            '说明留白对信息层级与可读性的作用。',
            '给出一套实用的间距规范思路。',
            '对比不同留白方案的视觉效果。'
          ],
          outcome: '重新认识留白的价值，让界面更呼吸、更有秩序。'
        },
        digest79: {
          category: '设计',
          dateText: '2022 年 2 月 23 日',
          title: '设计摘要 #79',
          excerpt: '上一期设计摘要，回顾阶段性整理的设计资源与案例。',
          intro: '上一期设计摘要，回顾阶段性整理的设计资源与案例。',
          points: [
            '汇总前一期精选的设计内容。',
            '标注值得反复学习的关键点。',
            '作为持续更新系列的一部分。'
          ],
          outcome: '形成持续积累的设计知识库。'
        },
        mota: {
          category: '小游戏',
          dateText: '2026 年 12 月 11 日',
          title: '魔塔小游戏',
          excerpt: '像素风五十层魔塔：自动战斗、钥匙与铁门、装备成长与塔顶决战。点击查看玩法介绍，或直接开始游戏。',
          intro: '《魔塔 · 五十层》是一个使用原始 MoTa50Floor_v2.0.0 素材制作的网页版魔塔游戏。主角从第一层中下方出发，向上攀登五十层，收集钥匙、武器、盾牌与宝物，在塔顶击败魔王齐诺并救出公主。',
          points: [
            '自动战斗：走进怪物格即开战，伤害为「回合数 ×（怪物攻击 − 你的防御）」；攻击不超过怪物防御时无法造成伤害，预计会阵亡的战斗会被拦下。',
            '钥匙与门：黄门/蓝门/红门消耗对应钥匙；铁门需要 2 把黄钥匙或 1 把万能钥匙；机关门可用蓝钥匙启动，也可以强行推开并损失约 12% 最大生命。',
            '装备与成长：铁剑在 5 楼、铁盾在 9 楼，之后还有银剑、骑士剑、圣剑、神圣剑与各级盾牌；击败怪物获得经验与金币，升级提升生命上限、攻击与防御。',
            '楼层净化：第一次清空某层全部怪物时，会获得钥匙、金币、属性与治疗奖励；老人免费治疗并赠送一次祝福，商人出售属性、钥匙与万能钥匙。',
            '巨兽与终战：15 楼的大乌贼与 35 楼的魔龙是 3×3 的大型敌人；50 楼击败魔王后，走到公主身边即可通关（26 楼的公主只是幻象）。',
            '操作与难度：方向键 / WASD 移动，空格 / Enter 交互，H 怪物手册，Shift+S 存档，L 读档，Z 撤销，M 音效，Esc 菜单；开始界面可选择休闲、标准、挑战三档难度。'
          ],
          outcome: '游戏数据已内嵌，图片按相对路径加载，桌面和手机浏览器都能直接游玩；点击下方按钮即可开始。',
          link: { href: './game/MoTa_V3/mota.html', label: '开始游戏' }
        }
      }
    },

    /* 我的理想 / my dreams */
    dreams: {
      title: '我的理想',
      places: {
        title: '想去的地方',
        sub: '已去过的省份会高亮显示，点击金色标记可查看旅行小记；',
        shenzhen: { name: '深圳', tag: '常驻', desc: '工作与生活的城市，从华强北的电子江湖到深圳湾的日落，是一座永远在生长的年轻城市。' },
        zhuhai: { name: '珠海', tag: '旅行', desc: '浪漫的海滨城市，情侣路与日月贝歌剧院，隔着海就能望见澳门。' },
        dongguan: { name: '东莞', tag: '出差', desc: '因项目与库房多次往返，见识了制造业名城的另一面。' },
        chongqing: { name: '重庆', tag: '旅行', desc: '8D 魔幻山城，洪崖洞的夜景、长江索道与麻辣火锅让人上头。' },
        chengdu: { name: '成都', tag: '旅行', desc: '慢生活的代表，熊猫基地、宽窄巷子和盖碗茶，巴适得很。' },
        hongkong: { name: '香港', tag: '旅行', desc: '维港夜景与叮叮车，山顶俯瞰的灯火是这座城市的名片。' },
        macau: { name: '澳门', tag: '旅行', desc: '中西合璧的小城，大三巴牌坊与葡式蛋挞是必打卡。' },
        ningde: { name: '宁德', tag: '出差', desc: '福建东北的滨海小城，三都澳与太姥山，项目之余看看山海。' },
        ningbo: { name: '宁波', tag: '旅行', desc: '书藏古今、港通天下，天一阁与老外滩的江风值得一逛。' },
        shanghai: { name: '上海', tag: '旅行', desc: '外滩万国建筑与陆家嘴天际线隔江相望，最爱的还是弄堂里的烟火气。' },
        xian: { name: '西安', tag: '旅行', desc: '十三朝古都，兵马俑、城墙与回民街的肉夹馍，处处是历史。' },
        qinghai: { name: '青海', tag: '旅行', desc: '青海湖的湛蓝与茶卡盐湖的天空之镜，是大西北的纯净。' },
        xinjiang: { name: '新疆', tag: '旅行', desc: '天山南北的辽阔，喀纳斯的秋色与大盘鸡、烤包子，值得远行。' }
      },
      wishes: {
        title: '愿望清单',
        sub: '想去但还没去过',
        beijing: { name: '北京', note: '故宫与长城' },
        yunnan: { name: '云南', note: '大理洱海与香格里拉' },
        tibet: { name: '西藏', note: '布达拉宫与纳木错' },
        heilongjiang: { name: '黑龙江', note: '哈尔滨冰雪大世界' },
        neimenggu: { name: '内蒙古', note: '呼伦贝尔大草原' },
        taiwan: { name: '台湾', note: '环岛骑行与夜市' }
      },
      foods: {
        title: '想吃的美食',
        sub: '那些让我心心念念的味道。',
        items: [
          { name: '日本 · 正宗寿司', emoji: '🍣', desc: '在筑地市场吃一次当天现握的寿司。', level: '★★★★★' },
          { name: '意大利 · 那不勒斯披萨', emoji: '🍕', desc: '在发源地尝一口玛格丽特披萨。', level: '★★★★★' },
          { name: '泰国 · 冬阴功汤', emoji: '🍤', desc: '酸辣鲜香，配一碗茉莉香米饭。', level: '★★★★☆' },
          { name: '法国 · 可颂与马卡龙', emoji: '🥐', desc: '巴黎街角咖啡馆的黄油香气。', level: '★★★★☆' },
          { name: '韩国 · 韩式烤肉', emoji: '🍖', desc: '生菜包肉配大酱汤，热闹又满足。', level: '★★★★☆' },
          { name: '西班牙 · 海鲜饭', emoji: '🥘', desc: '瓦伦西亚的藏红花海鲜饭，锅底焦香。', level: '★★★★☆' }
        ]
      },
      events: {
        title: '想参加的活动',
        sub: '人生清单上一定要体验一次的现场。',
        items: [
          { name: '奥运会开幕式', emoji: '🏅', desc: '亲临现场感受五环升起的那一刻。', when: '待定' },
          { name: '世界杯决赛', emoji: '⚽', desc: '在球场里为进球一起沸腾。', when: '待定' },
          { name: '极光观测', emoji: '🌌', desc: '在冰岛 / 挪威的冬夜守候绿色光带。', when: '冬季' },
          { name: '一级方程式大奖赛', emoji: '🏎️', desc: '感受引擎轰鸣与进站换胎的速度美学。', when: '赛季' },
          { name: '大型音乐节', emoji: '🎸', desc: '在草坪上跟着万人合唱。', when: '夏季' },
          { name: '马拉松完赛', emoji: '🏃', desc: '跑完一场全程马拉松，拿到奖牌。', when: '备赛中' }
        ]
      }
    },

    /* 省份名称（地图提示用） / province names for map labels */
    provinces: {
      '北京市': '北京',
      '天津市': '天津',
      '河北省': '河北',
      '山西省': '山西',
      '内蒙古自治区': '内蒙古',
      '辽宁省': '辽宁',
      '吉林省': '吉林',
      '黑龙江省': '黑龙江',
      '上海市': '上海',
      '江苏省': '江苏',
      '浙江省': '浙江',
      '安徽省': '安徽',
      '福建省': '福建',
      '江西省': '江西',
      '山东省': '山东',
      '河南省': '河南',
      '湖北省': '湖北',
      '湖南省': '湖南',
      '广东省': '广东',
      '广西壮族自治区': '广西',
      '海南省': '海南',
      '重庆市': '重庆',
      '四川省': '四川',
      '贵州省': '贵州',
      '云南省': '云南',
      '西藏自治区': '西藏',
      '陕西省': '陕西',
      '甘肃省': '甘肃',
      '青海省': '青海',
      '宁夏回族自治区': '宁夏',
      '新疆维吾尔自治区': '新疆',
      '台湾省': '台湾',
      '香港特别行政区': '香港',
      '澳门特别行政区': '澳门'
    }
  },

  /* ========================================================================
   * English
   * ====================================================================== */
  en: {
    htmlLang: 'en',

    meta: {
      title: 'Jintao Xu | Personal Website'
    },

    ui: {
      themeToggle: 'Toggle light/dark mode',
      langToggle: 'Switch to Chinese',
      langButton: '中文',
      infoMore: 'Personal info',
      close: 'Close',
      back: 'Back',
      backPortfolio: 'Back to Experience',
      backBlog: 'Back to Life',
      selectPlaceholder: 'Select category',
      mapTitle: 'Map of China',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetView: 'Reset view',
      mapHint: 'Scroll to zoom · drag to pan · double-click to reset',
      mapError: 'Failed to load the map data',
      visited: 'visited',
      notVisited: 'not visited',
      wishTag: 'Wishlist',
      legendVisited: 'Visited provinces',
      legendNotVisited: 'Unvisited provinces',
      legendWish: 'Places I want to go',
      detailWork: 'Key responsibilities:',
      detailOutcome: 'Outcomes & takeaways:',
      detailPoints: 'Highlights:',
      detailSummary: 'Summary:',
      noDetail: 'No further details yet.',
      projectFallback: 'Project details',
      blogFallback: 'Blog post',
      certificateAlt: 'Certificate',
      thumbnailAlt: 'Image thumbnail',
      wishlistTitle: 'Wishlist',
      wishlistSub: 'Places I want to visit',
      togglePlaces: 'Collapse/expand places I want to go',
      toggleFood: 'Collapse/expand food I want to try',
      toggleEvents: 'Collapse/expand events I want to attend',
      quoteAlt: 'Quote icon'
    },

    profile: {
      name: 'Jintao Xu',
      tag1: 'Software Developer / Computer Engineering',
      tag2: 'Photography & Custom PC Enthusiast',
      avatarAlt: 'Jintao Xu',
      email: 'Email',
      phone: 'Phone',
      birthday: 'Birthday',
      birthdayValue: 'Nov 1999',
      location: 'Location',
      address: 'Shenzhen, Guangdong, China',
      emails: [
        { text: 'Danielxujintao@outlook.com', href: 'mailto:danielxujintao@outlook.com' },
        { text: 'Jintao.XU@mail.utoronto.ca', href: 'mailto:jintao.xu@mail.utoronto.ca' }
      ],
      phoneNumber: { text: '+86 188 9985 6822', href: 'tel:+18899856822' }
    },

    nav: [
      { page: 'about', label: 'About' },
      { page: 'resume', label: 'Resume' },
      { page: 'portfolio', label: 'Experience' },
      { page: 'blog', label: 'Life' },
      { page: 'dreams', label: 'My Dreams' }
    ],

    about: {
      title: 'About me',
      paragraphs: [
        'Hi, and thanks for visiting my website. I come from Zhejiang and graduated from the University of Toronto — a QS Top-20 university and the top-ranked university in Canada. My major was <a class="about-text-link" href="https://engineering.calendar.utoronto.ca/section/Electrical-and-Computer-Engineering">Electrical and Computer Engineering</a>. During my studies I took part in many software-engineering projects, including SQL database management, robot-arm motion control, a web chat interface and an AI garbage-classification project. These projects made my university years rewarding and gave me a much deeper understanding of computing.',
        'My first job was at <a class="about-text-link" href="https://www.catl.com/">CATL (Contemporary Amperex Technology)</a> as a software application developer in the Battery Management System (BMS) department. I chose this role because the rise of the new-energy industry had sparked my interest. After joining, I was assigned to the relay team, where I mainly carried out relay-module model changes together with the related white-box testing, unit testing and Polyspace checks.',
        'At the end of September 2024 I was fortunate to join the BMS front-end department through an internal transfer. My role changed to systems engineer, focusing on the Mercedes-Benz VANea project: aligning requirements with the customer, understanding their needs, troubleshooting BMS-related issues and continuously tracking and maintaining the project status. In early December 2024 I had the chance to visit Mercedes-Benz headquarters in Germany for the first battery pack installation of a new vehicle, where I analysed and troubleshot issues on site.'
      ],
      servicesTitle: 'Experience',
      services: [
        {
          icon: './assets/images/01_logo/8_battery.svg',
          alt: 'Battery management system icon',
          title: 'Battery Management System (BMS)',
          lines: [
            '· Familiar with BMS and the AUTOSAR architecture',
            '· Able to troubleshoot and analyse issues with CANoe and CANape'
          ]
        },
        {
          icon: './assets/images/01_logo/1_arm.svg',
          alt: 'Robot arm modelling and control icon',
          title: 'Robot arm modelling & control',
          lines: [
            'Object transfer with a six-axis KUKA robot arm',
            'Programming with MATLAB scripts'
          ]
        },
        {
          icon: './assets/images/01_logo/2_code.svg',
          alt: 'Programming icon',
          title: 'Programming',
          lines: [
            '· Development experience with C/C++, Python, Arduino and Processing',
            '· Familiar with Verilog, HTML, CSS, JavaScript and Java',
            '· Able to compile and test code on Ubuntu, Linux, Windows and FPGA platforms',
            '· Use Git for collaborative version management'
          ]
        },
        {
          icon: './assets/images/01_logo/3_gis.svg',
          alt: 'GIS map icon',
          title: 'Real-world map software',
          lines: [
            '· Map rendering of selected cities worldwide in C++',
            '· Street search and shortest-path routing between two points'
          ]
        },
        {
          icon: './assets/images/01_logo/5_hardware.svg',
          alt: 'FPGA icon',
          title: 'FPGA hardware',
          lines: [
            'Implemented FPGA hardware interaction and turned a development board into a small game console.'
          ]
        },
        {
          icon: './assets/images/01_logo/7_internet.svg',
          alt: 'Online network icon',
          title: 'Online group chat',
          lines: [
            'Let devices with different IP addresses chat over text on the same router.'
          ]
        },
        {
          icon: './assets/images/01_logo/9_network.svg',
          alt: 'AI model icon',
          title: 'AI garbage classification',
          lines: [
            'Built an online tool that recognises and classifies everyday garbage and reports the probability of each category.'
          ]
        }
      ],
      clubsTitle: 'University clubs',
      clubs: [
        {
          logo: './assets/images/01_logo/10_arduino.png',
          alt: 'UTRA',
          title: 'UTRA SUMO',
          body: "UTRA is the face of robotics at the University of Toronto (U of T). We design and build robots to compete in international competitions like RoboGames and the Intelligent Ground Vehicle Competition, among others. We have five different subteams that work independently and also host talks and workshops. Our mission is to foster interest in robotics and teach anybody who is interested all that they need to know to be able to contribute.",
          image: './assets/images/03_experience/1_club/Campus-Experience-UTRA-SUMO.jpg',
          imageAlt: 'UTRA SUMO club group photo'
        },
        {
          logo: './assets/images/01_logo/14_UTADA.png',
          alt: 'UTADA',
          title: 'UTADA',
          body: 'University of Toronto Application Development Association (UTADA). As the core department with the largest number of people in UTADA, the Technology Department is the origin of Development in the name of the club. The department has only one main job, which is to develop software or web pages for different platforms. In terms of project selection, the projects developed by the technical department are also divided into community-related content and project teams led by members.',
          image: './assets/images/03_experience/1_club/UTADA-1.png',
          imageAlt: 'UTADA club activity'
        },
        {
          logo: './assets/images/01_logo/13_logo_gdsc.png',
          alt: 'GDSC',
          title: 'GDSC',
          body: 'Google Developer Student Clubs are university-based community groups for students interested in Google developer technologies. Students from all undergraduate or graduate programs with an interest in growing as a developer are welcome. By joining a GDSC, students grow their knowledge in a peer-to-peer learning environment and build solutions for local businesses and their community.',
          image: './assets/images/03_experience/1_club/google_develop_student_club.png',
          imageAlt: 'GDSC club activity'
        }
      ],
      workTitle: 'Internships & work',
      work: [
        {
          logo: './assets/images/01_logo/11_catl_logo.png',
          alt: 'CATL',
          title: 'CATL',
          body: 'CATL is a global leader of new energy innovative technologies, committed to providing premier solutions and services for new energy applications worldwide.'
        },
        {
          logo: './assets/images/01_logo/12_JILN.png',
          alt: 'Jinling Electronics',
          title: 'Jinling Electronics',
          body: "· Built and optimised the company website and promoted the site project (worked with an outsourced technical team on design and planning, and proposed implementable source-code solutions)<br>· Worked with the engineering R&D team on an office-automation project (Python batch watermarking of engineering drawings)<br>· Founded the marketing department, maintained and operated the company's online platforms, planned its future layout, tracked market trends, and reviewed and managed external promotional materials"
        }
      ],
      certificatesTitle: 'Certificates'
    },

    resume: {
      title: 'Resume',
      sections: [
        {
          icon: 'book-outline',
          title: 'Education',
          items: [
            {
              title: 'University of Toronto',
              right: 'Computer Engineering (AI Minor) | Bachelor',
              period: 'Sep 2018 — Jun 2023',
              body: '<b>Faculty:</b> Faculty of Applied Science &amp; Engineering<br><b>Department:</b> Department of Electrical and Computer Engineering<br><b>Major:</b> Computer Engineering (Minor: Artificial Intelligence Engineering)<br><b>Degree:</b> Bachelor of Applied Science &amp; Minor in AI Engineering<br><br><b>Core courses:</b> Programming Languages, Data Structures, Algorithm Analysis, FPGA &amp; Microcontrollers, Communication Networks, Operating Systems, Databases, Deep Learning<br><br><b>Overview:</b> QS Top 20 worldwide and #1 in Canada.<br>During my degree I worked on many software-engineering projects, such as SQL database management, robot-arm motion control, a web chat interface and AI garbage classification. These experiences made my university years rewarding and deepened my understanding of computing.<br><br>The ECE programme at the University of Toronto is an outstanding engineering discipline that offers broad academic and research opportunities across electronic and computer engineering.',
              gallery: [
                './assets/images/04_certificates/certificate-10.jpg',
                './assets/images/04_certificates/certificate-80.png'
              ]
            }
          ]
        },
        {
          icon: 'newspaper-outline',
          title: 'Work experience',
          items: [
            {
              title: 'Software Project Management Engineer | New Energy – Battery Management System',
              org: 'Contemporary Amperex Technology Co., Limited (CATL)',
              period: 'Jan 2024 — Present',
              body: '<b>Skills:</b><br>· Familiar with AUTOSAR and BMS algorithms<br>· Familiar with BMS requirements and able to deliver customer-specific solutions<br>· Able to use CANoe and CANape for analysis and troubleshooting<br>· Able to read basic hardware schematics.<br><br><b>Responsibilities:</b><br>· Analyse and clarify customer UDS requirements;<br>· Analyse customer UDS test issues, coordinate with the customer and lead resolution;<br>· Analyse and clarify Bootloader / application / host-tool requirements;<br>· Receive and confirm software inputs and arrange the software development plan;<br>· Manage and maintain BMS customer requirements and record the corresponding software.<br><b>Projects:</b><br>Responsible for BMS software integration, compilation and troubleshooting for the Great Wall hybrid, European and US project groups.',
              gallery: [
                './assets/images/03_experience/13_新能源动力电池/图片1.png',
                './assets/images/03_experience/13_新能源动力电池/图片2.png'
              ]
            },
            {
              title: 'BMS Systems Engineer | New Energy – Battery Management System',
              org: 'Contemporary Amperex Technology Co., Limited (CATL)',
              period: 'Sep 2023 — Jan 2024',
              body: '<b>Responsibilities:</b><br>· System-level solution design for BMS projects;<br>· Communication, analysis and maintenance of BMS customer requirements;<br>· BMS project management, such as detailed software, hardware and test plans, and identifying major technical risks;<br>· Customer-side issue troubleshooting.<br><br><b>Projects:</b><br>Worked on the Mercedes-Benz VANea project: aligned and analysed BMS customer requirements, and fed back and followed up on current project issues.'
            },
            {
              title: 'BMS Application Software Engineer | New Energy – Battery Management System',
              org: 'Contemporary Amperex Technology Co., Limited (CATL)',
              period: 'Aug 2023 — Sep 2023',
              body: '<b>Skills:</b><br>· BMS software development experience; proficient with MATLAB/Simulink;<br>· Wrote Python tutorials and built a fast data-extraction tool;<br>· Familiar with BMS relay principles;<br>· Good teamwork and communication skills, able to work under pressure.<br><br><b>Responsibilities:</b><br>· Development and maintenance of the relay module, handling customised requirements for different customer project groups;<br>· Troubleshooting relay-module issues;<br>· Unit testing and Polyspace checks for the relay module.'
            }
          ]
        },
        {
          icon: 'file-tray-stacked-outline',
          title: 'Internship',
          items: [
            {
              title: 'Online Marketing Specialist | Online Marketing Department',
              org: 'Shenzhen Jinling Electronics Co., Ltd.',
              period: 'Jun 2021 — Aug 2022',
              body: "· Built and optimised the company website and promoted the site project (worked with an outsourced technical team on design and planning, and proposed implementable source-code solutions)<br>· Worked with the engineering R&D team on an office-automation project (Python batch watermarking of engineering drawings)<br>· Founded the marketing department, maintained and operated the company's online platforms, planned its future layout, tracked market trends, and reviewed and managed external promotional materials",
              gallery: [
                './assets/images/03_experience/14_锦凌实习经历/图片1.png',
                './assets/images/03_experience/14_锦凌实习经历/图片2.png',
                './assets/images/03_experience/14_锦凌实习经历/图片3.png',
                './assets/images/03_experience/14_锦凌实习经历/图片4.png'
              ]
            }
          ]
        },
        {
          icon: 'construct-outline',
          title: 'Projects',
          items: [
            {
              title: 'KUKA robot arm for automated pick-and-place with obstacle avoidance (C/C++)',
              org: 'Team member | Robot Control course project',
              period: 'Jan 2023 — Apr 2023',
              body: '<b>Background:</b> On modern production lines, efficient and precise object handling is essential for productivity and quality. Because obstacles can appear in the production environment, the robot arm needs autonomous navigation and obstacle avoidance. This project used a KUKA robot arm to move objects automatically while avoiding obstacles intelligently, keeping the task safe and efficient.<br><b>Description:</b> Designed and implemented automatic pick-and-place path planning for the KUKA arm.<br><b>Responsibilities:</b> Wrote control programs in MATLAB to generate motion trajectories and joint angles, then sent them to the KUKA robot over a communication link and ran them on the robot to control it.<br><b>Goals:</b> Pre-compute whether the arm would collide with an obstacle or itself, ensuring accurate and stable handling and a safe arrival at the destination.',
              gallery: [
                './assets/images/03_experience/12_KUKA/图片1.png',
                './assets/images/03_experience/12_KUKA/图片2.png',
                './assets/images/03_experience/12_KUKA/图片3.jpg'
              ]
            },
            {
              title: 'Deep-learning model for garbage classification',
              org: 'Team leader | Deep Learning course project',
              period: 'Jan 2021 — May 2021',
              body: '<b>Goal:</b> Design software that recognises and classifies everyday household garbage.<br><b>Responsibilities:</b> Data augmentation, model construction and testing.<br><b>Description:</b> Trained a deep-learning model on an existing dataset (40 garbage categories), expanded the data with Data Augmentation and split it into training and test sets; built the classifier following the ResNet principle; iterated on hyper-parameters (depth, mini-batch size, activation and loss functions) to improve accuracy.<br><b>Outcome:</b> Delivered an online tool that classifies common garbage and reports the probability of each category.'
            },
            {
              title: 'SQL database management',
              org: 'Team leader | Database course project',
              period: 'Jan 2020 — Apr 2020',
              body: '<b>Experience:</b> Used SQL to filter reasonable itineraries in a flight database.<br><b>Background:</b> Managing and analysing flight data matters. To provide an efficient flight search and recommendation system, I joined a project that aimed to filter reasonable single or multi-leg itineraries from a large flight database.<br><b>Goals:</b> Extract valid flight information; filter flights by origin, destination and date; recommend single or combined flights; present flight number, origin, destination, departure and arrival times and price in clear tables.<br><b>Outcome:</b> Successfully used SQL to filter and recommend itineraries, giving users an efficient and convenient search experience.'
            },
            {
              title: 'GIS map software project',
              org: 'Team leader | C++ course project',
              period: 'Sep 2019 — May 2020',
              body: '<b>Responsibilities:</b> Team setup, project layout and task allocation; data-structure and visualisation design; algorithm analysis and design; user-response-time optimisation.<br><b>Goals:</b> Build GIS map software in C++ offering search features such as street-location search and shortest-path search.<br><b>Description:</b> Imported OpenStreetMap data into classes and displayed it level by level on the main UI using object-oriented methods; used bidirectional A* search to return a reasonable shortest path within one second.'
            },
            {
              title: 'FPGA interactive visualisation project',
              org: 'Team leader | Hardware course project',
              period: 'Sep 2019 — Dec 2019',
              body: '<b>Responsibilities:</b> Owned the aircraft control and data path, displaying data on the LEDs in real time.<br><b>Goals:</b> Write a small "dodge the obstacles" airplane game on a DE1-SOC board in Verilog.<br><b>Description:</b> The FPGA keys moved the plane up and down, switches controlled its speed, LED0-1 showed the current speed, and HEX0-3 showed the number of obstacles avoided and coins collected.'
            }
          ]
        },
        {
          icon: 'aperture-outline',
          title: 'Campus experience',
          items: [
            {
              title: 'Arduino robot car project (C/C++)',
              org: 'Team leader | UT Robotics Association',
              period: 'Sep 2019 — Apr 2020',
              body: '<b>Goals:</b> Build a robot car and win the final collision knockout competition.<br><b>Content:</b> PCB soldering, 3D-printed chassis (CAD drawing) and embedded programming (Arduino).<br><b>Responsibilities:</b> Circuit simulation and soldering, feedback between the infrared sensor and motor output, and CAD design of the car chassis.'
            },
            {
              title: 'Capstone — Raspberry Pi indoor office-supply delivery robot',
              org: 'Team leader | Capstone project',
              period: 'Sep 2019 — Apr 2020',
              body: '<b>Content:</b> Developed a remote-controlled robot for indoor logistics with HD video streaming, autonomous navigation and item delivery.<br><b>Description:</b><br>· Owned the software and hardware architecture for stable communication and efficient data processing;<br>· Led the selection and integration of hardware components to meet performance targets;<br>· Implemented the autonomous delivery algorithm and optimised routes and efficiency.<br><b>Outcome:</b><br>· The robot ran stably in complex indoor environments with a 1 kg payload;<br>· Real-time HD video streaming gave reliable remote monitoring;<br>· Improved indoor logistics automation, reduced labour costs and increased delivery efficiency.'
            }
          ]
        },
        {
          icon: 'person-outline',
          title: 'Self-assessment',
          items: [
            {
              title: 'CATL experience:',
              body: 'At CATL I started in the back-end relay team, responsible for the high-voltage sampling module in the relay module and its white-box testing, including unit tests and Polyspace checks. In September 2024 I was selected by the front-end department and transferred internally within BMS. My role became systems engineer, mainly on the Mercedes-Benz VANea project: aligning requirements with the customer, understanding their needs, troubleshooting BMS issues and continuously tracking and maintaining the project status. In early December 2024 I visited Mercedes-Benz headquarters in Germany for the first battery pack installation of a new vehicle and troubleshot issues on site.'
            },
            {
              title: 'Internship experience:',
              body: "During this internship my main task was to build Chinese and English websites for the company and launch the site as its official website within six months. I worked with an outsourced team on the full redesign plan, which had three stages. First, planning and layout: defining what the company wanted to show (products, milestones, exhibitions and certificates, news, recruitment), designing mock-ups for the home and detail pages, and agreeing feasibility with designers and engineers. Second, implementation: working with the technical team to build the site framework in JavaScript, CSS and HTML5, then laying out copy and colours to match the design. Third, testing: checking page completeness, broken links and 404s, back-end/front-end consistency and that company data was uploaded correctly; later I also set up, bought and configured the server, bought the domain and deployed the source code.<br>During my year at Jinling, as the founder of the marketing department I maintained the company's online image, expanded the team and the company's online presence, promoted it on overseas platforms (Alibaba International, Facebook), built the mini-program, WeChat official account, Zhandao and HC360 cloud stores, and used Python scripts for batch image watermarking, upload and cropping."
            },
            {
              title: 'University experience:',
              body: 'I am comfortable with a wide range of programming tools and operating systems and can adapt to different development environments. I started with C and C++, then kept learning through my courses: Python, Processing, Java, Verilog, Git, SQL, HTML, CSS, JavaScript, Markdown, WXML and XML, completing a meaningful project in each. I keep refining my problem-solving approach, following developments such as shortest-path and search algorithms, dynamic programming, multi-threaded synchronous/asynchronous operations and model training. I can think independently and break complex problems into parts; I am diligent, good at summarising, responsible and helpful. Overall I lean towards software work and want to keep growing there: coding, overclocking and testing, data algorithms and model training. Over four years I completed course projects including a GIS map visualiser, TCP/IP file transfer, client & server multi-terminal text chat and collision detection; club projects (a medical app, the Arduino robot car); and many personal projects (Super Mario, Flappy Bird, a plane-dodging game, Plants vs. Zombies, Magic Tower and more).'
            },
            {
              title: 'About me:',
              body: 'I am a University of Toronto graduate with a solid academic background and broad interests. During my studies I developed strong analytical skills and critical thinking, and I can solve problems independently. Beyond academics, I am deeply interested in photography and custom PC builds.<br>For me photography is a way to record life and make sense of the world. It makes me cherish every moment and love this beautiful world even more. Looking back at the photos I have taken brings me real happiness, because they capture not only memorable moments but also my feelings about life. I am also passionate about custom PCs: I love building my own hardware platform, from choosing components to assembly and tuning, and every step is exciting and satisfying. This hands-on process has deepened my understanding of computer hardware and its performance, and developed my practical skills and creative thinking. I believe I can bring these strengths to my future work, keep learning and make a real contribution to the company.'
            }
          ]
        }
      ]
    },

    portfolio: {
      title: 'Experience',
      categories: {
        'all': 'All',
        'club': 'Club',
        'software design': 'Software Design',
        'graduate design': 'Graduate Design',
        'web design': 'Web Design',
        'hardware design': 'Hardware Design',
        'work experience': 'Work Experience',
        'award': 'Award',
        'resume': 'Resume',
        'graduate': 'Graduate'
      },
      titles: {
        utra: 'UTRA Club',
        gdsc: 'GDSC',
        utada: 'UTADA',
        sumo: 'SUMO Robot',
        ece496: 'ECE496 Capstone',
        web: 'Web Design',
        nn: 'Neural Network',
        diy: 'DIY Desktop PC',
        gis: 'GIS Map Software',
        machining: 'Machining',
        fpga: 'FPGA Lab',
        pvz: 'Plants vs. Zombies',
        sql: 'SQL Database',
        kuka: 'KUKA Robot Arm',
        catl: 'Battery Internship',
        jinling: 'Jinling Internship',
        award: "Client's Choice Award",
        graduate: 'Graduation',
        resume: 'Resume'
      },
      captions: {
        utraPhoto: 'UTRA SUMO robotics competition on campus',
        gdscActivity: 'Google Developer Student Clubs activity',
        utada1: 'UTADA club activity (1)',
        utada2: 'UTADA club activity (2)',
        sumoBuild: 'SUMO Arduino robot car design and build',
        sumoDraft: 'Arduino design sketch for the SUMO robot',
        ece496Poster: 'ECE496 capstone project poster',
        ece496Build: 'Raspberry Pi robot capstone build',
        ece496Draft: 'Arduino design sketch from the capstone',
        ece496Ui: 'Raspberry Pi capstone – host UI / debugging screenshots',
        webShot: 'Web design work – page screenshots',
        nnShot: 'Neural network course project – training and results visualisation',
        diy: 'DIY desktop PC build',
        gis: 'GIS map visualiser – UI and map rendering',
        machiningOverview: 'Machining course work overview',
        machining: 'Machining course work',
        fpga: 'FPGA lab work – circuit design and simulation',
        pvz: 'Plants vs. Zombies game remake',
        sqlSchema: 'SQL database course – flight management schema outline',
        sqlData: 'SQL database course – flight data management',
        kuka: 'KUKA industrial robot operation and programming',
        catl: 'New-energy battery internship – work records',
        jinling: 'Jinling internship – work records',
        award: "Client's Choice Award certificate",
        gradPhoto: 'Graduation photo',
        gradComposite: 'U of T Computer Engineering class of 2022–2023',
        resume1: 'Resume (page 1)',
        resume2: 'Resume (page 2)',
        resume3: 'Resume (page 3)',
        resume4: 'Resume (page 4)',
        resume5: 'Resume (page 5)'
      },
      projects: {
        '1_club': {
          title: 'UTRA / UTADA club experience',
          category: 'club',
          intro: 'Taking part in the University of Toronto Robotics Association (UTRA) and UTADA — teamwork, robot competitions and campus event organisation.',
          points: [
            'Took part in the SUMO robot competition, co-developing the mechanical structure and control program.',
            'Organised and joined Google Developer Student Clubs activities to promote programming and open source.',
            'Handled team division of work, schedule coordination and on-site support during club events.'
          ],
          outcome: 'Gained hands-on experience in teamwork, project delivery and making things, laying a foundation for later hardware and software projects.'
        },
        '2_SUMO_Arduino_Design': {
          title: 'SUMO Arduino robot car design and build',
          category: 'club',
          intro: 'A sumo (SUMO) robot car project on the Arduino platform, from concept and circuit assembly to program debugging.',
          points: [
            'Designed and assembled the car chassis, choosing DC motors and a sensor setup.',
            'Wrote line-following, obstacle-avoidance and competition control programs in Arduino.',
            'Optimised motor drive and response time through repeated head-to-head tests.'
          ],
          outcome: 'Learned the full flow of entry-level embedded development, sensor data collection and electromechanical tuning.'
        },
        '3_Raspberry_PI_Robot_Design': {
          title: 'Raspberry Pi robot capstone project (ECE496)',
          category: 'graduate design',
          intro: 'A capstone robot system with a Raspberry Pi as the main controller, including a host UI, sensor fusion and motion control.',
          points: [
            'Designed and implemented the host UI for status monitoring and command dispatch.',
            'Collected and processed multi-sensor data on the Raspberry Pi.',
            'Completed system integration and an on-site demo, producing a full design report and poster.'
          ],
          outcome: 'Delivered a complete engineering loop from requirements and system design to physical validation as the capstone outcome.'
        },
        '4_Web_Design': {
          title: 'Web design work',
          category: 'web design',
          intro: 'Web design projects built with HTML / CSS / JavaScript, focused on layout, visual style and interaction.',
          points: [
            'Built responsive layouts that work on both desktop and mobile.',
            'Designed a consistent colour and typography system to improve readability.',
            'Implemented basic interaction logic and motion effects.'
          ],
          outcome: 'Became comfortable with the front-end trio and with reproducing designs faithfully.'
        },
        '5_neural_network': {
          title: 'Neural network course project',
          category: 'software design',
          intro: 'A hands-on neural-network project from a machine-learning course, covering data processing, model training and result visualisation.',
          points: [
            'Cleaned the data, handled features and split the training set.',
            'Built and trained a neural-network model and tuned hyper-parameters.',
            'Visualised the training process and prediction results.'
          ],
          outcome: 'Understood the basics of neural networks and the training workflow, and became familiar with common data-analysis tools.'
        },
        '6_DIY_Computer': {
          title: 'DIY desktop PC build',
          category: 'hardware design',
          intro: 'The full process of choosing, assembling, overclocking and stability-testing a personal DIY desktop.',
          points: [
            'Selected the CPU, motherboard, GPU and other parts against budget and use case.',
            'Assembled the machine, managed cable routing and tuned the BIOS.',
            'Overclocked and stress-tested the system to verify stability.'
          ],
          outcome: 'Gained a deeper understanding of PC hardware architecture and performance tuning, plus hardware troubleshooting experience.'
        },
        '7_GIS_Map_Software': {
          title: 'GIS map visualiser',
          category: 'software design',
          intro: 'A geographic information system (GIS) course project covering map data loading, rendering and interactive visualisation.',
          points: [
            'Implemented map layer loading and rendering logic.',
            'Supported zooming, panning and feature queries.',
            'Optimised rendering performance with large datasets.'
          ],
          outcome: 'Learned how to process and visualise geographic data and practised object-oriented software design.'
        },
        '8_machine_shop': {
          title: 'Machining course work',
          category: 'hardware design',
          intro: 'Parts made in a hands-on machining course, covering basic turning, milling and drilling processes.',
          points: [
            'Machined parts to drawing and controlled their dimensions.',
            'Operated lathes and milling machines.',
            'Completed assembly and precision inspection.'
          ],
          outcome: 'Built a basic understanding of manufacturing and improved practical skills and precision awareness.'
        },
        '9_FPGA': {
          title: 'FPGA lab work',
          category: 'hardware design',
          intro: 'Digital-circuit labs on FPGA, designing and simulating circuits in Verilog.',
          points: [
            'Wrote digital logic circuits in Verilog HDL.',
            'Completed functional simulation and timing verification.',
            'Downloaded designs to the board and tested them.'
          ],
          outcome: 'Learned digital logic design and a hardware description language, and understood hardware/software co-design.'
        },
        '10_Software_植物大战僵尸': {
          title: 'Plants vs. Zombies remake',
          category: 'software design',
          intro: 'A personal remake of Plants vs. Zombies implementing the core gameplay and level logic.',
          points: [
            'Implemented game objects such as plants, zombies and projectiles.',
            'Designed resource collection and level progression.',
            'Handled collision detection and game-state management.'
          ],
          outcome: 'Practised game-logic design, object-oriented programming and resource management.'
        },
        '11_SQL数据库的管理': {
          title: 'SQL flight management system',
          category: 'software design',
          intro: 'A database course project designing and implementing the schema and queries of a flight information system.',
          points: [
            'Designed flight, passenger and order tables and their relationships.',
            'Wrote SQL for create/read/update/delete operations and multi-table joins.',
            'Optimised queries to speed up data retrieval.'
          ],
          outcome: 'Learned relational database design and the practical use of SQL.'
        },
        '12_KUKA': {
          title: 'KUKA industrial robot operation and programming',
          category: 'hardware design',
          intro: 'Industrial-robot course practice: teaching and programming a KUKA robot.',
          points: [
            'Completed robot teaching and coordinate calibration.',
            'Wrote motion trajectories and task programs.',
            'Followed safety procedures and debugged on site.'
          ],
          outcome: 'Understood how industrial robots work and how to program them, gaining automation experience.'
        },
        '13_新能源动力电池': {
          title: 'New-energy battery internship',
          category: 'work experience',
          intro: 'An internship in new-energy battery roles, taking part in production and testing work.',
          points: [
            'Learned the battery production process and testing workflow.',
            'Helped with data recording and on-site support.',
            'Joined team discussions on collaboration and process improvement.'
          ],
          outcome: 'Gained on-site experience in the new-energy industry and a feel for engineering standards.'
        },
        '14_锦凌实习经历': {
          title: 'Jinling internship',
          category: 'work experience',
          intro: 'An internship at Jinling, with work records and learning notes from real projects.',
          points: [
            'Joined real business projects and learned the company workflow.',
            'Completed assigned technical tasks and reported progress.',
            'Consolidated professional knowledge and teamwork skills in practice.'
          ],
          outcome: 'Made the first step from campus to the workplace and improved professional skills.'
        },
        '15_Client\'s_Chose_Award': {
          title: "Client's Choice Award",
          category: 'award',
          intro: "Received the Client's Choice Award, a recognition of project results and performance.",
          points: [
            'Recognised by the client and the team during the project.',
            'Reflected delivery quality and collaboration.',
            'Serves as evidence of personal capability and results.'
          ],
          outcome: 'The award is an important acknowledgement of past project performance.'
        },
        '06_graduate': {
          title: 'Graduation memories',
          category: 'graduate',
          intro: 'Graduation photos from the Department of Electrical and Computer Engineering, University of Toronto, marking a key moment of my studies.',
          points: [
            'U of T Computer Engineering class of 2022–2023 group photo.',
            'Records the final stage of university life.',
            'A keepsake of personal growth.'
          ],
          outcome: 'Marks the successful completion of my undergraduate studies.'
        },
        '05_简历': {
          title: 'Resume',
          category: 'resume',
          intro: 'Personal resume (2024 edition), summarising education, project experience and skills.',
          points: [
            'Covers education, project experience and a skill list.',
            'Highlights combined hardware and software capability.',
            'Kept up to date for different job requirements.'
          ],
          outcome: 'A complete document for job applications and self-presentation.'
        }
      }
    },

    blog: {
      title: 'Life',
      posts: {
        designConf2022: {
          category: 'Design',
          dateText: 'Feb 23, 2022',
          title: 'Design conferences in 2022',
          excerpt: 'A look back at the design conferences and industry trends worth following in 2022.',
          intro: 'A look back at the design conferences and industry trends worth following in 2022, with notes from the talks and workshops I attended.',
          points: [
            'Collected the main themes and hot topics of the year’s design conferences.',
            'Recorded takeaways and inspiration from the sessions.',
            'Summarised the points that influenced my own design practice.'
          ],
          outcome: 'Staying close to industry conferences keeps me sensitive to design trends.'
        },
        bestFonts: {
          category: 'Design',
          dateText: 'Feb 23, 2022',
          title: 'Best fonts every designer should know',
          excerpt: 'A few typefaces that work well for everyday design work, balancing readability and beauty.',
          intro: 'A few typefaces that work well for everyday design work, balancing readability and beauty.',
          points: [
            'Compared how different fonts perform in headings and body text.',
            'Shared basic principles of font pairing and typography.',
            'Recommended places to find free and commercial fonts.'
          ],
          outcome: 'Helps me pick a suitable typeface quickly in design work.'
        },
        digest80: {
          category: 'Design',
          dateText: 'Feb 23, 2022',
          title: 'Design digest #80',
          excerpt: 'This issue of the design digest collects recent design work and news worth a look.',
          intro: 'This issue of the design digest collects recent design work and news worth a look.',
          points: [
            'Selected strong UI and visual design examples.',
            'Noted design techniques and details worth borrowing.',
            'Added resource links for deeper reading.'
          ],
          outcome: 'A quick way to pick up design inspiration in digest form.'
        },
        uiInteractions: {
          category: 'Design',
          dateText: 'Feb 23, 2022',
          title: 'UI interactions of the week',
          excerpt: 'A weekly selection of UI interaction cases, with notes on how they work and why they feel good.',
          intro: 'A weekly selection of UI interaction cases, with notes on how they work and why they feel good.',
          points: [
            'Gathered the week’s best interaction and motion examples.',
            'Analysed how motion improves the user experience.',
            'Recorded reusable implementation techniques.'
          ],
          outcome: 'Built up interaction-design material and improved page motion design.'
        },
        spacing: {
          category: 'Design',
          dateText: 'Feb 23, 2022',
          title: 'The forgotten art of spacing',
          excerpt: 'Why spacing matters in interface design, and how to use it well.',
          intro: 'Why spacing matters in interface design, and how to use it well.',
          points: [
            'Explained how whitespace shapes information hierarchy and readability.',
            'Proposed a practical spacing scale.',
            'Compared the visual results of different spacing choices.'
          ],
          outcome: 'Rediscovered the value of whitespace for calmer, more orderly interfaces.'
        },
        digest79: {
          category: 'Design',
          dateText: 'Feb 23, 2022',
          title: 'Design digest #79',
          excerpt: 'The previous design digest, revisiting resources and examples collected over time.',
          intro: 'The previous design digest, revisiting resources and examples collected over time.',
          points: [
            'Collected the previous issue’s selected design content.',
            'Marked the points worth revisiting.',
            'Part of an ongoing series.'
          ],
          outcome: 'A steadily growing knowledge base of design.'
        },
        mota: {
          category: 'Game',
          dateText: 'Dec 11, 2026',
          title: 'Magic Tower Mini-game',
          excerpt: 'A pixel-art 50-floor magic tower: auto battles, keys and doors, equipment upgrades and a final boss. Read the guide or jump straight into the game.',
          intro: 'Magic Tower · Fifty Floors is a browser-based remake built with the original MoTa50Floor_v2.0.0 assets. Starting from the lower middle of floor 1, you climb fifty floors, collect keys, weapons, shields and treasures, defeat the demon king Zino at the top and rescue the princess.',
          points: [
            'Auto battle: step onto a monster tile to fight. Damage = turns × (monster ATK − your DEF); if your ATK does not exceed the monster DEF, you deal no damage, and fights that would be fatal are blocked.',
            'Keys and doors: yellow, blue and red doors consume the matching key; iron doors need 2 yellow keys or 1 master key; mechanism doors can be opened with a blue key or forced open at the cost of about 12% max HP.',
            'Equipment and growth: the iron sword is on floor 5 and the iron shield on floor 9, followed by silver, knight, holy and divine swords and shields; defeating monsters grants EXP and gold, and level-ups raise max HP, ATK and DEF.',
            'Floor clearing: clearing every monster on a floor for the first time grants keys, gold, stats and healing; the old man heals for free and gives one blessing, while the merchant sells stats, keys and master keys.',
            'Behemoths and the final battle: the giant squid on floor 15 and the dragon on floor 35 are 3×3 enemies; after defeating the demon king on floor 50, walk to the princess to finish (the princess on floor 26 is an illusion).',
            'Controls and difficulty: arrow keys / WASD to move, Space / Enter to interact, H for the monster manual, Shift+S to save, L to load, Z to undo, M for sound, Esc for the menu; choose Casual, Standard or Challenge on the start screen.'
          ],
          outcome: 'Game data is embedded and images load via relative paths, so it runs in desktop and mobile browsers. Click the button below to play.',
          link: { href: './game/MoTa_V3/mota.html', label: 'Play the game' }
        }
      }
    },

    dreams: {
      title: 'My Dreams',
      places: {
        title: 'Places I want to go',
        sub: 'Visited provinces are highlighted — click a gold marker to read the travel note.',
        shenzhen: { name: 'Shenzhen', tag: 'Home', desc: 'The city where I live and work — from the electronics markets of Huaqiangbei to sunsets over Shenzhen Bay, it is a young city that never stops growing.' },
        zhuhai: { name: 'Zhuhai', tag: 'Travel', desc: "A romantic seaside city: Lovers' Road and the Sun and Moon Shell opera house, with Macao visible across the water." },
        dongguan: { name: 'Dongguan', tag: 'Business trip', desc: 'Repeated trips for projects and warehouses showed me another side of this manufacturing powerhouse.' },
        chongqing: { name: 'Chongqing', tag: 'Travel', desc: 'An 8D mountain city — the night view of Hongya Cave, the Yangtze cable car and mouth-numbing hotpot.' },
        chengdu: { name: 'Chengdu', tag: 'Travel', desc: 'The home of slow living: the panda base, Kuanzhai Alley and gaiwan tea — very comfortable indeed.' },
        hongkong: { name: 'Hong Kong', tag: 'Travel', desc: "Victoria Harbour at night and the ding-ding tram; the skyline seen from the Peak is the city's signature." },
        macau: { name: 'Macao', tag: 'Travel', desc: "A small city where East meets West: the Ruins of St. Paul's and Portuguese egg tarts are a must." },
        ningde: { name: 'Ningde', tag: 'Business trip', desc: "A small coastal city in north-east Fujian, with Sandu'ao and Taimu Mountain — a chance to see the sea and hills between projects." },
        ningbo: { name: 'Ningbo', tag: 'Travel', desc: 'A city of books and harbours: Tianyi Pavilion and the river breeze of the Old Bund are worth a stroll.' },
        shanghai: { name: 'Shanghai', tag: 'Travel', desc: "The Bund's historic buildings face the Lujiazui skyline across the river; my favourite part is still the everyday life in the lanes." },
        xian: { name: "Xi'an", tag: 'Travel', desc: 'A capital of thirteen dynasties — the Terracotta Army, the city wall and roujiamo in the Muslim Quarter, history everywhere.' },
        qinghai: { name: 'Qinghai', tag: 'Travel', desc: 'The deep blue of Qinghai Lake and the mirror of Chaka Salt Lake — pure beauty in the north-west.' },
        xinjiang: { name: 'Xinjiang', tag: 'Travel', desc: 'The vastness north and south of the Tianshan, autumn colours in Kanas, big-plate chicken and baked samsa — worth the long journey.' }
      },
      wishes: {
        title: 'Wishlist',
        sub: 'Places I want to visit',
        beijing: { name: 'Beijing', note: 'Forbidden City and the Great Wall' },
        yunnan: { name: 'Yunnan', note: 'Erhai Lake in Dali and Shangri-La' },
        tibet: { name: 'Tibet', note: 'Potala Palace and Namtso' },
        heilongjiang: { name: 'Heilongjiang', note: 'Harbin Ice and Snow World' },
        neimenggu: { name: 'Inner Mongolia', note: 'Hulunbuir grasslands' },
        taiwan: { name: 'Taiwan', note: 'Round-island cycling and night markets' }
      },
      foods: {
        title: 'Food I want to try',
        sub: 'Flavours I keep thinking about.',
        items: [
          { name: 'Japan · authentic sushi', emoji: '🍣', desc: 'Sushi pressed the same day at Tsukiji market.', level: '★★★★★' },
          { name: 'Italy · Neapolitan pizza', emoji: '🍕', desc: 'A Margherita at its birthplace.', level: '★★★★★' },
          { name: 'Thailand · tom yum goong', emoji: '🍤', desc: 'Sour, spicy and fragrant, with a bowl of jasmine rice.', level: '★★★★☆' },
          { name: 'France · croissant & macarons', emoji: '🥐', desc: 'Buttery aroma in a Parisian corner café.', level: '★★★★☆' },
          { name: 'Korea · Korean BBQ', emoji: '🍖', desc: 'Lettuce wraps and soybean-paste stew — lively and satisfying.', level: '★★★★☆' },
          { name: 'Spain · paella', emoji: '🥘', desc: 'Saffron paella from Valencia with a crisp layer at the bottom.', level: '★★★★☆' }
        ]
      },
      events: {
        title: 'Events I want to attend',
        sub: 'Once-in-a-lifetime experiences on my bucket list.',
        items: [
          { name: 'Olympic opening ceremony', emoji: '🏅', desc: 'To be there as the five rings rise.', when: 'TBC' },
          { name: 'World Cup final', emoji: '⚽', desc: 'To roar with the crowd at a goal.', when: 'TBC' },
          { name: 'Aurora watching', emoji: '🌌', desc: 'To wait for green ribbons on a winter night in Iceland or Norway.', when: 'Winter' },
          { name: 'Formula 1 Grand Prix', emoji: '🏎️', desc: 'To feel the engines and the speed of a pit stop.', when: 'Season' },
          { name: 'A big music festival', emoji: '🎸', desc: 'To sing along with tens of thousands on the grass.', when: 'Summer' },
          { name: 'Finish a marathon', emoji: '🏃', desc: 'To complete a full marathon and earn the medal.', when: 'In training' }
        ]
      }
    },

    provinces: {
      '北京市': 'Beijing',
      '天津市': 'Tianjin',
      '河北省': 'Hebei',
      '山西省': 'Shanxi',
      '内蒙古自治区': 'Inner Mongolia',
      '辽宁省': 'Liaoning',
      '吉林省': 'Jilin',
      '黑龙江省': 'Heilongjiang',
      '上海市': 'Shanghai',
      '江苏省': 'Jiangsu',
      '浙江省': 'Zhejiang',
      '安徽省': 'Anhui',
      '福建省': 'Fujian',
      '江西省': 'Jiangxi',
      '山东省': 'Shandong',
      '河南省': 'Henan',
      '湖北省': 'Hubei',
      '湖南省': 'Hunan',
      '广东省': 'Guangdong',
      '广西壮族自治区': 'Guangxi',
      '海南省': 'Hainan',
      '重庆市': 'Chongqing',
      '四川省': 'Sichuan',
      '贵州省': 'Guizhou',
      '云南省': 'Yunnan',
      '西藏自治区': 'Tibet',
      '陕西省': 'Shaanxi',
      '甘肃省': 'Gansu',
      '青海省': 'Qinghai',
      '宁夏回族自治区': 'Ningxia',
      '新疆维吾尔自治区': 'Xinjiang',
      '台湾省': 'Taiwan',
      '香港特别行政区': 'Hong Kong',
      '澳门特别行政区': 'Macao'
    }
  }
};
