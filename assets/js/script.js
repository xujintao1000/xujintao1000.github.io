// 'use strict';


// 声明变量

// 姓名，个人标签1，个人标签2，
const my_info = ["徐锦涛", "编程开发人员 / 计算机工程背景", "摄影爱好者 / DIY台式机爱好者",]
// 导航栏
// const js_sidebar_title = ["主页", "简历", "文档", "个人经历", "联系方式"]
const js_sidebar_title = ["主页", "简历", "文档", "联系方式", "我的理想"]


document.getElementById('my_name').textContent = my_info[0];
document.getElementById('my_tag_1').textContent = my_info[1];
document.getElementById('my_tag_2').textContent = my_info[2];


// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



document.getElementById('sidebar_title_1').textContent = js_sidebar_title[0];
document.getElementById('sidebar_title_2').textContent = js_sidebar_title[1];
document.getElementById('sidebar_title_3').textContent = js_sidebar_title[2];
document.getElementById('sidebar_title_4').textContent = js_sidebar_title[3];
document.getElementById('sidebar_title_5').textContent = js_sidebar_title[4];

document.getElementById('article_title_1').setAttribute('data-page', js_sidebar_title[0]);
document.getElementById('article_title_2').setAttribute('data-page', js_sidebar_title[1]);
document.getElementById('article_title_3').setAttribute('data-page', js_sidebar_title[2]);
document.getElementById('article_title_4').setAttribute('data-page', js_sidebar_title[3]);
// 第 5 个导航项「我的理想」对应新的文章；联系方式页（article_title_5）不再挂在导航上
var articleDreams = document.getElementById('article_title_6');
if (articleDreams) articleDreams.setAttribute('data-page', js_sidebar_title[4]);


// page navigation variables
const navigationLinks =document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  // 用闭包记住按钮序号，避免和下面循环变量重名（原代码内层又用了 let i，容易埋坑）
  (function (navIndex) {
    navigationLinks[navIndex].addEventListener("click", function () {

      // 离开详情页（若在详情页），避免与导航切换冲突
      var detailArticleEl = document.getElementById('article_project_detail');
      if (detailArticleEl) detailArticleEl.classList.remove('active');
      var blogDetailArticleEl = document.getElementById('article_blog_detail');
      if (blogDetailArticleEl) blogDetailArticleEl.classList.remove('active');

      // 1) 先按文字找目标文章（去掉首尾空白、忽略大小写，避免 "简历 " 之类匹配失败）
      var label = (this.textContent || '').replace(/\s+/g, '').toLowerCase();
      var target = null;
      for (var p = 0; p < pages.length; p++) {
        var pageKey = (pages[p].getAttribute('data-page') || '').replace(/\s+/g, '').toLowerCase();
        if (pageKey && pageKey === label) { target = pages[p]; break; }
      }
      // 2) 文字没匹配上时，退回“第 n 个导航 → 第 n 个页面”，
      //    保证永远不会出现“所有 article 都被隐藏 → 页面空白”的情况
      if (!target && pages[navIndex]) target = pages[navIndex];

      // 3) 统一重设 active，只留目标页面
      for (var q = 0; q < pages.length; q++) {
        pages[q].classList.toggle('active', pages[q] === target);
      }
      for (var n = 0; n < navigationLinks.length; n++) {
        navigationLinks[n].classList.toggle('active', navigationLinks[n] === this);
      }

      // 4) 切页后回到顶部：否则会保留上一篇的滚动位置，
      //    切到较短页面时滚动被截断，看上去就像“页面变空了”
      window.scrollTo(0, 0);

    });
  })(i);
}

// 获取图片和模态框元素
// var img = document.getElementById('myImage');

var certificateImgSrc = document.querySelectorAll('[image_show_up]');
var imageModalImg = document.querySelector('.image-modal-content img');
var modal = document.getElementById('myModal');
var modalImage = document.querySelector(".modal-content-image");
var background_hide = document.querySelector("[background_hide]");


// add click event to all modal items
for (let i = 0; i < certificateImgSrc.length; i++) {
  certificateImgSrc[i].addEventListener("click", function (e) {
    // Portfolio 卡片已改为跳转图文详情页，不再弹模态框
    if (this.closest('.project-list')) return;

    var img_src = certificateImgSrc[i].querySelector('img').getAttribute("src")
    modal.style.display = "block";
    // modalImage.src = this.src;
    background_hide.classList.toggle("active");
    imageModalImg.src = img_src;
    // imageModalImg.src = this.src; // 将模态框中的图片源设置为被点击的图片源

  });

}

// 获取关闭按钮并为其添加点击事件监听器
var span = document.getElementsByClassName("image-close")[0];
span.onclick = function() {
    modal.style.display = "none";
    background_hide.classList.toggle("active");
}

background_hide.onclick = function() {
  modal.style.display = "none";
  background_hide.classList.toggle("active");
}


// 设置弹窗内图片的宽度
function setModalImageWidth() {

  // 将图片宽度设置为弹窗内容宽度的90%（或根据需要调整比例）
  // 获取当前页面宽度
  const pageWidth = window.innerWidth;
  // var modalContentWidth = document.querySelector(".image-modal-content").clientWidth;
  modalImage.style.width = pageWidth * 0.8 + 'px';
}

// 当窗口大小调整时，更新图片宽度
window.addEventListener('resize', setModalImageWidth);



// ------------------------------------------------------------------
// 主题切换（黑夜 / 白天模式）
// ------------------------------------------------------------------
const themeToggleBtn = document.getElementById('themeToggle');

// 根据当前主题更新按钮图标
function updateThemeIcon(theme) {
  if (!themeToggleBtn) return;
  // 深色模式显示“月亮”，浅色模式显示“太阳”
  themeToggleBtn.innerHTML = theme === 'light'
    ? '<ion-icon name="sunny-outline"></ion-icon>'
    : '<ion-icon name="moon-outline"></ion-icon>';
}

// 应用主题
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('theme', theme); } catch (e) {}
  updateThemeIcon(theme);
}

// 初始化：若未手动设置过，则跟随系统偏好
(function initTheme() {
  let theme = document.documentElement.getAttribute('data-theme');
  if (theme !== 'light' && theme !== 'dark') {
    theme = (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches)
      ? 'light'
      : 'dark';
  }
  applyTheme(theme);
})();

// 点击切换
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', function () {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(current === 'light' ? 'dark' : 'light');
  });
}



// ------------------------------------------------------------------
// 项目图文详情页（点击 Portfolio 图片 → 进入详情；返回按钮 → 回到 Portfolio）
// ------------------------------------------------------------------

