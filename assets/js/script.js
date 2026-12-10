/* ============================================================================
 * 站点渲染与交互 / Site renderer & interactions
 * ----------------------------------------------------------------------------
 * 所有可见文案都来自 assets/data/site-text.js，这里只负责“把文案放到页面上”
 * 以及主题、导航、图片灯箱、地图等交互。
 * Every piece of copy comes from assets/data/site-text.js; this file only
 * renders it and wires up theme, navigation, lightboxes and the map.
 * ========================================================================== */
(function () {
  'use strict';

  var TEXT = window.SITE_TEXT;
  if (!TEXT) return;

  var LANGS = ['zh', 'en'];
  var LANG_KEY = 'site-lang';
  var MAP_W = 1000;
  var MAP_H = 474;
  var CN_LON_MIN = 73.0;
  var CN_LON_MAX = 135.5;
  var CN_LAT_MIN = 17.5;
  var CN_LAT_MAX = 54.0;

  var state = {
    lang: resolveLang(),
    page: 'about',
    filter: 'all',
    detail: null
  };
  var L = TEXT[state.lang] || TEXT.zh;
  var shared = TEXT.shared;

  /* ------------------------------------------------------------------ *
   * 小工具 / helpers
   * ------------------------------------------------------------------ */

  function $(id) { return document.getElementById(id); }

  function resolveLang() {
    var param = null;
    try {
      param = new URLSearchParams(window.location.search).get('lang');
    } catch (e) {}
    if (LANGS.indexOf(param) !== -1) return param;

    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || '').toLowerCase();
    return nav.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function get(obj, path) {
    var parts = String(path).split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return null;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function attr(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function provinceLabel(name) {
    var table = L.provinces || {};
    return table[name] || name;
  }

  /* ------------------------------------------------------------------ *
   * 静态文案 / static copy ([data-i18n], [data-i18n-html], [data-i18n-attrs])
   * ------------------------------------------------------------------ */

  function applyStatic() {
    document.title = L.meta.title;
    document.documentElement.lang = L.htmlLang;
    document.documentElement.setAttribute('data-lang', state.lang);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var value = get(L, nodes[i].getAttribute('data-i18n'));
      nodes[i].textContent = value == null ? '' : value;
    }

    nodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < nodes.length; j++) {
      var html = get(L, nodes[j].getAttribute('data-i18n-html'));
      nodes[j].innerHTML = html == null ? '' : html;
    }

    nodes = document.querySelectorAll('[data-i18n-attrs]');
    for (var k = 0; k < nodes.length; k++) {
      var pairs = nodes[k].getAttribute('data-i18n-attrs').split(',');
      for (var p = 0; p < pairs.length; p++) {
        var idx = pairs[p].indexOf(':');
        if (idx === -1) continue;
        var name = pairs[p].slice(0, idx).trim();
        var key = pairs[p].slice(idx + 1).trim();
        var v = get(L, key);
        if (v != null && name) nodes[k].setAttribute(name, v);
      }
    }
  }

  /* ------------------------------------------------------------------ *
   * 侧栏 / sidebar
   * ------------------------------------------------------------------ */

  function renderContacts() {
    var p = L.profile;
    var html = '';

    html += '<li class="contact-item">' +
      '<div class="icon-box"><ion-icon name="mail-outline"></ion-icon></div>' +
      '<div class="contact-info">' +
      '<p class="contact-title">' + esc(p.email) + '</p>' +
      (p.emails || []).map(function (mail) {
        return '<a href="' + attr(mail.href) + '" class="contact-link">' + esc(mail.text) + '</a>';
      }).join('') +
      '</div></li>';

    html += '<li class="contact-item">' +
      '<div class="icon-box"><ion-icon name="phone-portrait-outline"></ion-icon></div>' +
      '<div class="contact-info">' +
      '<p class="contact-title">' + esc(p.phone) + '</p>' +
      '<a href="' + attr(p.phoneNumber.href) + '" class="contact-link">' + esc(p.phoneNumber.text) + '</a>' +
      '</div></li>';

    html += '<li class="contact-item">' +
      '<div class="icon-box"><ion-icon name="calendar-outline"></ion-icon></div>' +
      '<div class="contact-info">' +
      '<p class="contact-title">' + esc(p.birthday) + '</p>' +
      '<time datetime="1999-11">' + esc(p.birthdayValue) + '</time>' +
      '</div></li>';

    html += '<li class="contact-item">' +
      '<div class="icon-box"><ion-icon name="location-outline"></ion-icon></div>' +
      '<div class="contact-info">' +
      '<p class="contact-title">' + esc(p.location) + '</p>' +
      '<address>' + esc(p.address) + '</address>' +
      '</div></li>';

    $('contactsList').innerHTML = html;
  }

  /* ------------------------------------------------------------------ *
   * 导航 / navbar
   * ------------------------------------------------------------------ */

  function activePageKey() {
    var current = document.querySelector('article[data-page].active');
    if (current) return current.getAttribute('data-page');
    if (document.getElementById('article_project_detail') &&
        document.getElementById('article_project_detail').classList.contains('active')) {
      return 'portfolio';
    }
    if (document.getElementById('article_blog_detail') &&
        document.getElementById('article_blog_detail').classList.contains('active')) {
      return 'blog';
    }
    return state.page || 'about';
  }

  function setActiveNav(pageKey) {
    var links = document.querySelectorAll('[data-nav-link]');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('active', links[i].getAttribute('data-page') === pageKey);
    }
  }

  function renderNav() {
    var current = activePageKey();
    $('navbarList').innerHTML = (L.nav || []).map(function (item) {
      return '<li class="navbar-item">' +
        '<button class="navbar-link' + (item.page === current ? ' active' : '') + '" ' +
        'data-nav-link data-page="' + attr(item.page) + '">' + esc(item.label) + '</button>' +
        '</li>';
    }).join('');
  }

  /* ------------------------------------------------------------------ *
   * 关于 / about
   * ------------------------------------------------------------------ */

  function renderAbout() {
    var a = L.about;

    $('aboutText').innerHTML = (a.paragraphs || []).map(function (p) {
      return '<p>' + p + '</p>';
    }).join('');

    $('aboutServices').innerHTML =
      '<h3 class="h3 service-title">' + esc(a.servicesTitle) + '</h3>' +
      '<ul class="service-list">' +
      (a.services || []).map(function (s) {
        return '<li class="service-item">' +
          '<div class="service-icon-box"><img src="' + attr(s.icon) + '" alt="' + attr(s.alt) + '" width="40"></div>' +
          '<div class="service-content-box">' +
          '<h4 class="h4 service-item-title">' + esc(s.title) + '</h4>' +
          (s.lines || []).map(function (line) {
            return '<p class="service-item-text">' + esc(line) + '</p>';
          }).join('') +
          '</div></li>';
      }).join('') +
      '</ul>';

    $('aboutClubs').innerHTML =
      '<h3 class="h3 testimonials-title">' + esc(a.clubsTitle) + '</h3>' +
      '<ul class="testimonials-list has-scrollbar">' +
      (a.clubs || []).map(function (c) {
        return '<li class="testimonials-item">' +
          '<div class="content-card" data-testimonials-item>' +
          '<figure class="testimonials-avatar-box">' +
          '<img src="' + attr(c.logo) + '" alt="' + attr(c.alt) + '" width="60" data-testimonials-avatar>' +
          '</figure>' +
          '<h4 class="h4 testimonials-item-title" data-testimonials-title>' + esc(c.title) + '</h4>' +
          '<div class="testimonials-text" data-testimonials-text>' +
          '<p>' + esc(c.body) + '</p>' +
          (c.image ? '<img src="' + attr(c.image) + '" alt="' + attr(c.imageAlt) + '" class="club_image" mainpage-club-image>' : '') +
          '</div></div></li>';
      }).join('') +
      '</ul>';

    $('aboutWork').innerHTML =
      '<h3 class="h3 testimonials-title">' + esc(a.workTitle) + '</h3>' +
      '<ul class="testimonials-list has-scrollbar">' +
      (a.work || []).map(function (w) {
        return '<li class="testimonials-item">' +
          '<div class="content-card" data-testimonials-item>' +
          '<figure class="testimonials-avatar-box">' +
          '<img src="' + attr(w.logo) + '" alt="' + attr(w.alt) + '" width="60" data-testimonials-avatar>' +
          '</figure>' +
          '<h4 class="h4 testimonials-item-title" data-testimonials-title>' + esc(w.title) + '</h4>' +
          '<div class="testimonials-text" data-testimonials-text><p>' + w.body + '</p></div>' +
          '</div></li>';
      }).join('') +
      '</ul>';

    $('aboutCertificates').innerHTML =
      '<h3 class="h3 clients-title">' + esc(a.certificatesTitle) + '</h3>' +
      '<ul class="clients-list has-scrollbar">' +
      (shared.certificates || []).map(function (src) {
        return '<li image_show_up class="clients-item">' +
          '<img src="' + attr(src) + '" width="50" alt="' + attr(L.ui.certificateAlt) + '">' +
          '</li>';
      }).join('') +
      '</ul>';
  }

  /* ------------------------------------------------------------------ *
   * 简历 / resume
   * ------------------------------------------------------------------ */

  function renderResume() {
    var html = (L.resume.sections || []).map(function (section) {
      var items = (section.items || []).map(function (item) {
        var heading = item.href
          ? '<a href="' + attr(item.href) + '" target="_blank" rel="noopener">' + esc(item.title) + '</a>'
          : esc(item.title);
        var right = item.right || item.org;
        var headingHtml;

        if (right) {
          headingHtml = heading + '<p class="text-right">' + esc(right) + '</p>';
        } else if (!item.period) {
          headingHtml = '<p>' + heading + '</p>';
        } else {
          headingHtml = heading;
        }

        return '<li class="timeline-item">' +
          '<h4 class="h4 timeline-item-title">' + headingHtml + '</h4>' +
          (item.period ? '<span class="text-right">' + esc(item.period) + '</span>' : '') +
          '<p class="timeline-text">' + item.body + '</p>' +
          (item.gallery && item.gallery.length
            ? '<section class="clients"><ul class="clients-list has-scrollbar">' +
              item.gallery.map(function (src) {
                return '<li class="clients-item">' +
                  '<img certificate-img-src src="' + attr(src) + '" width="50" alt="' + attr(L.ui.thumbnailAlt) + '">' +
                  '</li>';
              }).join('') +
              '</ul></section>'
            : '') +
          '</li>';
      }).join('');

      return '<section class="timeline">' +
        '<div class="title-wrapper">' +
        '<div class="icon-box"><ion-icon name="' + attr(section.icon) + '"></ion-icon></div>' +
        '<h3 class="h3">' + esc(section.title) + '</h3>' +
        '</div>' +
        '<ol class="timeline-list">' + items + '</ol>' +
        '</section>';
    }).join('');

    $('resumeSections').innerHTML = html;
  }

  /* ------------------------------------------------------------------ *
   * 作品集 / portfolio
   * ------------------------------------------------------------------ */

  function categoryKeys() {
    return Object.keys(L.portfolio.categories || {});
  }

  function renderPortfolio() {
    var p = L.portfolio;
    var keys = categoryKeys();

    if (keys.indexOf(state.filter) === -1) state.filter = 'all';

    $('filterList').innerHTML = keys.map(function (id) {
      return '<li class="filter-item">' +
        '<button class="' + (id === state.filter ? 'active' : '') + '" data-filter-btn data-value="' + attr(id) + '">' +
        esc(p.categories[id]) + '</button></li>';
    }).join('');

    $('selectList').innerHTML = keys.map(function (id) {
      return '<li class="select-item">' +
        '<button data-select-item data-value="' + attr(id) + '">' + esc(p.categories[id]) + '</button></li>';
    }).join('');

    $('selectValue').textContent = p.categories[state.filter];

    $('projectList').innerHTML = (shared.portfolioItems || []).map(function (item) {
      var title = p.titles[item.title] || '';
      var caption = p.captions[item.caption] || '';
      var visible = state.filter === 'all' || item.cat === state.filter;
      return '<li class="project-item' + (visible ? '  active' : '') + '" data-filter-item data-category="' + attr(item.cat) + '">' +
        '<a>' +
        '<figure image_show_up class="project-img">' +
        '<div class="project-item-icon-box"><ion-icon name="eye-outline"></ion-icon></div>' +
        '<img src="' + attr(item.src) + '" alt="' + attr(title) + '" loading="lazy">' +
        '</figure>' +
        '<h3 class="project-title">' + esc(title) + '</h3>' +
        '<p class="project-category">' + esc(caption) + '</p>' +
        '</a></li>';
    }).join('');
  }

  function filterPortfolio(value) {
    state.filter = value;
    var p = L.portfolio;
    if (p.categories[value] == null) return;

    $('selectValue').textContent = p.categories[value];

    var items = document.querySelectorAll('#projectList .project-item');
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle('active', value === 'all' || items[i].getAttribute('data-category') === value);
    }

    var buttons = document.querySelectorAll('#filterList [data-filter-btn]');
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].classList.toggle('active', buttons[j].getAttribute('data-value') === value);
    }
  }

  /* ------------------------------------------------------------------ *
   * 博客 / blog
   * ------------------------------------------------------------------ */

  function renderBlog() {
    $('blogList').innerHTML = (shared.blogPosts || []).map(function (meta) {
      var post = (L.blog.posts || {})[meta.key] || {};
      return '<li class="blog-post-item">' +
        '<a href="#">' +
        '<figure class="blog-banner-box">' +
        '<img src="' + attr(meta.img) + '" alt="' + attr(post.title) + '" loading="lazy">' +
        '</figure>' +
        '<div class="blog-content">' +
        '<div class="blog-meta">' +
        '<p class="blog-category">' + esc(post.category) + '</p>' +
        '<span class="dot"></span>' +
        '<time datetime="' + attr(meta.date) + '">' + esc(post.dateText) + '</time>' +
        '</div>' +
        '<h3 class="h3 blog-item-title">' + esc(post.title) + '</h3>' +
        '<p class="blog-text">' + esc(post.excerpt) + '</p>' +
        '</div></a></li>';
    }).join('');
  }

  /* ------------------------------------------------------------------ *
   * 我的理想 / dreams
   * ------------------------------------------------------------------ */

  function renderDreams() {
    var d = L.dreams;

    $('dreamMapLegend').innerHTML =
      '<span class="legend-item"><i class="legend-dot visited"></i>' + esc(L.ui.legendVisited) + '</span>' +
      '<span class="legend-item"><i class="legend-dot not-visited"></i>' + esc(L.ui.legendNotVisited) + '</span>' +
      '<span class="legend-item"><i class="legend-dot wish"></i>' + esc(L.ui.legendWish) + '</span>';

    var placesHtml = (shared.dreamPlaces || []).map(function (place) {
      var info = (d.places || {})[place.key] || {};
      return '<li class="dream-place-card" data-place="' + attr(place.key) + '">' +
        '<div class="dream-place-top">' +
        '<ion-icon name="location-outline"></ion-icon>' +
        '<h4 class="dream-place-name">' + esc(info.name || place.key) + '</h4>' +
        (info.tag ? '<span class="dream-place-tag">' + esc(info.tag) + '</span>' : '') +
        '</div>' +
        '<p class="dream-place-country">' + esc(provinceLabel(place.province)) + '</p>' +
        '<p class="dream-place-desc">' + esc(info.desc || '') + '</p>' +
        '</li>';
    }).join('');

    placesHtml += '<li class="dream-place-card wishlist-card" data-place="wishlist">' +
      '<div class="dream-place-top"><ion-icon name="heart-outline"></ion-icon>' +
      '<h4 class="dream-place-name">' + esc(d.wishes.title) + '</h4></div>' +
      '<p class="dream-place-country">' + esc(d.wishes.sub) + '</p>' +
      '<ul class="wishlist-inner">' +
      (shared.dreamWishes || []).map(function (wish) {
        var info = (d.wishes || {})[wish.key] || {};
        return '<li><strong>' + esc(info.name || wish.key) + '</strong><span>' + esc(info.note || '') + '</span></li>';
      }).join('') +
      '</ul></li>';

    $('dreamPlaceList').innerHTML = placesHtml;

    $('dreamFoodList').innerHTML = ((d.foods || {}).items || []).map(function (food) {
      return '<li class="dream-food-card">' +
        '<div class="dream-food-emoji">' + food.emoji + '</div>' +
        '<h4 class="dream-food-name">' + esc(food.name) + '</h4>' +
        '<p class="dream-food-desc">' + esc(food.desc) + '</p>' +
        '<div class="dream-food-level">' + esc(food.level) + '</div>' +
        '</li>';
    }).join('');

    $('dreamEventList').innerHTML = ((d.events || {}).items || []).map(function (ev) {
      return '<li class="dream-event-card">' +
        '<div class="dream-event-emoji">' + ev.emoji + '</div>' +
        '<div class="dream-event-body">' +
        '<div class="dream-event-head"><h4 class="dream-event-name">' + esc(ev.name) + '</h4>' +
        '<span class="dream-event-when">' + esc(ev.when) + '</span></div>' +
        '<p class="dream-event-desc">' + esc(ev.desc) + '</p>' +
        '</div></li>';
    }).join('');

    buildDreamMap();
  }

  function cnLonLatToXY(lon, lat) {
    var x = (lon - CN_LON_MIN) / (CN_LON_MAX - CN_LON_MIN) * MAP_W;
    var y = (lat - CN_LAT_MAX) / (CN_LAT_MIN - CN_LAT_MAX) * MAP_H;
    return { x: x, y: y };
  }

  function visitedProvinceNames() {
    var names = [];
    (shared.dreamPlaces || []).forEach(function (p) {
      if (names.indexOf(p.province) === -1) names.push(p.province);
    });
    return names;
  }

  function buildDreamMap() {
    var mapEl = $('dreamMap');
    var stage = $('dreamMapStage');
    if (!mapEl || !stage) return;

    var data = window.CHINA_MAP;
    if (!data || !data.provinces) {
      stage.innerHTML = '<p class="dream-map-error">' + esc(L.ui.mapError) + '</p>';
      return;
    }

    var visited = visitedProvinceNames();
    var svg = '<svg class="dream-map-svg" viewBox="0 0 ' + data.width + ' ' + data.height + '" ' +
      'preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + attr(L.ui.mapTitle) + '">';

    svg += '<defs><linearGradient id="visitedGradient" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="hsl(40, 90%, 58%)"></stop>' +
      '<stop offset="100%" stop-color="hsl(28, 85%, 46%)"></stop>' +
      '</linearGradient></defs>';

    for (var i = 0; i < data.provinces.length; i++) {
      var p = data.provinces[i];
      var isVisited = visited.indexOf(p.name) !== -1;
      var cls = 'map-province' + (isVisited ? ' visited' : '');
      var dAll = '';
      for (var j = 0; j < p.d.length; j++) dAll += p.d[j];
      svg += '<path class="' + cls + '" d="' + dAll + '" data-province="' + attr(p.name) + '">' +
        '<title>' + esc(provinceLabel(p.name)) + ' · ' +
        esc(isVisited ? L.ui.visited : L.ui.notVisited) + '</title></path>';
    }

    for (var m = 0; m < shared.dreamPlaces.length; m++) {
      var place = shared.dreamPlaces[m];
      var info = (L.dreams.places || {})[place.key] || {};
      var pt = cnLonLatToXY(place.lon, place.lat);
      svg += '<g class="map-marker visited-marker" data-place="' + attr(place.key) + '" tabindex="0" role="button" ' +
        'aria-label="' + attr(info.name || place.key) + '">' +
        '<circle class="marker-halo" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="9"></circle>' +
        '<circle class="marker-dot" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="3.5"></circle>' +
        '</g>';
    }

    for (var w = 0; w < shared.dreamWishes.length; w++) {
      var wish = shared.dreamWishes[w];
      var wishInfo = (L.dreams.wishes || {})[wish.key] || {};
      var wpt = cnLonLatToXY(wish.lon, wish.lat);
      svg += '<g class="map-marker wish-marker" data-wish="' + w + '" tabindex="0" role="button" ' +
        'aria-label="' + attr(wishInfo.name || wish.key) + '">' +
        '<circle class="wish-ring" cx="' + wpt.x.toFixed(1) + '" cy="' + wpt.y.toFixed(1) + '" r="4"></circle>' +
        '<circle class="wish-dot" cx="' + wpt.x.toFixed(1) + '" cy="' + wpt.y.toFixed(1) + '" r="1.8"></circle>' +
        '</g>';
    }

    svg += '</svg>';
    stage.innerHTML = svg;

    bindDreamMapEvents(mapEl);
    setupMapPanZoom(mapEl);
  }

  function bindDreamMapEvents(mapEl) {
    var markers = mapEl.querySelectorAll('.visited-marker');
    for (var i = 0; i < markers.length; i++) {
      (function (marker) {
        marker.addEventListener('click', function () {
          focusDreamPlace(marker.getAttribute('data-place'));
        });
        marker.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            focusDreamPlace(marker.getAttribute('data-place'));
          }
        });
      })(markers[i]);
    }

    var wishes = mapEl.querySelectorAll('.wish-marker');
    for (var j = 0; j < wishes.length; j++) {
      wishes[j].addEventListener('click', function () { focusDreamPlace('wishlist'); });
    }

    bindProvinceTooltip(mapEl);
  }

  function setupMapPanZoom(mapEl) {
    if (mapEl.__mapPanzoom) {
      mapEl.__mapPanzoom.apply();
      return;
    }
    mapEl.setAttribute('data-panzoom', '1');

    var MIN_K = 1;
    var MAX_K = 5;
    var k = 1;
    var tx = 0;
    var ty = 0;
    var dragging = false;
    var moved = false;
    var startX = 0;
    var startY = 0;
    var startTx = 0;
    var startTy = 0;

    function svgEl() {
      var stage = $('dreamMapStage');
      return stage ? stage.querySelector('.dream-map-svg') : null;
    }

    function baseOffset() {
      var svg = svgEl();
      var cw = mapEl.clientWidth;
      var ch = mapEl.clientHeight;
      var sw = svg ? (svg.clientWidth || 0) : 0;
      var sh = svg ? (svg.clientHeight || 0) : 0;
      return { bx: (cw - sw) / 2, by: (ch - sh) / 2, sw: sw, sh: sh };
    }

    function apply() {
      var svg = svgEl();
      if (!svg) return;
      var b = baseOffset();
      svg.style.transform = 'translate(' + (b.bx + tx) + 'px,' + (b.by + ty) + 'px) scale(' + k + ')';
    }

    function zoomAt(px, py, factor) {
      var nk = Math.min(MAX_K, Math.max(MIN_K, k * factor));
      if (nk === k) return;
      var b = baseOffset();
      tx = px - b.bx - (px - b.bx - tx) * (nk / k);
      ty = py - b.by - (py - b.by - ty) * (nk / k);
      k = nk;
      clampPan();
      apply();
    }

    function clampPan() {
      var b = baseOffset();
      var cw = mapEl.clientWidth;
      var ch = mapEl.clientHeight;
      var sw = b.sw * k;
      var sh = b.sh * k;
      if (sw <= cw) {
        tx = 0;
      } else {
        tx = Math.max(cw - b.bx - sw, Math.min(-b.bx, tx));
      }
      if (sh <= ch) {
        ty = 0;
      } else {
        ty = Math.max(ch - b.by - sh, Math.min(-b.by, ty));
      }
    }

    function reset() {
      k = 1;
      tx = 0;
      ty = 0;
      apply();
    }

    function localPos(e) {
      var r = mapEl.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    mapEl.addEventListener('wheel', function (e) {
      e.preventDefault();
      var p = localPos(e);
      zoomAt(p.x, p.y, e.deltaY < 0 ? 1.15 : 1 / 1.15);
    }, { passive: false });

    mapEl.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      if (e.target.closest('.dream-map-controls')) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      startTx = tx;
      startTy = ty;
      mapEl.classList.add('is-panning');
      try { mapEl.setPointerCapture(e.pointerId); } catch (err) {}
    });

    mapEl.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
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

    mapEl.addEventListener('click', function (e) {
      if (moved) {
        e.stopPropagation();
        e.preventDefault();
        moved = false;
      }
    }, true);

    mapEl.addEventListener('dblclick', function (e) {
      if (e.target.closest('.dream-map-controls')) return;
      reset();
    });

    var controls = $('dreamMapControls');
    if (controls) {
      controls.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-map-action]');
        if (!btn) return;
        var action = btn.getAttribute('data-map-action');
        var cx = mapEl.clientWidth / 2;
        var cy = mapEl.clientHeight / 2;
        if (action === 'in') zoomAt(cx, cy, 1.25);
        else if (action === 'out') zoomAt(cx, cy, 1 / 1.25);
        else reset();
      });
    }

    apply();
    mapEl.__mapPanzoom = { apply: apply };

    if (typeof ResizeObserver !== 'undefined') {
      var lastW = 0;
      var lastH = 0;
      var ro = new ResizeObserver(function () {
        var w = mapEl.clientWidth;
        var h = mapEl.clientHeight;
        if (w === 0 || h === 0) return;
        if (w === lastW && h === lastH) return;
        lastW = w;
        lastH = h;
        clampPan();
        apply();
      });
      ro.observe(mapEl);
    }

    window.addEventListener('resize', function () {
      clampPan();
      apply();
    });
  }

  function bindProvinceTooltip(mapEl) {
    var tooltip = $('mapTooltip');
    if (!tooltip) return;
    var wrap = mapEl.closest('.dream-map-wrap') || mapEl.parentElement;

    function moveTooltip(e) {
      var wr = wrap.getBoundingClientRect();
      var x = e.clientX - wr.left + 14;
      var y = e.clientY - wr.top + 14;
      var tw = tooltip.offsetWidth;
      var th = tooltip.offsetHeight;
      if (x + tw > wr.width - 4) x = e.clientX - wr.left - tw - 14;
      if (y + th > wr.height - 4) y = e.clientY - wr.top - th - 14;
      tooltip.style.left = x + 'px';
      tooltip.style.top = y + 'px';
    }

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

    function placeHtml(name, province, tag, desc) {
      return '<span class="tip-title">' + esc(name) + ' · ' + esc(province) + '</span>' +
        (tag ? '<span class="tip-tag">' + esc(tag) + '</span>' : '') +
        (desc ? '<span class="tip-desc">' + esc(desc) + '</span>' : '');
    }

    var provinces = mapEl.querySelectorAll('.map-province');
    for (var i = 0; i < provinces.length; i++) {
      (function (node) {
        var cnName = node.getAttribute('data-province');
        var isVisited = node.classList.contains('visited');
        node.addEventListener('mouseenter', function (e) {
          showTip(e, esc(provinceLabel(cnName)) + ' · ' + esc(L.ui.visited === '' ? '' : (isVisited ? L.ui.visited : L.ui.notVisited)),
            isVisited ? 'is-visited' : '');
        });
        node.addEventListener('mousemove', moveTooltip);
        node.addEventListener('mouseleave', hideTip);
      })(provinces[i]);
    }

    var visitedMarkers = mapEl.querySelectorAll('.visited-marker');
    for (var j = 0; j < visitedMarkers.length; j++) {
      (function (marker) {
        var key = marker.getAttribute('data-place');
        marker.addEventListener('mouseenter', function (e) {
          var place = null;
          for (var n = 0; n < shared.dreamPlaces.length; n++) {
            if (shared.dreamPlaces[n].key === key) place = shared.dreamPlaces[n];
          }
          var info = (L.dreams.places || {})[key] || {};
          if (!place) return;
          showTip(e, placeHtml(info.name || key, provinceLabel(place.province), info.tag, info.desc), 'is-visited');
        });
        marker.addEventListener('mousemove', moveTooltip);
        marker.addEventListener('mouseleave', hideTip);
      })(visitedMarkers[j]);
    }

    var wishMarkers = mapEl.querySelectorAll('.wish-marker');
    for (var w = 0; w < wishMarkers.length; w++) {
      (function (marker) {
        var idx = parseInt(marker.getAttribute('data-wish'), 10);
        var wish = shared.dreamWishes[idx];
        if (!wish) return;
        marker.addEventListener('mouseenter', function (e) {
          var info = (L.dreams.wishes || {})[wish.key] || {};
          showTip(e, placeHtml(info.name || wish.key, provinceLabel(wish.province), L.ui.wishTag, info.note), 'is-wish');
        });
        marker.addEventListener('mousemove', moveTooltip);
        marker.addEventListener('mouseleave', hideTip);
      })(wishMarkers[w]);
    }
  }

  function focusDreamPlace(key) {
    var card = document.querySelector('.dream-place-card[data-place="' + key + '"]');
    if (!card) return;
    var cards = document.querySelectorAll('.dream-place-card');
    for (var i = 0; i < cards.length; i++) cards[i].classList.remove('highlight');
    card.classList.add('highlight');
    if (card.scrollIntoView) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ------------------------------------------------------------------ *
   * 页面切换 / page switching
   * ------------------------------------------------------------------ */

  function showArticle(target) {
    var articles = document.querySelectorAll('article');
    for (var i = 0; i < articles.length; i++) articles[i].classList.remove('active');
    if (target) target.classList.add('active');
    window.scrollTo(0, 0);
  }

  function showPage(pageKey, updateHash) {
    var target = document.querySelector('article[data-page="' + pageKey + '"]');
    if (!target) return;
    state.detail = null;
    state.page = pageKey;
    showArticle(target);
    setActiveNav(pageKey);
    if (updateHash !== false && window.history && window.history.replaceState) {
      window.history.replaceState({ page: pageKey }, '', '#' + pageKey);
    }
  }

  /* ------------------------------------------------------------------ *
   * 项目详情 / project detail
   * ------------------------------------------------------------------ */

  function resolveProjectKey(imgSrc) {
    var m = String(imgSrc).match(/03_experience\/([^/]+)\//);
    if (m) return m[1];
    if (String(imgSrc).indexOf('05_简历') !== -1) return '05_简历';
    if (String(imgSrc).indexOf('06_graduate') !== -1) return '06_graduate';
    return null;
  }

  function projectParagraphs(data, fallbackDesc) {
    var html = '';
    if (!data) return '<p>' + esc(fallbackDesc || L.ui.noDetail) + '</p>';
    if (data.intro) html += '<p>' + data.intro + '</p>';
    if (data.points && data.points.length) {
      html += '<p><strong>' + esc(L.ui.detailWork) + '</strong></p><ul>';
      data.points.forEach(function (point) { html += '<li>' + esc(point) + '</li>'; });
      html += '</ul>';
    }
    if (data.outcome) html += '<p><strong>' + esc(L.ui.detailOutcome) + '</strong> ' + esc(data.outcome) + '</p>';
    return html || '<p>' + esc(fallbackDesc || L.ui.noDetail) + '</p>';
  }

  function renderProjectDetail(detail) {
    var data = detail.key ? (L.portfolio.projects || {})[detail.key] : null;
    var title = data ? data.title : (detail.fallbackTitle || L.ui.projectFallback);
    var category = data ? (L.portfolio.categories[data.category] || '') : (detail.category || '');

    var hero = $('detailHeroImg');
    if (hero) {
      hero.src = detail.imgSrc;
      hero.alt = title;
    }

    var badge = $('detailCategory');
    if (badge) {
      badge.textContent = category;
      badge.style.display = category ? 'inline-block' : 'none';
    }

    $('detailTitle').textContent = title;
    $('detailParagraphs').innerHTML = projectParagraphs(data, detail.fallbackDesc);
  }

  function openProjectDetail(imgSrc, fallbackTitle, category, push) {
    var key = resolveProjectKey(imgSrc);
    state.detail = {
      type: 'project',
      key: key,
      imgSrc: imgSrc,
      fallbackTitle: fallbackTitle || '',
      category: category || '',
      fallbackDesc: ''
    };
    renderProjectDetail(state.detail);
    showArticle($('article_project_detail'));
    setActiveNav('portfolio');
    if (push !== false) {
      pushHash('#project=' + encodeURIComponent(key || imgSrc));
    }
  }

  function openProjectByKey(key) {
    for (var i = 0; i < shared.portfolioItems.length; i++) {
      var item = shared.portfolioItems[i];
      if (resolveProjectKey(item.src) === key || item.src === key) {
        var title = (L.portfolio.titles || {})[item.title] || '';
        openProjectDetail(item.src, title, L.portfolio.categories[item.cat] || '', false);
        return true;
      }
    }
    return false;
  }

  function backToPortfolio() {
    state.detail = null;
    state.page = 'portfolio';
    showArticle($('article_title_3'));
    setActiveNav('portfolio');
    if (window.history && window.history.replaceState) {
      window.history.replaceState({ page: 'portfolio' }, '', '#portfolio');
    }
  }

  /* ------------------------------------------------------------------ *
   * 博客详情 / blog detail
   * ------------------------------------------------------------------ */

  function blogParagraphs(data) {
    if (!data) return '<p>' + esc(L.ui.noDetail) + '</p>';
    var html = '';
    if (data.intro) html += '<p>' + esc(data.intro) + '</p>';
    if (data.points && data.points.length) {
      html += '<p><strong>' + esc(L.ui.detailPoints) + '</strong></p><ul>';
      data.points.forEach(function (point) { html += '<li>' + esc(point) + '</li>'; });
      html += '</ul>';
    }
    if (data.outcome) html += '<p><strong>' + esc(L.ui.detailSummary) + '</strong> ' + esc(data.outcome) + '</p>';
    if (data.link && data.link.href) {
      html += '<p class="detail-cta-wrap"><a class="detail-cta" href="' + attr(data.link.href) +
        '" target="_blank" rel="noopener">' + esc(data.link.label) + '</a></p>';
    }
    return html || '<p>' + esc(L.ui.noDetail) + '</p>';
  }

  function renderBlogDetail(detail) {
    var data = detail.key ? (L.blog.posts || {})[detail.key] : null;
    var title = data ? data.title : (detail.fallbackTitle || L.ui.blogFallback);

    var hero = $('blogDetailHeroImg');
    if (hero) {
      hero.src = detail.imgSrc;
      hero.alt = title;
    }

    var badge = $('blogDetailCategory');
    if (badge) {
      badge.textContent = data ? data.category : '';
      badge.style.display = data && data.category ? 'inline-block' : 'none';
    }

    var dateEl = $('blogDetailDate');
    if (dateEl) {
      dateEl.textContent = data ? data.dateText : '';
      if (detail.date) dateEl.setAttribute('datetime', detail.date);
    }

    $('blogDetailTitle').textContent = title;
    $('blogDetailParagraphs').innerHTML = blogParagraphs(data);
  }

  function openBlogDetail(card, push) {
    var img = card.querySelector('img');
    if (!img) return;
    var imgSrc = img.getAttribute('src');
    var meta = null;
    for (var i = 0; i < shared.blogPosts.length; i++) {
      if (shared.blogPosts[i].img === imgSrc) meta = shared.blogPosts[i];
    }
    var key = meta ? meta.key : null;

    state.detail = {
      type: 'blog',
      key: key,
      imgSrc: imgSrc,
      date: meta ? meta.date : '',
      fallbackTitle: ''
    };

    renderBlogDetail(state.detail);
    showArticle($('article_blog_detail'));
    setActiveNav('blog');
    if (push !== false) pushHash('#blog=' + encodeURIComponent(key || imgSrc));
  }

  function openBlogByKey(key) {
    for (var i = 0; i < shared.blogPosts.length; i++) {
      var meta = shared.blogPosts[i];
      if (meta.key === key) {
        var card = document.querySelectorAll('#blogList .blog-post-item')[i];
        if (card) {
          openBlogDetail(card, false);
          return true;
        }
      }
    }
    return false;
  }

  function backToBlog() {
    state.detail = null;
    state.page = 'blog';
    showArticle($('article_title_4'));
    if (window.history && window.history.replaceState) {
      window.history.replaceState({ page: 'blog' }, '', '#blog');
    }
  }

  /* ------------------------------------------------------------------ *
   * 路由 / hash routing
   * ------------------------------------------------------------------ */

  function pushHash(hash) {
    if (window.history && window.history.pushState) {
      window.history.pushState({ hash: hash }, '', hash);
    } else {
      window.location.hash = hash;
    }
  }

  function syncFromHash() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#project=') === 0) {
      openProjectByKey(decodeURIComponent(hash.slice(9)));
    } else if (hash.indexOf('#blog=') === 0) {
      openBlogByKey(decodeURIComponent(hash.slice(6)));
    } else if (hash === '#blog') {
      showPage('blog', false);
    } else if (hash.length > 1) {
      var page = hash.slice(1);
      if (document.querySelector('article[data-page="' + page + '"]')) showPage(page, false);
    }
  }

  /* ------------------------------------------------------------------ *
   * 语言切换 / language switching
   * ------------------------------------------------------------------ */

  function renderAll() {
    renderContacts();
    renderNav();
    renderAbout();
    renderResume();
    renderPortfolio();
    renderBlog();
    renderDreams();
  }

  function setLang(next) {
    if (LANGS.indexOf(next) === -1 || next === state.lang) return;
    state.lang = next;
    L = TEXT[next] || TEXT.zh;
    try { localStorage.setItem(LANG_KEY, next); } catch (e) {}

    var openDetail = state.detail;
    renderAll();
    applyStatic();

    if (openDetail) {
      if (openDetail.type === 'project' && $('article_project_detail').classList.contains('active')) {
        renderProjectDetail(openDetail);
      } else if (openDetail.type === 'blog' && $('article_blog_detail').classList.contains('active')) {
        renderBlogDetail(openDetail);
      }
    }

    // 让导航在重建后保持当前页面高亮（renderNav 已处理），并同步页面上的筛选状态
    filterPortfolio(state.filter);
  }

  /* ------------------------------------------------------------------ *
   * 事件绑定（只绑定一次，动态内容用事件委托）
   * ------------------------------------------------------------------ */

  function bindStaticEvents() {
    var themeToggleBtn = $('themeToggle');
    var langToggleBtn = $('langToggle');

    /* 主题 */
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(current === 'light' ? 'dark' : 'light');
      });
    }

    /* 语言 */
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', function () {
        setLang(state.lang === 'zh' ? 'en' : 'zh');
      });
    }

    /* 侧栏（移动端） */
    var sidebar = document.querySelector('[data-sidebar]');
    var sidebarBtn = document.querySelector('[data-sidebar-btn]');
    if (sidebar && sidebarBtn) {
      sidebarBtn.addEventListener('click', function () { sidebar.classList.toggle('active'); });
    }

    /* 导航 */
    var navbarList = $('navbarList');
    if (navbarList) {
      navbarList.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-nav-link]');
        if (!btn) return;
        showPage(btn.getAttribute('data-page'));
      });
    }

    /* 社团 / 工作卡片 → 弹出模态框 */
    var modalContainer = document.querySelector('[data-modal-container]');
    var overlay = modalContainer ? modalContainer.querySelector('[data-overlay]') : null;
    var modalImg = document.querySelector('[data-modal-img]');
    var modalTitle = document.querySelector('[data-modal-title]');
    var modalText = document.querySelector('[data-modal-text]');
    var modalTime = document.querySelector('[data-modal-time]');

    function toggleTestimonialModal() {
      if (!modalContainer || !overlay) return;
      modalContainer.classList.toggle('active');
      overlay.classList.toggle('active');
    }

    document.addEventListener('click', function (e) {
      var card = e.target.closest('[data-testimonials-item]');
      if (!card) return;
      var avatar = card.querySelector('[data-testimonials-avatar]');
      var titleEl = card.querySelector('[data-testimonials-title]');
      var textEl = card.querySelector('[data-testimonials-text]');
      if (modalImg && avatar) {
        modalImg.src = avatar.src;
        modalImg.alt = avatar.alt;
      }
      if (modalTitle && titleEl) modalTitle.innerHTML = titleEl.innerHTML;
      if (modalText && textEl) modalText.innerHTML = textEl.innerHTML;
      if (modalTime) {
        modalTime.textContent = '';
        modalTime.removeAttribute('datetime');
      }
      toggleTestimonialModal();
    });

    var modalCloseBtn = document.querySelector('[data-modal-close-btn]');
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', toggleTestimonialModal);
    if (overlay) overlay.addEventListener('click', toggleTestimonialModal);

    /* 作品集筛选 / 下拉 */
    var selectBtn = document.querySelector('[data-select]');
    if (selectBtn) {
      selectBtn.addEventListener('click', function () { this.classList.toggle('active'); });
    }

    var filterList = $('filterList');
    if (filterList) {
      filterList.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-filter-btn]');
        if (!btn) return;
        filterPortfolio(btn.getAttribute('data-value'));
      });
    }

    var selectList = $('selectList');
    if (selectList) {
      selectList.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-select-item]');
        if (!btn) return;
        filterPortfolio(btn.getAttribute('data-value'));
        if (selectBtn) selectBtn.classList.remove('active');
      });
    }

    /* 作品卡片 → 详情 */
    var projectList = $('projectList');
    if (projectList) {
      projectList.addEventListener('click', function (e) {
        var card = e.target.closest('.project-item');
        if (!card) return;
        var a = card.querySelector('a');
        if (a) e.preventDefault();
        var img = card.querySelector('img');
        if (!img) return;
        var titleEl = card.querySelector('.project-title');
        var catEl = card.querySelector('.project-category');
        openProjectDetail(
          img.getAttribute('src'),
          titleEl ? titleEl.textContent.trim() : '',
          '',
          true
        );
        if (catEl) { /* 分类文案仅用于列表展示 */ }
      });
    }

    if ($('detailBackBtn')) $('detailBackBtn').addEventListener('click', backToPortfolio);
    if ($('blogDetailBackBtn')) $('blogDetailBackBtn').addEventListener('click', backToBlog);

    /* 博客卡片 → 详情 */
    var blogList = $('blogList');
    if (blogList) {
      blogList.addEventListener('click', function (e) {
        var a = e.target.closest('a');
        if (a) e.preventDefault();
        var card = e.target.closest('.blog-post-item');
        if (card) openBlogDetail(card, true);
      });
    }

    /* 证书图片 → 图片模态框 */
    var imageModal = $('myModal');
    var imageModalImg = document.querySelector('.image-modal-content img');
    var backgroundHide = document.querySelector('[background_hide]');
    var imageClose = document.querySelector('.image-close');

    function closeImageModal() {
      if (imageModal) imageModal.style.display = 'none';
      if (backgroundHide) backgroundHide.classList.remove('active');
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[image_show_up]');
      if (!trigger || trigger.closest('.project-list')) return;
      var img = trigger.querySelector('img');
      if (!img || !imageModal || !imageModalImg) return;
      e.preventDefault();
      imageModal.style.display = 'block';
      if (backgroundHide) backgroundHide.classList.add('active');
      imageModalImg.src = img.getAttribute('src');
      imageModalImg.alt = img.getAttribute('alt') || '';
      setModalImageWidth();
    });

    if (imageClose) imageClose.addEventListener('click', closeImageModal);
    if (backgroundHide) backgroundHide.addEventListener('click', closeImageModal);

    function setModalImageWidth() {
      if (!imageModalImg) return;
      imageModalImg.style.width = window.innerWidth * 0.8 + 'px';
    }
    window.addEventListener('resize', setModalImageWidth);

    /* 简历区域图片 → 灯箱 */
    var lightbox = $('resumeLightbox');
    var lightboxImg = $('resumeLightboxImg');
    var lightboxClose = $('resumeLightboxClose');

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('active');
      if (lightboxImg) lightboxImg.src = '';
      document.body.style.overflow = '';
    }

    document.addEventListener('click', function (e) {
      var img = e.target.closest('img[certificate-img-src]');
      if (!img || !lightbox || !lightboxImg) return;
      lightboxImg.src = img.getAttribute('src');
      lightboxImg.alt = img.getAttribute('alt') || '';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (lightbox && lightbox.classList.contains('active')) closeLightbox();
      if (imageModal && imageModal.style.display === 'block') closeImageModal();
      if (modalContainer && modalContainer.classList.contains('active')) toggleTestimonialModal();
    });

    /* 联系表单 */
    var form = document.querySelector('[data-form]');
    var formBtn = document.querySelector('[data-form-btn]');
    if (form && formBtn) {
      form.addEventListener('input', function () {
        if (form.checkValidity()) formBtn.removeAttribute('disabled');
        else formBtn.setAttribute('disabled', '');
      });
    }

    /* 我的理想：栏目折叠 */
    var dreamsArticle = $('article_title_6');
    if (dreamsArticle) {
      dreamsArticle.addEventListener('click', function (e) {
        var btn = e.target.closest('.dream-section-toggle');
        if (!btn) return;
        var section = btn.closest('.dream-section');
        if (!section) return;
        var collapsed = section.classList.toggle('is-collapsed');
        btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    }

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
  }

  /* ------------------------------------------------------------------ *
   * 主题 / theme
   * ------------------------------------------------------------------ */

  function updateThemeIcon(theme) {
    var btn = $('themeToggle');
    if (!btn) return;
    btn.innerHTML = theme === 'light'
      ? '<ion-icon name="sunny-outline"></ion-icon>'
      : '<ion-icon name="moon-outline"></ion-icon>';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) {}
    updateThemeIcon(theme);
  }

  function initTheme() {
    var theme = document.documentElement.getAttribute('data-theme');
    if (theme !== 'light' && theme !== 'dark') {
      theme = (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches)
        ? 'light'
        : 'dark';
    }
    applyTheme(theme);
  }

  /* ------------------------------------------------------------------ *
   * 启动 / boot
   * ------------------------------------------------------------------ */

  function boot() {
    initTheme();
    renderAll();
    applyStatic();
    filterPortfolio(state.filter);
    bindStaticEvents();
    syncFromHash();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