// 每个项目目录对应的详细内容。key 为图片路径中的项目目录名。
// 内容为自动生成的初稿，可自行修改。
const PROJECT_DETAILS = {
  "1_club": {
    title: "UTRA / UTADA 社团经历",
    category: "Club",
    intro: "在多伦多大学机器人社团（UTRA）与 UTADA 社团中的参与经历，涵盖团队协作、机器人竞赛与校园活动组织。",
    points: [
      "参与 SUMO 机器人竞赛，负责机械结构与控制程序的协同开发。",
      "组织并参与 Google 开发者学生社团活动，推广编程与开源文化。",
      "在社团活动中承担团队分工、进度协调与现场支持工作。"
    ],
    outcome: "积累了团队协作、项目推进与动手实践的经验，为后续的软硬件项目打下基础。"
  },
  "2_SUMO_Arduino_Design": {
    title: "SUMO Arduino 机器人小车设计与制作",
    category: "Club",
    intro: "基于 Arduino 平台的相扑（SUMO）机器人小车项目，从方案设计、电路搭建到程序调试的完整实践。",
    points: [
      "完成小车机械结构设计与组装，选用直流电机与传感器方案。",
      "使用 Arduino 编写循迹、避障与对抗控制程序。",
      "通过多轮对拉测试优化电机驱动与反应速度。"
    ],
    outcome: "掌握了嵌入式入门开发、传感器数据采集与机电联调的完整流程。"
  },
  "3_Raspberry_PI_Robot_Design": {
    title: "树莓派机器人毕业设计（ECE496）",
    category: "Graduate Design",
    intro: "以树莓派为核心控制器的机器人系统毕业设计，包含上位机界面、传感器融合与运动控制。",
    points: [
      "设计并实现上位机界面，用于状态监控与指令下发。",
      "基于树莓派进行多传感器数据采集与处理。",
      "完成系统联调与现场演示，形成完整设计报告与海报。"
    ],
    outcome: "完成从需求分析、系统设计到实物验证的完整工程闭环，作为毕业设计成果展示。"
  },
  "4_Web_Design": {
    title: "网页设计作品",
    category: "Web Design",
    intro: "使用 HTML / CSS / JavaScript 完成的网页设计项目，关注页面布局、视觉风格与交互体验。",
    points: [
      "完成响应式页面布局，兼顾桌面端与移动端显示效果。",
      "设计统一的配色与排版风格，提升页面可读性。",
      "实现基础的交互逻辑与动效。"
    ],
    outcome: "熟悉了前端三件套的协同开发流程与页面还原能力。"
  },
  "5_neural_network": {
    title: "神经网络课程项目",
    category: "Software Design",
    intro: "机器学习课程中的神经网络实践项目，涵盖数据处理、模型训练与结果可视化。",
    points: [
      "完成数据清洗、特征处理与训练集划分。",
      "搭建并训练神经网络模型，调整超参数。",
      "对训练过程与预测结果进行可视化分析。"
    ],
    outcome: "理解神经网络的基本原理与训练流程，掌握常见的数据分析工具。"
  },
  "6_DIY_Computer": {
    title: "DIY 台式机组装",
    category: "Hardware Design",
    intro: "个人 DIY 台式机的选型、组装、超频与稳定性测试全过程。",
    points: [
      "根据预算与用途完成 CPU / 主板 / 显卡等硬件选型。",
      "完成整机组装、走线与 BIOS 调试。",
      "进行超频与压力测试，验证系统稳定性。"
    ],
    outcome: "深入理解计算机硬件架构与性能调优，积累了硬件排障经验。"
  },
  "7_GIS_Map_Software": {
    title: "GIS 地图可视化软件",
    category: "Software Design",
    intro: "地理信息系统（GIS）课程项目，实现地图数据的加载、渲染与交互式可视化。",
    points: [
      "实现地图图层加载与渲染逻辑。",
      "支持缩放、平移与要素查询等交互操作。",
      "优化大数据量下的渲染性能。"
    ],
    outcome: "掌握了地理数据的处理与可视化方法，锻炼了面向对象的软件设计能力。"
  },
  "8_machine_shop": {
    title: "机械加工课程作品",
    category: "Hardware Design",
    intro: "机械加工实践课程中的加工制作作品，涵盖车、铣、钻等基础工艺。",
    points: [
      "根据图纸完成零件的加工与尺寸控制。",
      "使用车床、铣床等设备进行实际操作。",
      "完成装配与精度检验。"
    ],
    outcome: "建立了工程制造的基本认知，提升了动手实践与精度意识。"
  },
  "9_FPGA": {
    title: "FPGA 实验作品",
    category: "Hardware Design",
    intro: "基于 FPGA 的数字电路实验，使用 Verilog 完成电路设计与仿真验证。",
    points: [
      "使用 Verilog HDL 编写数字逻辑电路。",
      "完成功能仿真与时序验证。",
      "在开发板上进行下载与实测。"
    ],
    outcome: "掌握了数字逻辑设计与硬件描述语言，理解软硬件协同。"
  },
  "10_Software_植物大战僵尸": {
    title: "植物大战僵尸小游戏复刻",
    category: "Software Design",
    intro: "个人复刻的《植物大战僵尸》小游戏，实现核心玩法与关卡逻辑。",
    points: [
      "实现植物、僵尸、子弹等游戏对象的逻辑。",
      "设计资源收集与关卡推进机制。",
      "处理碰撞检测与游戏状态管理。"
    ],
    outcome: "锻炼了游戏逻辑设计、面向对象编程与资源管理能力。"
  },
  "11_SQL数据库的管理": {
    title: "SQL 航班管理系统",
    category: "Software Design",
    intro: "数据库课程项目，设计并实现航班信息管理系统的表结构与查询逻辑。",
    points: [
      "设计航班、乘客、订单等数据表及其关系。",
      "编写 SQL 完成增删改查与多表联查。",
      "优化查询语句提升数据检索效率。"
    ],
    outcome: "掌握了关系型数据库设计范式与 SQL 实际应用。"
  },
  "12_KUKA": {
    title: "KUKA 工业机器人操作与编程",
    category: "Hardware Design",
    intro: "工业机器人课程实践，学习 KUKA 机器人的示教操作与程序编写。",
    points: [
      "完成机器人示教与坐标标定。",
      "编写运动轨迹与作业程序。",
      "进行安全操作与现场调试。"
    ],
    outcome: "了解工业机器人的工作原理与编程方法，积累自动化实践经验。"
  },
  "13_新能源动力电池": {
    title: "新能源动力电池实习",
    category: "Work Experience",
    intro: "新能源动力电池相关岗位实习，参与生产流程与测试环节的工作记录。",
    points: [
      "了解动力电池的生产工艺与测试流程。",
      "协助完成数据记录与现场支持。",
      "参与团队协作与流程优化讨论。"
    ],
    outcome: "积累了新能源行业的现场经验与工程规范认知。"
  },
  "14_锦凌实习经历": {
    title: "锦凌实习经历",
    category: "Work Experience",
    intro: "在锦凌的实习经历，参与实际项目的工作记录与学习总结。",
    points: [
      "参与实际业务项目，熟悉企业工作流程。",
      "完成分配的技术任务并汇报进展。",
      "在实践中巩固专业知识与团队协作能力。"
    ],
    outcome: "完成了从校园到职场的初步过渡，提升了职业素养。"
  },
  "15_Client's_Chose_Award": {
    title: "Client's Choice Award 客户选择奖",
    category: "Award",
    intro: "获得 Client's Choice Award（客户选择奖），是对项目成果与表现的认可。",
    points: [
      "在项目中获得客户与团队的认可。",
      "体现了交付质量与协作表现。",
      "作为个人能力与成果的证明。"
    ],
    outcome: "该奖项是对过往项目表现的重要肯定。"
  },
  "06_graduate": {
    title: "毕业纪念",
    category: "Graduate",
    intro: "多伦多大学计算机工程系的毕业纪念照片，记录求学阶段的重要时刻。",
    points: [
      "多伦多大学计算机工程系 2022–2023 年级合影。",
      "记录大学生活的收官阶段。",
      "作为个人成长历程的纪念。"
    ],
    outcome: "标志着本科阶段学习生涯的圆满结束。"
  },
  "05_简历": {
    title: "个人简历",
    category: "Resume",
    intro: "个人简历（2024 年版），汇总教育背景、项目经历与技能特长。",
    points: [
      "涵盖教育背景、项目经历与技能列表。",
      "突出软硬件结合的综合能力。",
      "可根据岗位需求持续更新。"
    ],
    outcome: "用于求职与自我展示的完整资料。"
  }
};

// 从图片路径推断所属项目目录（03_experience 下的子目录，或 05_简历 / 06_graduate）
function resolveProjectKey(imgSrc) {
  const m = imgSrc.match(/03_experience\/([^/]+)\//);
  if (m) return m[1];
  if (imgSrc.indexOf('05_简历') !== -1) return '05_简历';
  if (imgSrc.indexOf('06_graduate') !== -1) return '06_graduate';
  return null;
}

// 详情页元素
const detailArticle = document.getElementById('article_project_detail');
const detailBackBtn = document.getElementById('detailBackBtn');
const detailHeroImg = document.getElementById('detailHeroImg');
const detailCategory = document.getElementById('detailCategory');
const detailTitle = document.getElementById('detailTitle');
const detailParagraphs = document.getElementById('detailParagraphs');
const portfolioArticle = document.getElementById('article_title_3');

// 隐藏所有 article，显示指定的一个
function showArticle(target) {
  const allArticles = document.querySelectorAll(
    'article[data-page], article#article_project_detail, article#article_blog_detail'
  );
  for (let i = 0; i < allArticles.length; i++) {
    allArticles[i].classList.remove('active');
  }
  if (target) target.classList.add('active');
  window.scrollTo(0, 0);
}

// 打开某个项目的详情
function openProjectDetail(imgSrc, fallbackTitle, fallbackDesc) {
  const key = resolveProjectKey(imgSrc);
  const data = (key && PROJECT_DETAILS[key]) ? PROJECT_DETAILS[key] : null;

  detailHeroImg.src = imgSrc;
  detailHeroImg.alt = fallbackTitle || 'project image';

  const title = data ? data.title : (fallbackTitle || '项目详情');
  const category = data ? data.category : '';
  const intro = data ? data.intro : (fallbackDesc || '');
  const points = data ? data.points : [];
  const outcome = data ? data.outcome : '';

  detailCategory.textContent = category;
  detailCategory.style.display = category ? 'inline-block' : 'none';
  detailTitle.textContent = title;

  // 组装图文正文
  let html = '';
  if (intro) html += '<p>' + intro + '</p>';
  if (points && points.length) {
    html += '<p><strong>主要工作：</strong></p><ul>';
    for (let i = 0; i < points.length; i++) {
      html += '<li>' + points[i] + '</li>';
    }
    html += '</ul>';
  }
  if (outcome) html += '<p><strong>成果与收获：</strong>' + outcome + '</p>';
  if (!html) html = '<p>' + (fallbackDesc || '暂无更多详情。') + '</p>';
  detailParagraphs.innerHTML = html;

  showArticle(detailArticle);

  // 记录来源，便于返回
  detailArticle.dataset.returnTo = 'article_title_3';
  // 更新 URL hash（pushState：支持浏览器前进/后退），便于分享与返回
  if (history.pushState) {
    history.pushState({ view: 'detail', key: (key || imgSrc) }, '', '#project=' + encodeURIComponent(key || imgSrc));
  } else {
    window.location.hash = '#project=' + encodeURIComponent(key || imgSrc);
  }
}

// 返回 Portfolio 列表
function backToPortfolio() {
  showArticle(portfolioArticle);
  // 高亮导航栏“文档”（Portfolio 所在页）
  const navLinks = document.querySelectorAll('[data-nav-link]');
  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.remove('active');
  }
  const portfolioNav = document.getElementById('sidebar_title_3');
  if (portfolioNav) portfolioNav.classList.add('active');

  if (history.replaceState) {
    history.replaceState({ view: 'portfolio' }, '', '#portfolio');
  }
}

// 给所有 Portfolio 卡片绑定点击 → 打开详情页
(function bindProjectCardClicks() {
  const cards = document.querySelectorAll('.project-list .project-item');
  for (let i = 0; i < cards.length; i++) {
    const a = cards[i].querySelector('a');
    if (!a) continue;
    a.style.cursor = 'pointer';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      const img = cards[i].querySelector('img');
      if (!img) return;
      const titleEl = cards[i].querySelector('.project-title');
      const descEl = cards[i].querySelector('.project-category');
      openProjectDetail(
        img.getAttribute('src'),
        titleEl ? titleEl.textContent.trim() : '',
        descEl ? descEl.textContent.trim() : ''
      );
    });
  }
})();

// 返回按钮
if (detailBackBtn) {
  detailBackBtn.addEventListener('click', backToPortfolio);
}

// 浏览器后退 / 前进时同步视图
function syncViewFromHash() {
  const h = window.location.hash || '';
  if (h.indexOf('#project=') === 0) {
    const key = decodeURIComponent(h.replace('#project=', ''));
    // 若当前不在详情页，尝试恢复
    if (!detailArticle.classList.contains('active')) {
      // 找到第一个属于该项目的卡片图片
      const cards = document.querySelectorAll('.project-list .project-item');
      for (let i = 0; i < cards.length; i++) {
        const img = cards[i].querySelector('img');
        if (img && resolveProjectKey(img.getAttribute('src')) === key) {
          const titleEl = cards[i].querySelector('.project-title');
          const descEl = cards[i].querySelector('.project-category');
          openProjectDetail(img.getAttribute('src'),
            titleEl ? titleEl.textContent.trim() : '',
            descEl ? descEl.textContent.trim() : '');
          break;
        }
      }
    }
  } else if (h.indexOf('#blog=') === 0) {
    const key = decodeURIComponent(h.replace('#blog=', ''));
    if (!blogDetailArticle.classList.contains('active')) {
      const cards = document.querySelectorAll('.blog-posts-list .blog-post-item');
      for (let i = 0; i < cards.length; i++) {
        const img = cards[i].querySelector('img');
        if (img && resolveBlogKey(img.getAttribute('src')) === key) {
          openBlogDetail(cards[i]);
          break;
        }
      }
    }
  } else if (h === '#portfolio' || h === '') {
    if (detailArticle.classList.contains('active')) {
      backToPortfolio();
    }
    if (blogDetailArticle.classList.contains('active')) {
      backToBlog();
    }
  } else if (h === '#blog') {
    if (blogDetailArticle.classList.contains('active')) {
      backToBlog();
    }
  }
}

window.addEventListener('hashchange', syncViewFromHash);
window.addEventListener('popstate', syncViewFromHash);



// ------------------------------------------------------------------
// 博客图文详情页（点击 Blog 卡片 → 进入详情；返回按钮 → 回到博客列表）
// ------------------------------------------------------------------

// 每篇博客的详细内容（自动生成的初稿，可自行修改）。
const BLOG_DETAILS = {
  "blog-1": {
    category: "Design",
    date: "2022-02-23",
    dateText: "2022 年 2 月 23 日",
    title: "Design conferences in 2022",
    intro: "回顾 2022 年值得关注的设计会议与行业趋势，分享参会见闻与学习收获。",
    points: [
      "整理年度设计会议的主题方向与热门议题。",
      "记录参会过程中的心得与灵感。",
      "总结对个人设计实践有启发的要点。"
    ],
    outcome: "通过持续关注行业会议，保持对设计趋势的敏感度。"
  },
  "blog-2": {
    category: "Design",
    date: "2022-02-23",
    dateText: "2022 年 2 月 23 日",
    title: "Best fonts every designer",
    intro: "介绍几款适合设计师日常使用的字体，兼顾可读性与美感。",
    points: [
      "对比不同字体在标题与正文中的表现。",
      "分享字体搭配与排版的基本原则。",
      "推荐免费与商用字体的获取渠道。"
    ],
    outcome: "帮助在设计实践中快速选择合适的字体方案。"
  },
  "blog-3": {
    category: "Design",
    date: "2022-02-23",
    dateText: "2022 年 2 月 23 日",
    title: "Design digest #80",
    intro: "本期设计摘要，汇总近期值得一看的设计作品与资讯。",
    points: [
      "精选优秀界面与视觉设计案例。",
      "整理可借鉴的设计手法与细节。",
      "附上相关资源链接便于深入研究。"
    ],
    outcome: "以摘要形式快速获取设计灵感。"
  },
  "blog-4": {
    category: "Design",
    date: "2022-02-23",
    dateText: "2022 年 2 月 23 日",
    title: "UI interactions of the week",
    intro: "本周精选的 UI 交互动效案例，分析其实现思路与体验价值。",
    points: [
      "收集一周内优秀的交互与动效案例。",
      "分析动效对用户体验的提升点。",
      "记录可复用的实现技巧。"
    ],
    outcome: "积累交互设计素材，提升页面动效设计能力。"
  },
  "blog-5": {
    category: "Design",
    date: "2022-02-23",
    dateText: "2022 年 2 月 23 日",
    title: "The forgotten art of spacing",
    intro: "探讨留白（spacing）在界面设计中的重要性，以及如何用好它。",
    points: [
      "说明留白对信息层级与可读性的作用。",
      "给出一套实用的间距规范思路。",
      "对比不同留白方案的视觉效果。"
    ],
    outcome: "重新认识留白的价值，让界面更呼吸、更有秩序。"
  },
  "blog-6": {
    category: "Design",
    date: "2022-02-23",
    dateText: "2022 年 2 月 23 日",
    title: "Design digest #79",
    intro: "上一期设计摘要，回顾阶段性整理的设计资源与案例。",
    points: [
      "汇总前一期精选的设计内容。",
      "标注值得反复学习的关键点。",
      "作为持续更新系列的一部分。"
    ],
    outcome: "形成持续积累的设计知识库。"
  }
};

// 从博客图片路径推断 key（blog-1 / blog-2 ...）
function resolveBlogKey(imgSrc) {
  const m = imgSrc.match(/(blog-\d+)/);
  return m ? m[1] : null;
}

// 博客详情页元素
const blogArticle = document.getElementById('article_title_4');
const blogDetailArticle = document.getElementById('article_blog_detail');
const blogDetailBackBtn = document.getElementById('blogDetailBackBtn');
const blogDetailHeroImg = document.getElementById('blogDetailHeroImg');
const blogDetailCategory = document.getElementById('blogDetailCategory');
const blogDetailDate = document.getElementById('blogDetailDate');
const blogDetailTitle = document.getElementById('blogDetailTitle');
const blogDetailParagraphs = document.getElementById('blogDetailParagraphs');

// 打开某篇博客的详情
function openBlogDetail(card) {
  const img = card.querySelector('img');
  if (!img) return;
  const imgSrc = img.getAttribute('src');
  const key = resolveBlogKey(imgSrc);
  const data = (key && BLOG_DETAILS[key]) ? BLOG_DETAILS[key] : null;

  const titleEl = card.querySelector('.blog-item-title');
  const catEl = card.querySelector('.blog-category');
  const timeEl = card.querySelector('time');

  const title = data ? data.title : (titleEl ? titleEl.textContent.trim() : '博客详情');
  const category = data ? data.category : (catEl ? catEl.textContent.trim() : '');
  const dateText = data ? data.dateText : (timeEl ? timeEl.textContent.trim() : '');

  blogDetailHeroImg.src = imgSrc;
  blogDetailHeroImg.alt = title;

  blogDetailCategory.textContent = category;
  blogDetailCategory.style.display = category ? 'inline-block' : 'none';

  blogDetailDate.textContent = dateText;
  if (data && data.date && timeEl) {
    blogDetailDate.setAttribute('datetime', data.date);
  }

  blogDetailTitle.textContent = title;

  // 组装图文正文
  const intro = data ? data.intro : '';
  const points = data ? data.points : [];
  const outcome = data ? data.outcome : '';
  let html = '';
  if (intro) html += '<p>' + intro + '</p>';
  if (points && points.length) {
    html += '<p><strong>内容要点：</strong></p><ul>';
    for (let i = 0; i < points.length; i++) html += '<li>' + points[i] + '</li>';
    html += '</ul>';
  }
  if (outcome) html += '<p><strong>总结：</strong>' + outcome + '</p>';
  if (!html) html = '<p>暂无更多详情。</p>';
  blogDetailParagraphs.innerHTML = html;

  showArticle(blogDetailArticle);

  if (history.pushState) {
    history.pushState({ view: 'blog-detail', key: (key || imgSrc) }, '', '#blog=' + encodeURIComponent(key || imgSrc));
  } else {
    window.location.hash = '#blog=' + encodeURIComponent(key || imgSrc);
  }
}

// 返回博客列表
function backToBlog() {
  showArticle(blogArticle);
  const navLinks = document.querySelectorAll('[data-nav-link]');
  for (let i = 0; i < navLinks.length; i++) navLinks[i].classList.remove('active');
  const blogNav = document.getElementById('sidebar_title_4');
  if (blogNav) blogNav.classList.add('active');

  if (history.replaceState) {
    history.replaceState({ view: 'blog' }, '', '#blog');
  }
}

// 给所有博客卡片绑定点击 → 打开详情页
(function bindBlogCardClicks() {
  const cards = document.querySelectorAll('.blog-posts-list .blog-post-item');
  for (let i = 0; i < cards.length; i++) {
    const a = cards[i].querySelector('a');
    if (!a) continue;
    a.style.cursor = 'pointer';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      openBlogDetail(cards[i]);
    });
  }
})();

// 返回按钮
if (blogDetailBackBtn) {
  blogDetailBackBtn.addEventListener('click', backToBlog);
}


// 初始加载：若 URL 带 #project=... 或 #blog=...（刷新/分享链接），直接进入对应详情页
(function initFromHash() {
  const h = window.location.hash || '';
  if (h.indexOf('#project=') === 0) {
    // 默认先把 Portfolio 显示出来，再打开详情
    if (portfolioArticle) portfolioArticle.classList.add('active');
    syncViewFromHash();
  } else if (h.indexOf('#blog=') === 0) {
    if (blogArticle) blogArticle.classList.add('active');
    syncViewFromHash();
  }
})();



// ------------------------------------------------------------------
// RESUME 区域图片放大查看（点击缩略图 → 暗色背景灯箱；返回按钮关闭）
// ------------------------------------------------------------------
const resumeLightbox = document.getElementById('resumeLightbox');
const resumeLightboxImg = document.getElementById('resumeLightboxImg');
const resumeLightboxClose = document.getElementById('resumeLightboxClose');

function openResumeLightbox(src, alt) {
  if (!resumeLightbox) return;
  resumeLightboxImg.src = src;
  resumeLightboxImg.alt = alt || '';
  resumeLightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeResumeLightbox() {
  if (!resumeLightbox) return;
  resumeLightbox.classList.remove('active');
  resumeLightboxImg.src = '';
  document.body.style.overflow = '';
}

// 给所有简历区域图片绑定点击 → 放大
(function bindResumeImageClicks() {
  const imgs = document.querySelectorAll('img[certificate-img-src]');
  for (let i = 0; i < imgs.length; i++) {
    imgs[i].style.cursor = 'zoom-in';
    imgs[i].addEventListener('click', function () {
      openResumeLightbox(this.getAttribute('src'), this.getAttribute('alt'));
    });
  }
})();

// 关闭：返回按钮 / 点击背景 / Esc
if (resumeLightboxClose) {
  resumeLightboxClose.addEventListener('click', closeResumeLightbox);
}
if (resumeLightbox) {
  resumeLightbox.addEventListener('click', function (e) {
    // 点击图片以外区域（背景）也关闭
    if (e.target === resumeLightbox) closeResumeLightbox();
  });
}
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && resumeLightbox && resumeLightbox.classList.contains('active')) {
    closeResumeLightbox();
  }
});


/* ============================================================
 * 我的理想（My Dreams）
 * 1) 想去的地方：世界地图 + 已去过城市高亮/标记 + 简介
 * 2) 想吃的美食：卡片列表
 * 3) 想参加的活动：卡片列表
 * ============================================================ */

// ---- 数据 ----

// 已去过的地点：所在省份 + 经纬度 + 简介
// 经纬度用于在中国地图上定位标记；省份用于高亮对应省份区块。
const VISITED_PLACES = [
  { key: 'shenzhen', name: '深圳', province: '广东省', lat: 22.54, lon: 114.06,
    tag: '常驻', desc: '工作与生活的城市，从华强北的电子江湖到深圳湾的日落，是一座永远在生长的年轻城市。' },
  { key: 'zhuhai', name: '珠海', province: '广东省', lat: 22.35, lon: 113.50,
    tag: '旅行', desc: '浪漫的海滨城市，情侣路与日月贝歌剧院，隔着海就能望见澳门。' },
  { key: 'dongguan', name: '东莞', province: '广东省', lat: 23.02, lon: 113.75,
    tag: '出差', desc: '因项目与库房多次往返，见识了制造业名城的另一面。' },
  { key: 'chongqing', name: '重庆', province: '重庆市', lat: 29.56, lon: 106.55,
    tag: '旅行', desc: '8D 魔幻山城，洪崖洞的夜景、长江索道与麻辣火锅让人上头。' },
  { key: 'chengdu', name: '成都', province: '四川省', lat: 30.57, lon: 104.07,
    tag: '旅行', desc: '慢生活的代表，熊猫基地、宽窄巷子和盖碗茶，巴适得很。' },
  { key: 'hongkong', name: '香港', province: '香港特别行政区', lat: 22.32, lon: 114.17,
    tag: '旅行', desc: '维港夜景与叮叮车，山顶俯瞰的灯火是这座城市的名片。' },
  { key: 'macau', name: '澳门', province: '澳门特别行政区', lat: 22.12, lon: 113.56,
    tag: '旅行', desc: '中西合璧的小城，大三巴牌坊与葡式蛋挞是必打卡。' },
  { key: 'ningde', name: '宁德', province: '福建省', lat: 26.66, lon: 119.55,
    tag: '出差', desc: '福建东北的滨海小城，三都澳与太姥山，项目之余看看山海。' },
  { key: 'ningbo', name: '宁波', province: '浙江省', lat: 29.87, lon: 121.55,
    tag: '旅行', desc: '书藏古今、港通天下，天一阁与老外滩的江风值得一逛。' },
  { key: 'shanghai', name: '上海', province: '上海市', lat: 31.23, lon: 121.47,
    tag: '旅行', desc: '外滩万国建筑与陆家嘴天际线隔江相望，最爱的还是弄堂里的烟火气。' },
  { key: 'xian', name: '西安', province: '陕西省', lat: 34.34, lon: 108.94,
    tag: '旅行', desc: '十三朝古都，兵马俑、城墙与回民街的肉夹馍，处处是历史。' },
  { key: 'qinghai', name: '青海', province: '青海省', lat: 36.62, lon: 101.78,
    tag: '旅行', desc: '青海湖的湛蓝与茶卡盐湖的天空之镜，是大西北的纯净。' },
  { key: 'xinjiang', name: '新疆', province: '新疆维吾尔自治区', lat: 43.83, lon: 87.62,
    tag: '旅行', desc: '天山南北的辽阔，喀纳斯的秋色与大盘鸡、烤包子，值得远行。' }
];

// 已去过的省份（用于地图省份高亮）
const VISITED_PROVINCES = ['广东省', '重庆市', '四川省', '香港特别行政区', '澳门特别行政区',
  '福建省', '浙江省', '上海市', '陕西省', '青海省', '新疆维吾尔自治区'];

// 想去但还没去过的地方（在地图上以暗色/虚线标记，同时列在愿望清单里）
// 含所在省份（用于在地图上定位）与经纬度。
const DREAM_WISHLIST = [
  { name: '北京', province: '北京市', lat: 39.90, lon: 116.40, note: '故宫与长城' },
  { name: '云南', province: '云南省', lat: 25.04, lon: 102.71, note: '大理洱海与香格里拉' },
  { name: '西藏', province: '西藏自治区', lat: 29.65, lon: 91.14, note: '布达拉宫与纳木错' },
  { name: '黑龙江', province: '黑龙江省', lat: 45.80, lon: 126.53, note: '哈尔滨冰雪大世界' },
  { name: '内蒙古', province: '内蒙古自治区', lat: 40.82, lon: 111.75, note: '呼伦贝尔大草原' },
  { name: '台湾', province: '台湾省', lat: 25.03, lon: 121.56, note: '环岛骑行与夜市' }
];

const DREAM_FOODS = [
  { name: '日本 · 正宗寿司', emoji: '🍣', desc: '在筑地市场吃一次当天现握的寿司。', level: '★★★★★' },
  { name: '意大利 · 那不勒斯披萨', emoji: '🍕', desc: '在发源地尝一口玛格丽特披萨。', level: '★★★★★' },
  { name: '泰国 · 冬阴功汤', emoji: '🍤', desc: '酸辣鲜香，配一碗茉莉香米饭。', level: '★★★★☆' },
  { name: '法国 · 可颂与马卡龙', emoji: '🥐', desc: '巴黎街角咖啡馆的黄油香气。', level: '★★★★☆' },
  { name: '韩国 · 韩式烤肉', emoji: '🍖', desc: '生菜包肉配大酱汤，热闹又满足。', level: '★★★★☆' },
  { name: '西班牙 · 海鲜饭', emoji: '🥘', desc: '瓦伦西亚的藏红花海鲜饭，锅底焦香。', level: '★★★★☆' }
];

const DREAM_EVENTS = [
  { name: '奥运会开幕式', emoji: '🏅', desc: '亲临现场感受五环升起的那一刻。', when: '待定' },
  { name: '世界杯决赛', emoji: '⚽', desc: '在球场里为进球一起沸腾。', when: '待定' },
  { name: '极光观测', emoji: '🌌', desc: '在冰岛/挪威的冬夜守候绿色光带。', when: '冬季' },
  { name: '一级方程式大奖赛', emoji: '🏎️', desc: '感受引擎轰鸣与进站换胎的速度美学。', when: '赛季' },
  { name: '大型音乐节', emoji: '🎸', desc: '在草坪上跟着万人合唱。', when: '夏季' },
  { name: '马拉松完赛', emoji: '🏃', desc: '跑完一场全程马拉松，拿到奖牌。', when: '备赛中' }
];

// ---- 中国地图渲染 ----
// 省级边界数据来自 assets/data/china-map.js（window.CHINA_MAP），已预投影为 SVG path。
// 去过该省 → 高亮；没去过 → 暗色。已去过/想去的地点以标记点呈现。
const CHINA_MAP_W = 1000;
const CHINA_MAP_H = 474;
// 与 china-map.js 中生成时一致的投影参数（用于把经纬度换算到同一坐标系）
const CN_LON_MIN = 73.0, CN_LON_MAX = 135.5;
const CN_LAT_MIN = 17.5, CN_LAT_MAX = 54.0;

function cnLonLatToXY(lon, lat) {
  var x = (lon - CN_LON_MIN) / (CN_LON_MAX - CN_LON_MIN) * CHINA_MAP_W;
  var y = (lat - CN_LAT_MAX) / (CN_LAT_MIN - CN_LAT_MAX) * CHINA_MAP_H;
  return { x: x, y: y };
}

function isProvinceVisited(name) {
  return VISITED_PROVINCES.indexOf(name) !== -1;
}

function buildDreamMap() {
  const mapEl = document.getElementById('dreamMap');
  if (!mapEl) return;

  const data = window.CHINA_MAP;
  if (!data || !data.provinces) {
    mapEl.innerHTML = '<p class="dream-map-error">地图数据加载失败</p>';
    return;
  }

  let svg = '<svg class="dream-map-svg" viewBox="0 0 ' + data.width + ' ' + data.height + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="中国地图">';

  // 渐变定义（已去过省份的填充）
  svg += '<defs>';
  svg += '<linearGradient id="visitedGradient" x1="0" y1="0" x2="1" y2="1">';
  svg += '<stop offset="0%" stop-color="hsl(40, 90%, 58%)"></stop>';
  svg += '<stop offset="100%" stop-color="hsl(28, 85%, 46%)"></stop>';
  svg += '</linearGradient>';
  svg += '</defs>';

  // 省份区块
  for (let i = 0; i < data.provinces.length; i++) {
    const p = data.provinces[i];
    const visited = isProvinceVisited(p.name);
    const cls = 'map-province' + (visited ? ' visited' : '');
    let dAll = '';
    for (let j = 0; j < p.d.length; j++) dAll += p.d[j];
    svg += '<path class="' + cls + '" d="' + dAll + '" data-province="' + p.name + '">';
    svg += '<title>' + p.name + (visited ? '（已去过）' : '') + '</title>';
    svg += '</path>';
  }

  // 已去过的地点：金色脉冲标记
  for (let i = 0; i < VISITED_PLACES.length; i++) {
    const p = VISITED_PLACES[i];
    const pt = cnLonLatToXY(p.lon, p.lat);
    svg += '<g class="map-marker visited-marker" data-place="' + p.key + '" tabindex="0" role="button" aria-label="' + p.name + '">';
    svg += '<circle class="marker-halo" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="9"></circle>';
    svg += '<circle class="marker-dot" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="3.5"></circle>';
    svg += '</g>';
  }

  // 想去的地方：暗色/虚线标记
  for (let i = 0; i < DREAM_WISHLIST.length; i++) {
    const p = DREAM_WISHLIST[i];
    const pt = cnLonLatToXY(p.lon, p.lat);
    svg += '<g class="map-marker wish-marker" data-wish="' + i + '" tabindex="0" role="button" aria-label="' + p.name + '">';
    svg += '<circle class="wish-ring" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="4"></circle>';
    svg += '<circle class="wish-dot" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="1.8"></circle>';
    svg += '</g>';
  }

  svg += '</svg>';
  const stage = document.getElementById('dreamMapStage') || mapEl;
  stage.innerHTML = svg;

  // 点击已去过标记 → 高亮对应卡片
  const markers = mapEl.querySelectorAll('.visited-marker');
  for (let i = 0; i < markers.length; i++) {
    markers[i].addEventListener('click', function () {
      focusDreamPlace(this.getAttribute('data-place'));
    });
    markers[i].addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        focusDreamPlace(this.getAttribute('data-place'));
      }
    });
  }
  // 点击想去标记 → 高亮愿望清单
  const wishes = mapEl.querySelectorAll('.wish-marker');
  for (let i = 0; i < wishes.length; i++) {
    wishes[i].addEventListener('click', function () {
      focusDreamPlace('wishlist');
    });
  }

  // 悬停省份 → 显示省份名称 tooltip（跟随鼠标）
  bindProvinceTooltip(mapEl);

  // 地图平移 + 缩放（滚轮缩放 / 拖动平移 / 双击或按钮重置）
  setupMapPanZoom(mapEl);
}

// 地图平移 + 缩放
function setupMapPanZoom(mapEl) {
  const stage = document.getElementById('dreamMapStage');
  const svg = stage ? stage.querySelector('.dream-map-svg') : mapEl.querySelector('.dream-map-svg');
  if (!svg) return;

  const MIN_K = 1, MAX_K = 5;
  let k = 1, tx = 0, ty = 0;      // 当前缩放与相对基准位置的位移
  let dragging = false, moved = false;
  let startX = 0, startY = 0, startTx = 0, startTy = 0;

  // 基准居中偏移（未缩放时让地图居中）
  function baseOffset() {
    const cw = mapEl.clientWidth, ch = mapEl.clientHeight;
    // SVG 元素无 offsetWidth/offsetHeight，用 clientWidth/Height（不受 transform 影响）
    const sw = svg.clientWidth || svg.getBoundingClientRect().width / k;
    const sh = svg.clientHeight || svg.getBoundingClientRect().height / k;
    return { bx: (cw - sw) / 2, by: (ch - sh) / 2, sw: sw, sh: sh };
  }

  function apply() {
    const b = baseOffset();
    svg.style.transform = 'translate(' + (b.bx + tx) + 'px,' + (b.by + ty) + 'px) scale(' + k + ')';
  }

  // 以容器内某点 (px,py) 为缩放中心
  function zoomAt(px, py, factor) {
    const nk = Math.min(MAX_K, Math.max(MIN_K, k * factor));
    if (nk === k) return;
    const b = baseOffset();
    // 图元坐标 u = (p - (b.bx + tx)) / k，缩放后保持 u 对应的屏幕点不变
    tx = px - b.bx - (px - b.bx - tx) * (nk / k);
    ty = py - b.by - (py - b.by - ty) * (nk / k);
    k = nk;
    clampPan();
    apply();
  }

  // 限制平移范围：地图比容器大时允许平移，比容器小时居中锁定
  function clampPan() {
    const b = baseOffset();
    const cw = mapEl.clientWidth, ch = mapEl.clientHeight;
    const sw = b.sw * k, sh = b.sh * k;
    let minTx, maxTx, minTy, maxTy;
    if (sw <= cw) { tx = 0; } else { minTx = cw - b.bx - sw; maxTx = -b.bx; tx = Math.max(minTx, Math.min(maxTx, tx)); }
    if (sh <= ch) { ty = 0; } else { minTy = ch - b.by - sh; maxTy = -b.by; ty = Math.max(minTy, Math.min(maxTy, ty)); }
  }

  function reset() {
    k = 1; tx = 0; ty = 0;
    apply();
  }

  function localPos(e) {
    const r = mapEl.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // 滚轮缩放
  mapEl.addEventListener('wheel', function (e) {
    e.preventDefault();
    const p = localPos(e);
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    zoomAt(p.x, p.y, factor);
  }, { passive: false });

  // 拖动平移
  mapEl.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    if (e.target.closest('.dream-map-controls')) return;
    dragging = true; moved = false;
    startX = e.clientX; startY = e.clientY;
    startTx = tx; startTy = ty;
    mapEl.classList.add('is-panning');
    try { mapEl.setPointerCapture(e.pointerId); } catch (err) {}
  });
  mapEl.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
    tx = startTx + dx;
    ty = startTy + dy;
    clampPan();
    apply();
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    mapEl.classList.remove('is-panning');
    try { mapEl.releasePointerCapture(e.pointerId); } catch (err) {}
  }
  mapEl.addEventListener('pointerup', endDrag);
  mapEl.addEventListener('pointercancel', endDrag);
  // 拖动后抑制随后的 click（避免误触省份/标记）
  mapEl.addEventListener('click', function (e) {
    if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; }
  }, true);

  // 双击重置
  mapEl.addEventListener('dblclick', function (e) {
    if (e.target.closest('.dream-map-controls')) return;
    reset();
  });

  // 控件按钮
  const controls = document.getElementById('dreamMapControls');
  if (controls) {
    controls.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-map-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-map-action');
      const cx = mapEl.clientWidth / 2, cy = mapEl.clientHeight / 2;
      if (action === 'in') zoomAt(cx, cy, 1.25);
      else if (action === 'out') zoomAt(cx, cy, 1 / 1.25);
      else reset();
    });
  }

  // 初次定位（此时栏目可能处于隐藏状态，尺寸为 0）
  apply();
  // 容器尺寸变化时重新定位（含从隐藏变为可见、窗口缩放）
  if (typeof ResizeObserver !== 'undefined') {
    let lastW = 0, lastH = 0;
    const ro = new ResizeObserver(function () {
      const w = mapEl.clientWidth, h = mapEl.clientHeight;
      if (w === 0 || h === 0) return;
      if (w === lastW && h === lastH) return;
      lastW = w; lastH = h;
      clampPan(); apply();
    });
    ro.observe(mapEl);
  }
  window.addEventListener('resize', function () { clampPan(); apply(); });
}

// 地图悬停 tooltip：省份 / 城市标记（去过）/ 想去标记 均显示信息
function bindProvinceTooltip(mapEl) {
  const tooltip = document.getElementById('mapTooltip');
  if (!tooltip) return;
  const wrap = mapEl.closest('.dream-map-wrap') || mapEl.parentElement;

  function moveTooltip(e) {
    const wr = wrap.getBoundingClientRect();
    let x = e.clientX - wr.left + 14;
    let y = e.clientY - wr.top + 14;
    // 防止超出容器右侧/底部
    const tw = tooltip.offsetWidth, th = tooltip.offsetHeight;
    if (x + tw > wr.width - 4) x = e.clientX - wr.left - tw - 14;
    if (y + th > wr.height - 4) y = e.clientY - wr.top - th - 14;
    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
  }

  // 显示/隐藏/跟随
  function showTip(e, html, variant) {
    tooltip.innerHTML = html;
    tooltip.classList.remove('is-visited', 'is-wish');
    if (variant) tooltip.classList.add(variant);
    tooltip.classList.add('active');
    tooltip.setAttribute('aria-hidden', 'false');
    moveTooltip(e);
  }
  function hideTip() {
    tooltip.classList.remove('active');
    tooltip.setAttribute('aria-hidden', 'true');
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  // 省份
  const provinces = mapEl.querySelectorAll('.map-province');
  for (let i = 0; i < provinces.length; i++) {
    const p = provinces[i];
    const name = p.getAttribute('data-province');
    const visited = p.classList.contains('visited');
    p.addEventListener('mouseenter', function (e) {
      showTip(e, escapeHtml(name) + (visited ? ' · 已去过' : ' · 未去过'), visited ? 'is-visited' : '');
    });
    p.addEventListener('mousemove', moveTooltip);
    p.addEventListener('mouseleave', hideTip);
  }

  // 去过的城市标记（金色脉冲点）：城市 · 省份 · 标签 / 小记
  const visitedMarkers = mapEl.querySelectorAll('.visited-marker');
  for (let i = 0; i < visitedMarkers.length; i++) {
    const m = visitedMarkers[i];
    const place = getVisitedPlace(m.getAttribute('data-place'));
    if (!place) continue;
    const html =
      '<span class="tip-title">' + escapeHtml(place.name) + ' · ' + escapeHtml(place.province) + '</span>' +
      (place.tag ? '<span class="tip-tag">' + escapeHtml(place.tag) + '</span>' : '') +
      (place.desc ? '<span class="tip-desc">' + escapeHtml(place.desc) + '</span>' : '');
    m.addEventListener('mouseenter', function (e) { showTip(e, html, 'is-visited'); });
    m.addEventListener('mousemove', moveTooltip);
    m.addEventListener('mouseleave', hideTip);
  }

  // 想去的标记（暗色虚线圆环）：地点 · 省份 · 备注
  const wishMarkers = mapEl.querySelectorAll('.wish-marker');
  for (let i = 0; i < wishMarkers.length; i++) {
    const m = wishMarkers[i];
    const idx = parseInt(m.getAttribute('data-wish'), 10);
    const w = DREAM_WISHLIST[idx];
    if (!w) continue;
    const html =
      '<span class="tip-title">' + escapeHtml(w.name) + ' · ' + escapeHtml(w.province) + '</span>' +
      '<span class="tip-tag">想去</span>' +
      (w.note ? '<span class="tip-desc">' + escapeHtml(w.note) + '</span>' : '');
    m.addEventListener('mouseenter', function (e) { showTip(e, html, 'is-wish'); });
    m.addEventListener('mousemove', moveTooltip);
    m.addEventListener('mouseleave', hideTip);
  }
}

// 按 key 查找去过的城市
function getVisitedPlace(key) {
  for (let i = 0; i < VISITED_PLACES.length; i++) {
    if (VISITED_PLACES[i].key === key) return VISITED_PLACES[i];
  }
  return null;
}

function focusDreamPlace(key) {
  const card = document.querySelector('.dream-place-card[data-place="' + key + '"]');
  if (!card) return;
  const cards = document.querySelectorAll('.dream-place-card');
  for (let i = 0; i < cards.length; i++) cards[i].classList.remove('highlight');
  card.classList.add('highlight');
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function buildDreamPlaces() {
  const listEl = document.getElementById('dreamPlaceList');
  if (!listEl) return;
  let html = '';
  for (let i = 0; i < VISITED_PLACES.length; i++) {
    const p = VISITED_PLACES[i];
    html += '<li class="dream-place-card" data-place="' + p.key + '">';
    html += '<div class="dream-place-top">';
    html += '<ion-icon name="location-outline"></ion-icon>';
    html += '<h4 class="dream-place-name">' + p.name + '</h4>';
    if (p.tag) html += '<span class="dream-place-tag">' + p.tag + '</span>';
    html += '</div>';
    html += '<p class="dream-place-country">' + p.province + '</p>';
    html += '<p class="dream-place-desc">' + p.desc + '</p>';
    html += '</li>';
  }
  // 愿望清单
  html += '<li class="dream-place-card wishlist-card" data-place="wishlist">';
  html += '<div class="dream-place-top"><ion-icon name="heart-outline"></ion-icon><h4 class="dream-place-name">愿望清单</h4></div>';
  html += '<p class="dream-place-country">想去但还没去过</p>';
  html += '<ul class="wishlist-inner">';
  for (let j = 0; j < DREAM_WISHLIST.length; j++) {
    html += '<li><strong>' + DREAM_WISHLIST[j].name + '</strong><span>' + DREAM_WISHLIST[j].note + '</span></li>';
  }
  html += '</ul></li>';
  listEl.innerHTML = html;
}

function buildDreamFoods() {
  const listEl = document.getElementById('dreamFoodList');
  if (!listEl) return;
  let html = '';
  for (let i = 0; i < DREAM_FOODS.length; i++) {
    const f = DREAM_FOODS[i];
    html += '<li class="dream-food-card">';
    html += '<div class="dream-food-emoji">' + f.emoji + '</div>';
    html += '<h4 class="dream-food-name">' + f.name + '</h4>';
    html += '<p class="dream-food-desc">' + f.desc + '</p>';
    html += '<div class="dream-food-level">' + f.level + '</div>';
    html += '</li>';
  }
  listEl.innerHTML = html;
}

function buildDreamEvents() {
  const listEl = document.getElementById('dreamEventList');
  if (!listEl) return;
  let html = '';
  for (let i = 0; i < DREAM_EVENTS.length; i++) {
    const ev = DREAM_EVENTS[i];
    html += '<li class="dream-event-card">';
    html += '<div class="dream-event-emoji">' + ev.emoji + '</div>';
    html += '<div class="dream-event-body">';
    html += '<div class="dream-event-head"><h4 class="dream-event-name">' + ev.name + '</h4>';
    html += '<span class="dream-event-when">' + ev.when + '</span></div>';
    html += '<p class="dream-event-desc">' + ev.desc + '</p>';
    html += '</div></li>';
  }
  listEl.innerHTML = html;
}

// 栏目折叠/展开：点击右上角按钮切换，折叠后仅保留图标+标题+描述
function bindDreamSectionToggle() {
  const toggles = document.querySelectorAll('.dream-section-toggle');
  for (let i = 0; i < toggles.length; i++) {
    toggles[i].addEventListener('click', function () {
      const section = this.closest('.dream-section');
      if (!section) return;
      const collapsed = section.classList.toggle('is-collapsed');
      this.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      // 折叠时若焦点在按钮上，滚动位置可能跳动，保持稳定即可
    });
  }
}

// 初始化「我的理想」内容（一次性构建，DOM 已就绪）
buildDreamMap();
buildDreamPlaces();
buildDreamFoods();
buildDreamEvents();
bindDreamSectionToggle();
