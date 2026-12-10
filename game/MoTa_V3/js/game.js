/* =========================================================================
   魔塔 · 五十层 — game logic & renderer
   ========================================================================= */
(() => {
  'use strict';

  const DATA = window.GAME_DATA;
  const META = DATA.meta;
  const SPR = DATA.sprites;
  const MON = DATA.monsters;
  const FLOORS = DATA.floors;

  const SAVE_KEY = 'mota50.save.v1';
  const MUTE_KEY = 'mota50.muted';
  const VIEW = 11;
  const MAP_N = 13;
  const T = 48;
  const BOARD = VIEW * T;

  const SWORD_POWER = { 0: 0, 40: 15, 41: 30, 42: 55, 43: 90, 44: 150, 56: 200 };
  const SWORD_NAME = { 0: '无', 40: '铁剑', 41: '银剑', 42: '骑士剑', 43: '圣剑', 44: '神圣剑', 56: '屠龙剑' };
  const SHIELD_POWER = { 0: 0, 45: 12, 46: 25, 47: 45, 48: 75, 49: 120 };
  const SHIELD_NAME = { 0: '无', 45: '铁盾', 46: '银盾', 47: '骑士盾', 48: '圣盾', 49: '神圣盾' };

  const DIFFS = {
    easy: {
      label: '休闲', hp: 1600, atk: 32, def: 30,
      dmgTaken: 0.8, gold: 1.25,
      mon: { hp: 0.9, atk: 0.88, def: 0.92 }
    },
    normal: {
      label: '标准', hp: 1200, atk: 24, def: 24,
      dmgTaken: 1, gold: 1,
      mon: { hp: 1, atk: 1, def: 1 }
    },
    hard: {
      label: '挑战', hp: 900, atk: 18, def: 18,
      dmgTaken: 1.15, gold: 0.9,
      mon: { hp: 1.12, atk: 1.12, def: 1.05 }
    }
  };

  const NPC_IDS = new Set([145, 146, 147, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159]);
  const SHOP_TILES = new Set([95, 96, 97]);
  const ITEM_IDS = new Set([
    20, 21, 22, 23, 24, 25, 28, 29,
    40, 41, 42, 43, 44, 45, 46, 47, 48, 49,
    50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64
  ]);
  const DOOR_IDS = new Set([7, 8, 9, 12, 13]);
  const SOLID_IDS = new Set([1, 4, 16, 17]);
  const BOSS_PARTS = new Set([140, 141]);

  const ITEM_INFO = {
    23: { name: '万能钥匙', desc: '可以打开任意一扇门' },
    24: { name: '红水晶', desc: '攻击 +5' },
    25: { name: '蓝水晶', desc: '防御 +5' },
    28: { name: '红血瓶', desc: '恢复 100 点生命' },
    29: { name: '蓝血瓶', desc: '恢复 250 点生命' },
    50: { name: '怪物图册', desc: '按 H 查看怪物手册' },
    51: { name: '记事本', desc: '记录旅途中的线索', usable: true },
    52: { name: '楼层飞行器', desc: '传送到已经到过的楼层', usable: true },
    53: { name: '冰符咒', desc: '免疫岩浆伤害', usable: true },
    54: { name: '十字架', desc: '对不死系敌人伤害提升', usable: true },
    55: { name: '双倍金币', desc: '接下来 10 场战斗金币翻倍', usable: true },
    56: { name: '屠龙剑', desc: '攻击 +200' },
    57: { name: '地震卷轴', desc: '震碎本层所有暗墙', usable: true },
    58: { name: '炸药', desc: '炸开面前的墙壁或门', usable: true },
    59: { name: '圣水', desc: '恢复全部生命', usable: true },
    60: { name: '镐', desc: '挖开面前的一面墙', usable: true },
    61: { name: '飞行器', desc: '随机传送到到过的楼层', usable: true },
    62: { name: '飞行器上', desc: '上升一层', usable: true },
    63: { name: '飞行器下', desc: '下降一层', usable: true },
    64: { name: '多功能钥匙', desc: '万能钥匙 +1' }
  };

  const SPRITE_ALIAS = {
    150: '146', 151: '147', 154: '146', 155: '147', 156: '146', 157: '147',
    202: '202', 201: '202', 159: '14'
  };

  const SHOP_TRAIN = [
    { key: 'heal', icon: '✚', name: '治疗术', desc: '恢复全部生命', base: 24 },
    { key: 'hp', icon: '❤', name: '生命训练', desc: '生命上限 +120，并恢复 120', base: 40 },
    { key: 'atk', icon: '⚔', name: '攻击训练', desc: '攻击永久 +6', base: 46 },
    { key: 'def', icon: '🛡', name: '防御训练', desc: '防御永久 +6', base: 46 },
    { key: 'keys', icon: '🔑', name: '钥匙包', desc: '黄、蓝、红钥匙各 +1', base: 110 },
    { key: 'master', icon: '✦', name: '万能钥匙', desc: '万能钥匙 +1', base: 260 }
  ];

  // -------------------------------------------------------------------------
  // DOM
  // -------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  const el = {
    start: $('start-screen'),
    game: $('game-screen'),
    startBtn: $('start-btn'),
    continueBtn: $('continue-btn'),
    difficulty: document.querySelectorAll('.difficulty-option'),
    floorNum: $('floor-num'),
    floorName: $('floor-name'),
    floorBadge: $('floor-badge'),
    heroPortrait: $('hero-portrait'),
    levelBadge: $('level-badge'),
    difficultyLabel: $('difficulty-label'),
    hpText: $('hp-text'),
    hpFill: $('hp-fill'),
    expText: $('exp-text'),
    expFill: $('exp-fill'),
    statAtk: $('stat-atk'),
    statDef: $('stat-def'),
    statGold: $('stat-gold'),
    statProgress: $('stat-progress'),
    keyYellow: $('key-yellow'),
    keyBlue: $('key-blue'),
    keyRed: $('key-red'),
    keyMaster: $('key-master'),
    swordIcon: $('sword-icon'),
    shieldIcon: $('shield-icon'),
    swordName: $('sword-name'),
    shieldName: $('shield-name'),
    floorProgressText: $('floor-progress-text'),
    floorFill: $('floor-fill'),
    mapFrame: $('map-frame'),
    mapCanvas: $('map-canvas'),
    toast: $('toast'),
    stairHint: $('stair-hint'),
    actionHint: $('action-hint'),
    minimap: $('minimap'),
    miniFloor: $('mini-floor'),
    intelMonsters: $('intel-monsters'),
    intelItems: $('intel-items'),
    intelDoors: $('intel-doors'),
    inventory: $('inventory'),
    dpad: $('dpad'),
    dialogueLayer: $('dialogue-layer'),
    dialoguePortrait: $('dialogue-portrait'),
    dialogueSpeaker: $('dialogue-speaker'),
    dialogueText: $('dialogue-text'),
    dialogueNext: $('dialogue-next'),
    modalLayer: $('modal-layer'),
    modal: $('modal'),
    modalTitle: $('modal-title'),
    modalBody: $('modal-body'),
    modalClose: $('modal-close'),
    transition: $('floor-transition'),
    transitionFloor: $('transition-floor'),
    transitionName: $('transition-name'),
    victoryLayer: $('victory-layer'),
    victoryStats: $('victory-stats'),
    victoryRestart: $('victory-restart'),
    soundBtn: $('btn-sound'),
    dpadToggle: $('btn-dpad-toggle'),
    difficultyButtons: document.querySelectorAll('.difficulty-option')
  };

  const mapCtx = el.mapCanvas.getContext('2d');
  const miniCtx = el.minimap.getContext('2d');

  // -------------------------------------------------------------------------
  // Image / canvas helpers
  // -------------------------------------------------------------------------
  const sheet = new Image();
  let sheetReady = false;
  sheet.src = 'assets/mota.png';
  sheet.onload = () => {
    sheetReady = true;
    drawAllStaticIcons();
    refreshAll();
  };

  function fitCanvas(canvas, cssSize) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
    return { ctx: canvas.getContext('2d'), dpr };
  }

  const MAP_DPR = Math.min(2, window.devicePixelRatio || 1);
  el.mapCanvas.width = Math.round(BOARD * MAP_DPR);
  el.mapCanvas.height = Math.round(BOARD * MAP_DPR);
  el.minimap.width = 132 * 2;
  el.minimap.height = 132 * 2;

  function spriteId(id) {
    return SPRITE_ALIAS[id] || String(id);
  }

  function drawSprite(ctx, id, dx, dy, dw, dh, alpha = 1) {
    if (!sheetReady) return false;
    const s = SPR[spriteId(id)];
    if (!s) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = alpha;
    ctx.drawImage(sheet, s.x, s.y, s.w, s.h, dx, dy, dw, dh);
    ctx.restore();
    return true;
  }

  function drawSpriteTo(canvas, id, alpha = 1) {
    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!id || id === 0) return;
    if (!sheetReady) return;
    const s = SPR[spriteId(id)];
    if (!s) return;
    ctx.imageSmoothingEnabled = false;
    const scale = Math.min(canvas.width / s.w, canvas.height / s.h);
    const w = s.w * scale;
    const h = s.h * scale;
    ctx.globalAlpha = alpha;
    ctx.drawImage(sheet, s.x, s.y, s.w, s.h, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    ctx.globalAlpha = 1;
  }

  function drawAllStaticIcons() {
    document.querySelectorAll('.key-icon').forEach((canvas) => {
      drawSpriteTo(canvas, Number(canvas.dataset.icon));
    });
    drawSpriteTo(el.heroPortrait, 102);
    if (state) drawStaticEquipment();
  }

  // -------------------------------------------------------------------------
  // State
  // -------------------------------------------------------------------------
  let state = null;
  let selectedDifficulty = 'normal';
  let gameStarted = false;
  let transitioning = false;
  let muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (_) { /* ignore */ }

  let toastTimer = null;
  let hover = { x: -1, y: -1 };
  let anim = null;
  let bump = null;
  let particles = [];
  let floaters = [];
  let undoStack = [];
  let lastFrame = 0;
  let dialogueQueue = [];
  let dialogueEnd = null;
  let dialogueTyping = false;
  let dialogueTimer = null;
  let dialogueFull = '';
  let dialogueIndex = 0;

  // -------------------------------------------------------------------------
  // Basic helpers
  // -------------------------------------------------------------------------
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  function tileAt(x, y, floorIndex = null) {
    const fi = floorIndex == null ? state.player.floor : floorIndex;
    const f = state.world[fi];
    if (!f || y < 0 || y >= MAP_N || x < 0 || x >= MAP_N) return 1;
    return f.grid[y][x];
  }

  function setTile(x, y, v) {
    const f = state.world[state.player.floor];
    if (!f) return;
    f.grid[y][x] = v;
  }

  function currentFloor() { return state.world[state.player.floor]; }

  function isMonster(id) { return Boolean(MON[id]); }
  function isBossPart(id) { return BOSS_PARTS.has(id); }
  function isBossAnchor(id) { return id === 124 || id === 138; }

  function bossAnchorAt(x, y) {
    const direct = tileAt(x, y);
    if (isBossAnchor(direct)) return { id: direct, x, y };
    if (!isBossPart(direct)) return null;
    for (let r = Math.max(1, y - 2); r <= Math.min(VIEW, y); r++) {
      for (let c = Math.max(1, x - 2); c <= Math.min(VIEW, x); c++) {
        const anchor = tileAt(c, r);
        if (isBossAnchor(anchor) && c <= x && x <= c + 2 && r <= y && y <= r + 2) {
          return { id: anchor, x: c, y: r };
        }
      }
    }
    return null;
  }

  function monsterHere(x, y) {
    const id = tileAt(x, y);
    return isMonster(id) ? { id, x, y } : null;
  }

  function countMonsters(grid) {
    let n = 0;
    for (let r = 0; r < MAP_N; r++) {
      for (let c = 0; c < MAP_N; c++) {
        if (isMonster(grid[r][c])) n++;
      }
    }
    return n;
  }

  function remainingMonsters() {
    return countMonsters(currentFloor().grid);
  }

  function totalMonsters() {
    return currentFloor().totalMonsters || 0;
  }

  function floorCleared() {
    return currentFloor().cleared;
  }

  function expNeeded(level) {
    return 45 + level * 24;
  }

  function scaledMonster(id) {
    const base = MON[id];
    if (!base) return null;
    const cfg = DIFFS[state.diff].mon;
    return {
      id,
      name: base.name,
      hp: Math.ceil(base.hp * cfg.hp),
      atk: Math.ceil(base.atk * cfg.atk),
      def: Math.floor(base.def * cfg.def),
      gold: base.gold
    };
  }

  function battlePreview(id) {
    const m = scaledMonster(id);
    if (!m) return { canWin: false, dmg: Infinity, reason: '未知敌人', m: null };
    const p = state.player;
    const atkGap = p.atk - m.def;
    if (atkGap <= 0) {
      return { canWin: false, dmg: Infinity, reason: '攻击不足', m, rounds: Infinity, perHit: 0 };
    }
    const rounds = Math.ceil(m.hp / atkGap);
    const perHit = Math.max(0, m.atk - p.def);
    const raw = rounds * perHit;
    const dmg = Math.round(raw * DIFFS[state.diff].dmgTaken);
    if (dmg >= p.hp) {
      return { canWin: false, dmg, reason: '生命不足', m, rounds, perHit };
    }
    return { canWin: true, dmg, reason: '', m, rounds, perHit };
  }

  function swordId() { return state ? state.player.equipment.sword : 0; }
  function shieldId() { return state ? state.player.equipment.shield : 0; }

  // -------------------------------------------------------------------------
  // Sound
  // -------------------------------------------------------------------------
  let audioCtx = null;

  function initAudio() {
    if (audioCtx) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    } catch (_) { audioCtx = null; }
  }

  function sfx(kind) {
    if (muted || !audioCtx) return;
    const tone = (freq, dur, type = 'sine', gain = 0.035, slide = 0) => {
      const t = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g).connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    };
    switch (kind) {
      case 'step': tone(96, 0.045, 'square', 0.018, -22); break;
      case 'pickup': tone(760, 0.1, 'sine', 0.045, 420); setTimeout(() => tone(1180, 0.09, 'sine', 0.03, 260), 62); break;
      case 'coin': tone(980, 0.07, 'triangle', 0.035, 240); break;
      case 'hit': tone(130, 0.16, 'sawtooth', 0.055, -60); tone(64, 0.2, 'square', 0.04, -20); break;
      case 'door': tone(320, 0.12, 'triangle', 0.04, -90); tone(240, 0.18, 'sine', 0.03, -50); break;
      case 'heal': tone(520, 0.15, 'sine', 0.04, 260); setTimeout(() => tone(780, 0.18, 'sine', 0.035, 300), 120); break;
      case 'level': [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.16, 'triangle', 0.045, 40), i * 85)); break;
      case 'error': tone(150, 0.15, 'square', 0.035, -40); break;
      case 'stair': tone(260, 0.2, 'sine', 0.04, 140); break;
      case 'victory': [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'triangle', 0.05, 30), i * 130)); break;
      default: tone(440, 0.08, 'sine', 0.03);
    }
  }

  // -------------------------------------------------------------------------
  // World / player creation
  // -------------------------------------------------------------------------
  function makeWorld() {
    return FLOORS.map((f) => {
      const grid = f.grid.map((row) => row.slice());
      return {
        grid,
        cleared: false,
        visited: false,
        totalMonsters: countMonsters(grid)
      };
    });
  }

  function createPlayer(diff) {
    const cfg = DIFFS[diff];
    return {
      floor: META.startFloor,
      x: META.startPos[0],
      y: META.startPos[1],
      hp: cfg.hp,
      maxHp: cfg.hp,
      atk: cfg.atk,
      def: cfg.def,
      gold: 0,
      level: 1,
      exp: 0,
      steps: 0,
      facing: 'down',
      keys: { yellow: 1, blue: 0, red: 0 },
      masterKeys: 0,
      equipment: { sword: 0, shield: 0 },
      items: {},
      flags: {},
      bestiary: {},
      doubleGold: 0,
      stairLock: false
    };
  }

  function newGame(diff = selectedDifficulty, options = {}) {
    selectedDifficulty = diff;
    state = {
      diff,
      player: createPlayer(diff),
      world: makeWorld()
    };
    state.world[state.player.floor].visited = true;
    gameStarted = true;
    transitioning = false;
    anim = null;
    bump = null;
    undoStack = [];
    floaters = [];
    hover = { x: -1, y: -1 };
    closeModal(true);
    closeDialogue(true);
    el.victoryLayer.classList.add('hidden');
    el.start.classList.add('hidden');
    el.game.classList.remove('hidden');
    initAudio();
    resetParticles();
    refreshAll();
    markSeenOnFloor();
    if (!options.silentIntro) {
      showDialogue([
        { speaker: '旁白', portrait: '100', text: '冷风从石缝里灌进来。你在魔塔第一层醒来，向上的楼梯就在这一层。' },
        { speaker: '魔王齐诺（回声）', portrait: '134', text: DATA.messages[0] || '欢迎来到魔塔。' },
        { speaker: '旁白', portrait: '100', text: '捡起脚边的旧剑。塔里的钥匙散落在各处，先把它们收好——走到楼梯上，就会自动前往下一层。' }
      ]);
    }
    toast('方向键 / WASD 移动 · 走到楼梯上会自动换层');
    saveGame(false);
  }

  // -------------------------------------------------------------------------
  // Refresh UI
  // -------------------------------------------------------------------------
  function refreshAll() {
    if (!state) return;
    updateHUD();
    updateInventory();
    drawMinimap();
    updateHints();
    drawStaticEquipment();
  }

  function updateHUD() {
    const p = state.player;
    const f = FLOORS[p.floor];
    const cfg = DIFFS[state.diff];
    const expNeed = expNeeded(p.level);
    const total = totalMonsters();
    const remain = remainingMonsters();
    const killed = Math.max(0, total - remain);
    const pct = total > 0 ? Math.round((killed / total) * 100) : 0;

    el.floorNum.textContent = String(p.floor);
    el.floorName.textContent = f.name;
    el.miniFloor.textContent = `${p.floor}F`;
    el.difficultyLabel.textContent = `${cfg.label}难度`;
    el.levelBadge.textContent = `Lv.${p.level}`;

    el.hpText.textContent = `${Math.max(0, p.hp)} / ${p.maxHp}`;
    el.hpFill.style.width = `${clamp((p.hp / p.maxHp) * 100, 0, 100)}%`;
    el.expText.textContent = `${p.exp} / ${expNeed}`;
    el.expFill.style.width = `${clamp((p.exp / expNeed) * 100, 0, 100)}%`;

    el.statAtk.textContent = String(p.atk);
    el.statDef.textContent = String(p.def);
    el.statGold.textContent = String(p.gold);
    el.statProgress.textContent = `${pct}%`;
    el.floorProgressText.textContent = `${killed} / ${total}`;
    el.floorFill.style.width = `${pct}%`;

    el.keyYellow.textContent = String(p.keys.yellow);
    el.keyBlue.textContent = String(p.keys.blue);
    el.keyRed.textContent = String(p.keys.red);
    el.keyMaster.textContent = String(p.masterKeys);

    el.intelMonsters.textContent = String(remain);
    el.intelItems.textContent = String(countTiles(ITEM_IDS));
    el.intelDoors.textContent = String(countTiles(DOOR_IDS));

    drawStaticEquipment();
  }

  function countTiles(idSet) {
    let n = 0;
    const grid = currentFloor().grid;
    for (let r = 1; r <= VIEW; r++) {
      for (let c = 1; c <= VIEW; c++) {
        if (idSet.has(grid[r][c])) n++;
      }
    }
    return n;
  }

  function drawStaticEquipment() {
    if (!state) return;
    drawSpriteTo(el.swordIcon, p_sword() ? p_sword() : 0);
    drawSpriteTo(el.shieldIcon, p_shield() ? p_shield() : 0);
    el.swordName.textContent = SWORD_NAME[state.player.equipment.sword] || '无';
    el.shieldName.textContent = SHIELD_NAME[state.player.equipment.shield] || '无';
  }

  function p_sword() { return state.player.equipment.sword; }
  function p_shield() { return state.player.equipment.shield; }

  function updateHints() {
    if (!state) return;
    const p = state.player;
    const here = tileAt(p.x, p.y);
    if (!isBusy() && (here === 10 || here === 11)) {
      el.stairHint.textContent = '楼梯 · 移动继续探索';
      el.stairHint.classList.remove('hidden');
    } else {
      el.stairHint.classList.add('hidden');
    }

    if (isBusy()) return;
    const dir = directionVector(p.facing);
    const tx = p.x + dir.x;
    const ty = p.y + dir.y;
    if (tx < 1 || tx > VIEW || ty < 1 || ty > VIEW) {
      el.actionHint.textContent = '走到怪物旁即可战斗';
      return;
    }
    const id = tileAt(tx, ty);
    if (isMonster(id) || isBossPart(id)) {
      const anchor = bossAnchorAt(tx, ty);
      const preview = battlePreview(anchor ? anchor.id : id);
      el.actionHint.textContent = preview.canWin
        ? `${preview.m.name} · 预计损失 ${preview.dmg} HP`
        : `${preview.m ? preview.m.name : '敌人'} · ${preview.reason}`;
      return;
    }
    if (ITEM_IDS.has(id)) {
      el.actionHint.textContent = `拾取 ${itemName(id)}`;
      return;
    }
    if (id === 10) { el.actionHint.textContent = '上楼楼梯 · 走上去会自动换层'; return; }
    if (id === 11) { el.actionHint.textContent = '下楼楼梯 · 走上去会自动换层'; return; }
    if (id === 7) { el.actionHint.textContent = '黄门 · 需要黄钥匙'; return; }
    if (id === 8) { el.actionHint.textContent = '蓝门 · 需要蓝钥匙'; return; }
    if (id === 9) { el.actionHint.textContent = '红门 · 需要红钥匙'; return; }
    if (id === 12) { el.actionHint.textContent = '铁门 · 需要 2 把黄钥匙'; return; }
    if (id === 13) { el.actionHint.textContent = '机关门 · 蓝钥匙启动，或强行推开'; return; }
    if (id === 14) { el.actionHint.textContent = '这面墙似乎有些不同…'; return; }
    if (SHOP_TILES.has(id)) { el.actionHint.textContent = '走进商店'; return; }
    if (NPC_IDS.has(id)) {
      el.actionHint.textContent = id === 147 || id === 151 || id === 155 || id === 157
        ? '与商人交谈' : '与旅人交谈';
      return;
    }
    if (id === 144) { el.actionHint.textContent = '与公主交谈'; return; }
    if (id === 201) { el.actionHint.textContent = '一股强大的气息…'; return; }
    el.actionHint.textContent = '走到怪物旁即可战斗';
  }

  function itemName(id) {
    if (ITEM_INFO[id]) return ITEM_INFO[id].name;
    if (id === 20) return '黄钥匙';
    if (id === 21) return '蓝钥匙';
    if (id === 22) return '红钥匙';
    if (id === 23) return '万能钥匙';
    return `道具 ${id}`;
  }

  // -------------------------------------------------------------------------
  // Inventory
  // -------------------------------------------------------------------------
  function inventoryIds() {
    return Object.keys(state.player.items)
      .map(Number)
      .filter((id) => state.player.items[id] > 0 && ITEM_INFO[id])
      .sort((a, b) => a - b);
  }

  function updateInventory() {
    if (!state) return;
    const ids = inventoryIds();
    if (!ids.length) {
      el.inventory.innerHTML = '<p class="empty-note">空</p>';
      return;
    }
    el.inventory.innerHTML = ids.map((id) => {
      const info = ITEM_INFO[id] || { name: '道具', desc: '' };
      const count = state.player.items[id];
      return `<div class="inv-item" data-item="${id}" data-usable="${info.usable ? 1 : 0}" title="${escapeHtml(info.name)}：${escapeHtml(info.desc)}">
        <canvas data-icon="${id}" width="32" height="32"></canvas>
        <span class="inv-count">${count > 1 ? count : ''}</span>
      </div>`;
    }).join('');
    el.inventory.querySelectorAll('canvas').forEach((canvas) => {
      drawSpriteTo(canvas, Number(canvas.dataset.icon));
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  // -------------------------------------------------------------------------
  // Minimap
  // -------------------------------------------------------------------------
  function drawMinimap() {
    if (!sheetReady || !state) return;
    const ctx = miniCtx;
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 132, 132);
    ctx.fillStyle = '#090a0e';
    ctx.fillRect(0, 0, 132, 132);
    const grid = currentFloor().grid;
    const size = 12;
    for (let r = 1; r <= VIEW; r++) {
      for (let c = 1; c <= VIEW; c++) {
        const id = grid[r][c];
        let color = null;
        if (id === 1 || id === 14 || id === 17) color = '#2c2824';
        else if (id === 4) color = '#7d2f1f';
        else if (id === 6) color = '#1e2e4c';
        else if (id === 0 || id === 5 || id === 15) color = '#1a1d22';
        else if (id === 10 || id === 11) color = '#d8bc7c';
        else if (DOOR_IDS.has(id)) color = '#b58b45';
        else if (isMonster(id) || isBossPart(id)) color = '#b34848';
        else if (ITEM_IDS.has(id)) color = '#53c9b7';
        else if (SHOP_TILES.has(id)) color = '#a98bd8';
        else if (NPC_IDS.has(id) || id === 144) color = '#7d8fd8';
        else if (id === 201) color = '#8a5ec7';
        else color = '#1a1d22';
        ctx.fillStyle = color;
        ctx.fillRect((c - 1) * size, (r - 1) * size, size - 1, size - 1);
      }
    }
    // player
    ctx.fillStyle = '#fff7df';
    ctx.shadowColor = 'rgba(255, 247, 223, 0.9)';
    ctx.shadowBlur = 6;
    ctx.fillRect((state.player.x - 1) * size + 2, (state.player.y - 1) * size + 2, size - 5, size - 5);
    ctx.shadowBlur = 0;
  }

  // -------------------------------------------------------------------------
  // Toast / floaters / particles
  // -------------------------------------------------------------------------
  function toast(message, tone = '') {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.className = 'toast is-visible' + (tone ? ` is-${tone}` : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('is-visible');
    }, 2300);
  }

  function addFloater(x, y, text, color = '#ffe0a0') {
    floaters.push({
      x, y, text, color,
      start: performance.now(),
      life: 950
    });
  }

  function resetParticles() {
    if (!state) return;
    const theme = FLOORS[state.player.floor].theme;
    particles = [];
    const count = theme === '星界' ? 34 : 26;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * BOARD,
        y: Math.random() * BOARD,
        vx: (Math.random() - 0.5) * 8,
        vy: theme === '熔岩' ? -(8 + Math.random() * 14) : (4 + Math.random() * 12),
        size: 1 + Math.random() * 2.2,
        alpha: 0.15 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function updateParticles(dt, now) {
    if (!state) return;
    const theme = FLOORS[state.player.floor].theme;
    for (const p of particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (theme === '熔岩' && p.y < -6) { p.y = BOARD + 6; p.x = Math.random() * BOARD; }
      if (theme !== '熔岩' && p.y > BOARD + 6) { p.y = -6; p.x = Math.random() * BOARD; }
      if (p.x < -6) p.x = BOARD + 6;
      if (p.x > BOARD + 6) p.x = -6;
    }
  }

  function drawParticles(ctx, now) {
    if (!state) return;
    const theme = FLOORS[state.player.floor].theme;
    ctx.save();
    for (const p of particles) {
      const twinkle = 0.55 + 0.45 * Math.sin(now / 700 + p.phase);
      ctx.globalAlpha = p.alpha * twinkle;
      if (theme === '熔岩') {
        ctx.fillStyle = '#ffb15c';
        ctx.fillRect(p.x, p.y, p.size, p.size * 1.8);
      } else if (theme === '冰霜') {
        ctx.fillStyle = '#cfeaff';
        ctx.fillRect(p.x, p.y, p.size, p.size);
      } else if (theme === '星界') {
        ctx.fillStyle = Math.sin(now / 900 + p.phase) > 0 ? '#ffe7a8' : '#9adfe8';
        const s = p.size * 1.4;
        ctx.fillRect(p.x - s / 2, p.y, s, 1);
        ctx.fillRect(p.x, p.y - s / 2, 1, s);
      } else {
        ctx.fillStyle = '#cbb68c';
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    }
    ctx.restore();
  }

  // -------------------------------------------------------------------------
  // Rendering
  // -------------------------------------------------------------------------
  function render(now) {
    if (!state) return;
    const ctx = mapCtx;
    ctx.setTransform(MAP_DPR, 0, 0, MAP_DPR, 0, 0);
    ctx.clearRect(0, 0, BOARD, BOARD);
    ctx.imageSmoothingEnabled = false;

    // base
    const bg = ctx.createLinearGradient(0, 0, BOARD, BOARD);
    bg.addColorStop(0, '#0b0908');
    bg.addColorStop(1, '#15110d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, BOARD, BOARD);

    const grid = currentFloor().grid;

    // Pass 1: ground tiles.  Doing this first keeps floor art underneath
    // the 3x3 boss sprite instead of painting over it.
    for (let r = 1; r <= VIEW; r++) {
      for (let c = 1; c <= VIEW; c++) {
        const sx = (c - 1) * T;
        const sy = (r - 1) * T;
        if (!drawSprite(ctx, 0, sx, sy, T, T)) {
          ctx.fillStyle = '#1b1712';
          ctx.fillRect(sx, sy, T, T);
        }
      }
    }

    // Pass 2: walls, doors, items, monsters and NPCs.
    for (let r = 1; r <= VIEW; r++) {
      for (let c = 1; c <= VIEW; c++) {
        const id = grid[r][c];
        // Satellite cells belong to a 3x3 boss drawn from its anchor.
        if (id === 140 || id === 141) continue;
        drawTileContent(ctx, id, (c - 1) * T, (r - 1) * T, r, c, now);
      }
    }

    drawParticles(ctx, now);
    drawPlayer(ctx, now);
    drawFloaters(ctx, now);
    drawHover(ctx);
  }

  function drawTileContent(ctx, id, sx, sy, r, c, now) {
    if (id === 0 || id === 5 || id === 6 || id === 15) {
      if (id === 5) drawSprite(ctx, 5, sx, sy, T, T);
      if (id === 6) {
        drawSprite(ctx, 6, sx, sy, T, T, 0.85);
        const tw = 0.4 + 0.3 * Math.sin(now / 800 + r * 1.7 + c);
        ctx.globalAlpha = tw;
        ctx.fillStyle = '#ffe8ad';
        ctx.fillRect(sx + 20, sy + 14, 2, 2);
        ctx.globalAlpha = 1;
      }
      return;
    }

    if (id === 1) { drawSprite(ctx, 1, sx, sy, T, T); return; }
    if (id === 4) { drawSprite(ctx, 4, sx, sy, T, T); return; }
    if (id === 14 || id === 17 || id === 159) { drawSprite(ctx, 1, sx, sy, T, T); return; }
    if (id === 16) { ctx.fillStyle = '#050507'; ctx.fillRect(sx, sy, T, T); return; }

    if (id === 124 || id === 138) {
      const big = T * 3;
      drawSprite(ctx, id, sx, sy, big, big);
      return;
    }
    if (id === 140 || id === 141) return;

    if (id === 10 || id === 11) {
      drawSprite(ctx, id, sx, sy, T, T);
      const glow = 0.12 + 0.1 * Math.sin(now / 520 + r + c);
      ctx.fillStyle = `rgba(255, 224, 157, ${glow})`;
      ctx.fillRect(sx, sy, T, T);
      return;
    }

    if (DOOR_IDS.has(id)) {
      drawSprite(ctx, id, sx, sy, T, T);
      return;
    }

    if (SHOP_TILES.has(id)) {
      drawSprite(ctx, id, sx, sy, T, T);
      return;
    }

    if (NPC_IDS.has(id) || id === 144 || id === 201) {
      const alpha = id === 201 ? 0.75 + 0.2 * Math.sin(now / 280) : 1;
      drawSprite(ctx, id, sx, sy, T, T, alpha);
      return;
    }

    if (ITEM_IDS.has(id)) {
      // soft glow under item
      ctx.save();
      ctx.globalAlpha = 0.2 + 0.12 * Math.sin(now / 460 + r * 0.8 + c * 1.3);
      ctx.fillStyle = '#ffe4a3';
      ctx.beginPath();
      ctx.ellipse(sx + T / 2, sy + T / 2, T * 0.36, T * 0.32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      drawSprite(ctx, id, sx, sy, T, T);
      const sp = 0.45 + 0.55 * Math.sin(now / 340 + r * 2.1 + c);
      ctx.globalAlpha = sp * 0.85;
      ctx.fillStyle = '#fff2c7';
      ctx.fillRect(sx + T - 10, sy + 8, 2, 2);
      ctx.fillRect(sx + T - 9, sy + 7, 2, 4);
      ctx.globalAlpha = 1;
      return;
    }

    if (isMonster(id)) {
      // shadow
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(sx + T / 2, sy + T - 6, T * 0.3, T * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
      drawSprite(ctx, id, sx, sy, T, T);
      return;
    }

    // unknown decoration
    drawSprite(ctx, id, sx, sy, T, T);
  }

  function getRenderPos(now) {
    const p = state.player;
    if (!anim) return { x: p.x, y: p.y };
    const t = clamp((now - anim.start) / anim.dur, 0, 1);
    return {
      x: lerp(anim.fromX, anim.toX, easeOut(t)),
      y: lerp(anim.fromY, anim.toY, easeOut(t))
    };
  }

  function drawPlayer(ctx, now) {
    const p = state.player;
    const pos = getRenderPos(now);
    let ox = 0, oy = 0;
    if (bump) {
      const t = clamp((now - bump.start) / bump.dur, 0, 1);
      const d = Math.sin(t * Math.PI) * 6 * (1 - t * 0.35);
      ox = bump.dx * d;
      oy = bump.dy * d;
    }
    const bob = Math.sin(now / 430) * 1.1;
    const sx = (pos.x - 1) * T + ox;
    const sy = (pos.y - 1) * T + oy + bob;

    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.beginPath();
    ctx.ellipse(sx + T / 2, sy + T - 4, T * 0.3, T * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();

    // aura ring
    const aura = 0.22 + 0.12 * Math.sin(now / 520);
    ctx.strokeStyle = `rgba(244, 220, 160, ${aura})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(sx + T / 2, sy + T - 4, T * 0.32, T * 0.14, 0, 0, Math.PI * 2);
    ctx.stroke();

    const facingId = { left: 100, up: 101, right: 102, down: 103 }[p.facing] || 103;
    drawSprite(ctx, facingId, sx, sy, T, T);
  }

  function drawFloaters(ctx, now) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 13px "Microsoft YaHei", sans-serif';
    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i];
      const t = (now - f.start) / f.life;
      if (t >= 1) { floaters.splice(i, 1); continue; }
      const a = t < 0.15 ? t / 0.15 : 1 - Math.max(0, (t - 0.45) / 0.55);
      const x = (f.x - 1) * T + T / 2;
      const y = (f.y - 1) * T + T / 2 - t * 34;
      ctx.globalAlpha = clamp(a, 0, 1);
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.72)';
      ctx.strokeText(f.text, x, y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, x, y);
    }
    ctx.restore();
  }

  function drawHover(ctx) {
    if (hover.x < 1 || hover.x > VIEW || hover.y < 1 || hover.y > VIEW) return;
    const id = tileAt(hover.x, hover.y);
    const anchor = bossAnchorAt(hover.x, hover.y);
    if (!isMonster(id) && !(anchor && isBossPart(id))) return;
    const preview = battlePreview(anchor ? anchor.id : id);
    if (!preview.m) return;

    const lines = [
      preview.m.name,
      `HP ${preview.m.hp}  ATK ${preview.m.atk}  DEF ${preview.m.def}`,
      preview.canWin ? `预计损失 ${preview.dmg} HP` : `无法战胜：${preview.reason}`
    ];
    ctx.save();
    ctx.font = '600 11px "Microsoft YaHei", sans-serif';
    const w = Math.max(...lines.map((line) => ctx.measureText(line).width)) + 22;
    const h = 64;
    let x = (hover.x - 1) * T + T + 8;
    let y = (hover.y - 1) * T - 8;
    if (hover.y <= 2) y = (hover.y - 1) * T + T + 8;
    if (x + w > BOARD - 6) x = (hover.x - 1) * T - w - 8;
    if (y + h > BOARD - 6) y = BOARD - h - 6;
    if (y < 6) y = 6;
    ctx.fillStyle = 'rgba(10, 12, 18, 0.94)';
    ctx.strokeStyle = preview.canWin ? 'rgba(135, 203, 143, 0.65)' : 'rgba(220, 102, 96, 0.7)';
    ctx.lineWidth = 1;
    roundRect(ctx, x, y, w, h, 7);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    lines.forEach((line, i) => {
      ctx.font = i === 0
        ? '700 12px "Microsoft YaHei", sans-serif'
        : '500 10.5px "Microsoft YaHei", sans-serif';
      ctx.fillStyle = i === 0 ? '#f2e5ca' : (i === 2 ? (preview.canWin ? '#93d59d' : '#e78d84') : '#9c9487');
      ctx.fillText(line, x + 11, y + 9 + i * 17);
    });
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // -------------------------------------------------------------------------
  // Dialogue
  // -------------------------------------------------------------------------
  function showDialogue(lines, onEnd) {
    dialogueQueue = lines.slice();
    dialogueEnd = onEnd || null;
    el.dialogueLayer.classList.remove('hidden');
    startDialogueLine();
  }

  function startDialogueLine() {
    const line = dialogueQueue.shift();
    if (!line) {
      closeDialogue();
      return;
    }
    el.dialogueSpeaker.textContent = line.speaker || '旁白';
    drawSpriteTo(el.dialoguePortrait, line.portrait || '100');
    dialogueFull = line.text || '';
    dialogueIndex = 0;
    dialogueTyping = true;
    el.dialogueText.textContent = '';
    clearInterval(dialogueTimer);
    dialogueTimer = setInterval(() => {
      dialogueIndex += 1;
      el.dialogueText.textContent = dialogueFull.slice(0, dialogueIndex);
      if (dialogueIndex >= dialogueFull.length) finishTyping();
    }, 20);
  }

  function finishTyping() {
    dialogueTyping = false;
    dialogueIndex = dialogueFull.length;
    el.dialogueText.textContent = dialogueFull;
    clearInterval(dialogueTimer);
    dialogueTimer = null;
  }

  function advanceDialogue() {
    if (el.dialogueLayer.classList.contains('hidden')) return;
    if (dialogueTyping) {
      finishTyping();
      return;
    }
    if (dialogueQueue.length) {
      startDialogueLine();
      return;
    }
    const cb = dialogueEnd;
    closeDialogue();
    if (cb) cb();
  }

  function closeDialogue(silent = false) {
    clearInterval(dialogueTimer);
    dialogueTimer = null;
    dialogueQueue = [];
    dialogueEnd = null;
    dialogueTyping = false;
    el.dialogueLayer.classList.add('hidden');
    if (!silent) updateHints();
  }

  // -------------------------------------------------------------------------
  // Modal
  // -------------------------------------------------------------------------
  function openModal(title, html) {
    el.modalTitle.textContent = title;
    el.modalBody.innerHTML = html;
    el.modalLayer.classList.remove('hidden');
  }

  function closeModal(silent = false) {
    el.modalLayer.classList.add('hidden');
    if (!silent) {
      updateHints();
      renderModalIcons();
    }
  }

  function renderModalIcons() {
    el.modalBody.querySelectorAll('canvas[data-icon]').forEach((canvas) => {
      drawSpriteTo(canvas, Number(canvas.dataset.icon));
    });
  }

  function isBusy() {
    return !gameStarted
      || transitioning
      || !el.dialogueLayer.classList.contains('hidden')
      || !el.modalLayer.classList.contains('hidden')
      || !el.victoryLayer.classList.contains('hidden');
  }

  // -------------------------------------------------------------------------
  // Movement / interaction
  // -------------------------------------------------------------------------
  const DIRS = {
    up: { x: 0, y: -1, facing: 'up' },
    down: { x: 0, y: 1, facing: 'down' },
    left: { x: -1, y: 0, facing: 'left' },
    right: { x: 1, y: 0, facing: 'right' }
  };

  function directionVector(facing) {
    if (facing === 'up') return { x: 0, y: -1 };
    if (facing === 'left') return { x: -1, y: 0 };
    if (facing === 'right') return { x: 1, y: 0 };
    return { x: 0, y: 1 };
  }

  function pushUndo() {
    if (!state) return;
    try {
      const snapshot = {
        player: JSON.parse(JSON.stringify(state.player)),
        floor: state.player.floor,
        grid: currentFloor().grid.map((row) => row.slice()),
        cleared: currentFloor().cleared,
        visited: currentFloor().visited
      };
      undoStack.push(snapshot);
      if (undoStack.length > 30) undoStack.shift();
    } catch (_) { /* ignore quota */ }
  }

  function undo() {
    if (!state || isBusy()) return;
    const snap = undoStack.pop();
    if (!snap) { toast('没有可以撤销的操作', 'danger'); return; }
    closeModal(true);
    closeDialogue(true);
    if (state.player.floor !== snap.floor) {
      state.player.floor = snap.floor;
    }
    state.player = snap.player;
    const floor = state.world[snap.floor];
    floor.grid = snap.grid;
    floor.cleared = snap.cleared;
    floor.visited = snap.visited;
    anim = null;
    bump = null;
    floaters = [];
    resetParticles();
    refreshAll();
    markSeenOnFloor();
    toast('已撤销上一步');
  }

  function tryMove(dx, dy, facing) {
    if (isBusy() || !state) return;
    const p = state.player;
    p.facing = facing || p.facing;

    const tx = p.x + dx;
    const ty = p.y + dy;
    if (tx < 1 || tx > VIEW || ty < 1 || ty > VIEW) {
      bumpWall(dx, dy);
      return;
    }

    const target = tileAt(tx, ty);
    if (!(target === 1 || target === 16 || target === 17 || (target === 4 && !p.flags.iceCharm))) {
      pushUndo();
    }
    handleTarget(tx, ty, target, dx, dy);
  }

  function bumpWall(dx, dy) {
    bump = { dx, dy, start: performance.now(), dur: 150 };
    sfx('step');
  }

  function moveTo(tx, ty, dx, dy) {
    const p = state.player;
    const fromX = p.x, fromY = p.y;
    p.x = tx;
    p.y = ty;
    p.steps += 1;
    p.stairLock = false;
    anim = { fromX, fromY, toX: tx, toY: ty, start: performance.now(), dur: 110 };
    if (dx || dy) bump = null;
    sfx('step');
    afterStep();
  }

  function afterStep() {
    updateHUD();
    drawMinimap();
    updateHints();
    markSeenOnFloor();
    checkFloorClear();
  }

  function handleTarget(tx, ty, id, dx, dy) {
    // Monsters (and 3x3 boss parts)
    if (isMonster(id) || isBossPart(id)) {
      const anchor = bossAnchorAt(tx, ty) || { id, x: tx, y: ty };
      const isBigBoss = anchor.id === 124 || anchor.id === 138 || anchor.id === 134;
      if (isBigBoss) {
        const metKey = `metBoss_${state.player.floor}`;
        if (!state.player.flags[metKey]) {
          state.player.flags[metKey] = true;
          bossIntro(anchor.id, () => updateHints());
          return;
        }
      }
      attemptBattle(anchor.id, anchor.x, anchor.y, isBigBoss);
      return;
    }

    if (ITEM_IDS.has(id)) {
      const result = pickupItem(id);
      setTile(tx, ty, 0);
      if (result && result.block) {
        updateHUD();
        updateInventory();
        drawMinimap();
        updateHints();
        return;
      }
      moveTo(tx, ty, dx, dy);
      return;
    }

    if (id === 14 || id === 159) {
      setTile(tx, ty, 0);
      toast('你发现了一道暗墙，它缓缓消失了');
      sfx('door');
      addFloater(tx, ty, '暗墙', '#c9a45c');
      updateHUD();
      drawMinimap();
      updateHints();
      return;
    }

    if (DOOR_IDS.has(id)) {
      const opened = tryOpenDoor(id);
      if (opened) {
        setTile(tx, ty, 0);
        moveTo(tx, ty, dx, dy);
      }
      return;
    }

    if (SHOP_TILES.has(id)) {
      openShop(false);
      return;
    }

    if (NPC_IDS.has(id)) {
      talkTo(id, tx, ty);
      return;
    }

    if (id === 144) {
      touchPrincess(tx, ty);
      return;
    }

    if (id === 201) {
      setTile(tx, ty, 0);
      showDialogue([
        { speaker: '魔王齐诺', portrait: '134', text: '你来得比我想象中更快。但这座塔里的每一层，都在等你耗尽力气。' },
        { speaker: '旁白', portrait: '100', text: '幻影散去。石阶仍然向上延伸。' }
      ], () => updateHints());
      sfx('hit');
      drawMinimap();
      return;
    }

    if (id === 4 && state.player.flags.iceCharm) {
      moveTo(tx, ty, dx, dy);
      return;
    }

    if (id === 1 || id === 4 || id === 16 || id === 17) {
      bumpWall(dx, dy);
      if (id === 4) {
        toast('岩浆灼热逼人，无法通过', 'danger');
      }
      return;
    }

    // Stairs trigger immediately when stepped on.
    if (id === 10 || id === 11) {
      const pl = state.player;
      const locked = pl.stairLock;
      pl.stairLock = false;
      moveTo(tx, ty, dx, dy);
      if (!locked) changeFloor(id === 10 ? 1 : -1);
      return;
    }

    // Empty / walkable / ice / stars
    if (id === 0 || id === 5 || id === 6 || id === 15) {
      moveTo(tx, ty, dx, dy);
      return;
    }

    bumpWall(dx, dy);
  }

  function tryOpenDoor(id) {
    const p = state.player;
    if (id === 13) {
      if (remainingMonsters() === 0) {
        toast('机关解除，守卫门打开了');
        sfx('door');
        return true;
      }
      if (p.keys.blue > 0) {
        p.keys.blue -= 1;
        toast('消耗 1 把蓝钥匙启动了机关门');
        sfx('door');
        return true;
      }
      if (p.masterKeys > 0) {
        p.masterKeys -= 1;
        toast('用万能钥匙启动了机关门');
        sfx('door');
        return true;
      }
      // Never let a floor-clear gate become a soft lock.
      const cost = Math.max(0, Math.min(p.hp - 1, Math.ceil(p.maxHp * 0.12)));
      p.hp -= cost;
      if (cost > 0) {
        toast(`你强行推开了机关门，损失 ${cost} HP`, 'danger');
        sfx('hit');
      } else {
        toast('你用最后一点力气推开了机关门', 'danger');
        sfx('door');
      }
      updateHUD();
      return true;
    }
    if (id === 12) {
      if (p.masterKeys > 0) {
        p.masterKeys -= 1;
        toast('使用万能钥匙打开了铁门');
        sfx('door');
        return true;
      }
      if (p.keys.yellow >= 2) {
        p.keys.yellow -= 2;
        toast('消耗 2 把黄钥匙打开了铁门');
        sfx('door');
        return true;
      }
      toast('铁门需要 2 把黄钥匙或 1 把万能钥匙', 'danger');
      sfx('error');
      return false;
    }
    const meta = {
      7: { key: 'yellow', name: '黄门', label: '黄钥匙' },
      8: { key: 'blue', name: '蓝门', label: '蓝钥匙' },
      9: { key: 'red', name: '红门', label: '红钥匙' }
    }[id];
    if (!meta) return false;
    if (p.keys[meta.key] > 0) {
      p.keys[meta.key] -= 1;
      toast(`使用 1 把${meta.label}打开了${meta.name}`);
      sfx('door');
      return true;
    }
    if (p.masterKeys > 0) {
      p.masterKeys -= 1;
      toast(`使用万能钥匙打开了${meta.name}`);
      sfx('door');
      return true;
    }
    toast(`缺少${meta.label}`, 'danger');
    sfx('error');
    return false;
  }

  // -------------------------------------------------------------------------
  // Combat
  // -------------------------------------------------------------------------
  function attemptBattle(id, ax, ay, isBoss) {
    const preview = battlePreview(id);
    if (!preview.canWin) {
      toast(`${preview.m ? preview.m.name : '敌人'}：${preview.reason}，暂时不要硬拼`, 'danger');
      sfx('error');
      el.mapFrame.classList.remove('is-shaking');
      void el.mapFrame.offsetWidth;
      el.mapFrame.classList.add('is-shaking');
      return false;
    }
    const p = state.player;
    const m = preview.m;

    p.hp = Math.max(1, p.hp - preview.dmg);
    const goldMult = (p.doubleGold > 0 ? 2 : 1)
      * (p.items[55] ? 1 : 1)
      * DIFFS[state.diff].gold;

    let goldGain = Math.round(m.gold * 1.55 * goldMult + 2);
    if (p.doubleGold > 0) {
      p.doubleGold -= 1;
      if (p.doubleGold === 0) toast('双倍金币效果结束');
    }
    const expGain = Math.max(1, Math.round(
      m.hp * 0.16 + m.atk * 0.08 + m.def * 0.12 + m.gold * 1.05 + 3
    ));

    p.gold += goldGain;
    const levels = gainExp(expGain);
    addFloater(ax, ay, `-${preview.dmg}`, '#ff8c82');
    addFloater(ax, ay, `+${goldGain}G`, '#ffd978');
    if (levels > 0) addFloater(ax, ay, `LEVEL UP`, '#8fe0dc');

    if (state.player.bestiary[id]) {
      state.player.bestiary[id].killed = (state.player.bestiary[id].killed || 0) + 1;
      state.player.bestiary[id].seen = true;
    } else {
      state.player.bestiary[id] = { seen: true, killed: 1 };
    }

    sfx('hit');
    if (preview.dmg > 0) {
      el.mapFrame.classList.remove('is-hurt');
      void el.mapFrame.offsetWidth;
      el.mapFrame.classList.add('is-hurt');
    }

    if (isBoss) {
      clearBossArea(id, ax, ay);
      if (id === 134) {
        finalBossDefeated();
        return true;
      }
    } else {
      setTile(ax, ay, 0);
    }

    if (levels > 0) sfx('level');
    refreshAll();
    checkFloorClear();
    if (id === 124 || id === 138) {
      showDialogue([
        { speaker: '旁白', portrait: '100', text: `巨大的身影轰然倒下。你击败了${m.name}。` }
      ]);
    }
    return true;
  }

  function gainExp(amount) {
    const p = state.player;
    p.exp += amount;
    let levels = 0;
    while (p.exp >= expNeeded(p.level)) {
      p.exp -= expNeeded(p.level);
      p.level += 1;
      p.maxHp += 55;
      p.atk += 4;
      p.def += 4;
      p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.16));
      levels += 1;
    }
    if (levels > 0) {
      toast(`升级！Lv.${p.level}　攻击/防御 +4　生命上限 +55`, 'good');
      sfx('level');
    }
    return levels;
  }

  function clearBossArea(id, ax, ay) {
    for (let r = ay; r <= ay + 2; r++) {
      for (let c = ax; c <= ax + 2; c++) {
        if (r < 1 || r > VIEW || c < 1 || c > VIEW) continue;
        const v = tileAt(c, r);
        if (v === id || v === 124 || v === 138 || v === 140 || v === 141) {
          setTile(c, r, 0);
        }
      }
    }
  }

  function bossIntro(id, done) {
    const lines = {
      124: [
        { speaker: '大乌贼', portrait: '124', text: '触手从阴影中伸出，堵住了整条走廊。空气里带着海水的腥味。' },
        { speaker: '旁白', portrait: '100', text: '它的本体盘踞在正中央。撞开触手，就能伤到它。' }
      ],
      138: [
        { speaker: '魔龙', portrait: '138', text: '龙鳞摩擦着石壁，整个楼层都在震颤。它睁开了金色的竖瞳。' },
        { speaker: '旁白', portrait: '100', text: '不要被体型吓退。算清伤害，再挥剑。' }
      ],
      134: [
        { speaker: '魔王齐诺', portrait: '134', text: '欢迎来到塔顶，勇者。你走到这里，说明我的手下都太没用了。' },
        { speaker: '公主', portrait: '144', text: '不要管我……快走！' },
        { speaker: '魔王齐诺', portrait: '134', text: '决斗吧。赢了我，她就是你的。' }
      ]
    }[id] || [{ speaker: '旁白', portrait: '100', text: '一股强大的气息拦住了去路。' }];
    showDialogue(lines, done);
    sfx('hit');
  }

  function finalBossDefeated() {
    const p = state.player;
    p.flags.finalBossDown = true;
    setTile(6, 5, 144);
    addFloater(6, 6, '魔王陨落', '#ffe4a3');
    showDialogue([
      { speaker: '魔王齐诺', portrait: '134', text: '不可能……区区人类……竟然……' },
      { speaker: '旁白', portrait: '100', text: '黑雾散尽。王座前，公主正看着你。' },
      { speaker: '公主', portrait: '144', text: '勇者……是你吗？' }
    ], () => {
      toast('走到公主身边，完成最后的救援', 'good');
      saveGame(false);
    });
    refreshAll();
    checkFloorClear();
  }

  // -------------------------------------------------------------------------
  // Floor clear
  // -------------------------------------------------------------------------
  function checkFloorClear() {
    if (!state) return;
    const f = currentFloor();
    if (f.cleared) return;
    if (f.totalMonsters <= 0) return;
    if (remainingMonsters() > 0) return;

    f.cleared = true;
    const p = state.player;
    const bonusGold = 20 + p.floor * 4;
    p.gold += bonusGold;
    p.keys.yellow += 1;
    p.keys.blue += 1;
    if (p.floor % 5 === 0) p.keys.red += 1;
    if (p.floor === 10 || p.floor === 25 || p.floor === 40 || p.floor === 49) p.masterKeys += 1;
    p.atk += 3;
    p.def += 3;
    const heal = Math.round(p.maxHp * 0.12);
    p.hp = Math.min(p.maxHp, p.hp + heal);
    toast(`本层净化完成：攻击/防御 +3，回复 ${heal} HP，获得钥匙与 ${bonusGold} 金币`, 'good');
    sfx('level');
    addFloater(p.x, p.y, '净化', '#9ae0a5');
    refreshAll();
    saveGame(false);
  }

  // -------------------------------------------------------------------------
  // Items
  // -------------------------------------------------------------------------
  function pickupItem(id) {
    const p = state.player;
    switch (id) {
      case 20: p.keys.yellow += 1; addFloater(p.x, p.y, '+1 黄钥匙', '#ffd978'); toast('获得黄钥匙 ×1'); break;
      case 21: p.keys.blue += 1; addFloater(p.x, p.y, '+1 蓝钥匙', '#8fd6ff'); toast('获得蓝钥匙 ×1'); break;
      case 22: p.keys.red += 1; addFloater(p.x, p.y, '+1 红钥匙', '#ff9b9b'); toast('获得红钥匙 ×1'); break;
      case 23: p.masterKeys += 1; toast('获得万能钥匙 ×1', 'good'); break;
      case 24: p.atk += 5; addFloater(p.x, p.y, '攻击 +5', '#ffb18b'); toast('红水晶：攻击 +5'); break;
      case 25: p.def += 5; addFloater(p.x, p.y, '防御 +5', '#8fd6ff'); toast('蓝水晶：防御 +5'); break;
      case 28: {
        const heal = 100;
        p.hp = Math.min(p.maxHp, p.hp + heal);
        addFloater(p.x, p.y, `+${heal}`, '#9ae0a5');
        toast(`红血瓶：恢复 ${heal} 生命`);
        break;
      }
      case 29: {
        const heal = 250;
        p.hp = Math.min(p.maxHp, p.hp + heal);
        addFloater(p.x, p.y, `+${heal}`, '#9ae0a5');
        toast(`蓝血瓶：恢复 ${heal} 生命`);
        break;
      }
      case 40: case 41: case 42: case 43: case 44: case 56: {
        const old = p.equipment.sword;
        const newPower = SWORD_POWER[id] || 0;
        const oldPower = SWORD_POWER[old] || 0;
        if (newPower > oldPower) {
          p.atk += newPower - oldPower;
          p.equipment.sword = id;
          toast(`装备${SWORD_NAME[id]}：攻击 +${newPower - oldPower}`, 'good');
        } else {
          p.gold += 50;
          toast('重复的武器，换得 50 金币');
        }
        sfx('pickup');
        break;
      }
      case 45: case 46: case 47: case 48: case 49: {
        const old = p.equipment.shield;
        const newPower = SHIELD_POWER[id] || 0;
        const oldPower = SHIELD_POWER[old] || 0;
        if (newPower > oldPower) {
          p.def += newPower - oldPower;
          p.equipment.shield = id;
          toast(`装备${SHIELD_NAME[id]}：防御 +${newPower - oldPower}`, 'good');
        } else {
          p.gold += 50;
          toast('重复的盾牌，换得 50 金币');
        }
        sfx('pickup');
        break;
      }
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 57:
      case 58:
      case 59:
      case 60:
      case 61:
      case 62:
      case 63:
        p.items[id] = (p.items[id] || 0) + 1;
        toast(`获得${ITEM_INFO[id].name}`, 'good');
        if (id === 51) {
          showDialogue([
            { speaker: '旁白', portrait: '100', text: '记事本上只有一行潦草的字：越往上，门越多。钥匙不要乱用。' }
          ]);
        }
        sfx('pickup');
        break;
      case 64:
        p.masterKeys += 1;
        toast('多功能钥匙：万能钥匙 +1', 'good');
        sfx('pickup');
        break;
      default:
        toast('获得了一件道具');
    }
    updateHUD();
    updateInventory();
    return { block: false };
  }

  function useItem(id) {
    if (!state || isBusy()) return;
    const p = state.player;
    const count = p.items[id] || 0;
    if (count <= 0) return;
    const consume = () => {
      p.items[id] -= 1;
      if (p.items[id] <= 0) delete p.items[id];
    };

    switch (id) {
      case 50:
        openMonsterBook('floor');
        return;
      case 51:
        openNotes();
        return;
      case 52:
        openFloorFlyer();
        return;
      case 53:
        p.flags.iceCharm = true;
        consume();
        toast('冰符咒生效：可以踏过岩浆', 'good');
        break;
      case 54:
        p.flags.cross = true;
        consume();
        toast('十字架生效：对不死系敌人更有效', 'good');
        break;
      case 55:
        p.doubleGold = 10;
        consume();
        toast('双倍金币：接下来 10 场战斗金币翻倍', 'good');
        break;
      case 57:
        pushUndo();
        {
          let n = 0;
          const grid = currentFloor().grid;
          for (let r = 1; r <= VIEW; r++) {
            for (let c = 1; c <= VIEW; c++) {
              if (grid[r][c] === 14 || grid[r][c] === 17 || grid[r][c] === 159) { grid[r][c] = 0; n++; }
            }
          }
          if (n > 0) {
            consume();
            toast(`地震卷轴震碎了 ${n} 面暗墙`, 'good');
          } else {
            toast('本层没有暗墙', 'danger');
          }
        }
        break;
      case 58:
      case 60:
        {
          const dir = directionVector(p.facing);
          const tx = p.x + dir.x, ty = p.y + dir.y;
          const target = tileAt(tx, ty);
          if (target === 1 || DOOR_IDS.has(target) || target === 14 || target === 17) {
            pushUndo();
            setTile(tx, ty, 0);
            consume();
            sfx('hit');
            toast(id === 58 ? '轰！面前被炸开了一条路' : '你用镐挖开了面前的墙', 'good');
            refreshAll();
          } else {
            toast('面前没有可以破坏的墙或门', 'danger');
          }
        }
        return;
      case 59:
        pushUndo();
        p.hp = p.maxHp;
        consume();
        sfx('heal');
        toast('圣水：生命完全恢复', 'good');
        break;
      case 61: {
        const visited = state.world.map((f, i) => f.visited ? i : -1).filter((i) => i >= 0 && i !== p.floor);
        if (!visited.length) { toast('没有其他可以传送的楼层', 'danger'); return; }
        const target = visited[Math.floor(Math.random() * visited.length)];
        consume();
        travelTo(target);
        return;
      }
      case 62:
        if (p.floor >= FLOORS.length - 1) { toast('已经到塔顶了', 'danger'); return; }
        consume();
        changeFloor(1);
        return;
      case 63:
        if (p.floor <= 0) { toast('已经是最底层了', 'danger'); return; }
        consume();
        changeFloor(-1);
        return;
      default:
        return;
    }
    refreshAll();
  }

  // -------------------------------------------------------------------------
  // NPCs / shops / princess
  // -------------------------------------------------------------------------
  function talkTo(id, x, y) {
    const shopNpc = id === 147 || id === 151 || id === 155 || id === 157;
    if (shopNpc) {
      openShop(true);
      return;
    }
    if (id === 146 || id === 150 || id === 153 || id === 154 || id === 156) {
      const p = state.player;
      const healed = p.hp < p.maxHp;
      p.hp = p.maxHp;
      const blessKey = `bless_${p.floor}_${x}_${y}`;
      let bless = '';
      if (!p.flags[blessKey]) {
        p.flags[blessKey] = true;
        p.atk += 4;
        p.def += 4;
        p.maxHp += 50;
        p.hp = Math.min(p.maxHp, p.hp + 50);
        bless = '\n老人还给了你一点力量：攻击 +4，防御 +4，生命上限 +50。';
        refreshAll();
        sfx('level');
      }
      sfx('heal');
      let text = '';
      if (id === 150) {
        text = DATA.messages[6] || '你的剑和盾被魔法警卫拿走了。铁剑在 5 楼，铁盾在 9 楼。';
      } else if (id === 153) {
        text = '塔里的怪物越来越强。打不过的时候，先去找商人提升攻击与防御。';
      } else if (id === 154) {
        text = '再往上就是岩浆与幻象。没有足够的防御，不要贸然挑战守卫。';
      } else if (id === 156) {
        text = '清空一层怪物会得到净化祝福。别急着上楼，把能拿的东西拿干净。';
      } else {
        text = '坐下来歇一会儿吧。我已经帮你把伤口包扎好了。';
      }
      showDialogue([
        { speaker: id === 150 ? '二楼老人' : '老人', portrait: '146', text: `（老人替你治疗了伤口${healed ? '，生命完全恢复' : ''}）\n${text}${bless}` }
      ]);
      return;
    }
    if (id === 152) {
      showDialogue([
        { speaker: '二楼小偷', portrait: '152', text: DATA.messages[7] || '按 H 打开怪物手册。它能预测出本层怪物会对你造成多少伤害。' }
      ]);
      return;
    }
    if (id === 145 || id === 158) {
      showDialogue([
        { speaker: '小偷', portrait: '145', text: '嘘……别声张。钥匙、药水、楼梯，能拿的都别放过。我在塔里混了十年，靠的就是谨慎。' }
      ]);
      return;
    }
    if (id === 159) {
      return;
    }
    showDialogue([
      { speaker: '旅人', portrait: '147', text: '向上走，勇者。塔顶有你想见的人。' }
    ]);
  }

  function openShop(discount) {
    if (!state) return;
    state.shop = { discount: discount ? 0.9 : 1 };
    renderShop();
  }

  function shopPrice(item) {
    const p = state.player;
    const discount = state.shop ? state.shop.discount : 1;
    return Math.max(1, Math.round((item.base + p.floor * 4) * discount));
  }

  function renderShop() {
    const p = state.player;
    const discount = state.shop ? state.shop.discount : 1;
    const title = discount < 1 ? '旅行商人' : '楼层补给站';
    const cards = SHOP_TRAIN.map((item) => {
      const price = shopPrice(item);
      const afford = p.gold >= price;
      return `<div class="shop-card">
        <div class="shop-card-icon">${item.icon}</div>
        <div class="shop-card-body">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>
        <button class="btn btn-small shop-buy" data-buy="${item.key}" ${afford ? '' : 'disabled'}>
          <span class="shop-price">${price}</span> G
        </button>
      </div>`;
    }).join('');
    openModal(title, `
      <div class="shop-intro">
        <img class="shop-avatar" src="assets/merchant.png" alt="">
        <div>
          <p>“金币是这座塔里唯一还讲道理的东西。”<br>${discount < 1 ? '商人给了你一个熟客折扣。' : '补给站只收金币，不赊账。'}</p>
          <div class="shop-wallet">● 金币 <b>${p.gold}</b></div>
        </div>
      </div>
      <div class="shop-grid">${cards}</div>
      <div class="modal-actions">
        <button class="btn btn-ghost" data-close="1">离开</button>
      </div>
    `);
  }

  function buyShop(key) {
    if (!state || !state.shop) return;
    const item = SHOP_TRAIN.find((i) => i.key === key);
    if (!item) return;
    const price = shopPrice(item);
    const p = state.player;
    if (p.gold < price) { toast('金币不足', 'danger'); sfx('error'); return; }
    pushUndo();
    p.gold -= price;
    switch (key) {
      case 'heal':
        p.hp = p.maxHp;
        toast('治疗术：生命完全恢复', 'good');
        sfx('heal');
        break;
      case 'hp':
        p.maxHp += 120;
        p.hp = Math.min(p.maxHp, p.hp + 120);
        toast('生命上限 +120', 'good');
        sfx('heal');
        break;
      case 'atk':
        p.atk += 6;
        toast('攻击 +6', 'good');
        sfx('pickup');
        break;
      case 'def':
        p.def += 6;
        toast('防御 +6', 'good');
        sfx('pickup');
        break;
      case 'keys':
        p.keys.yellow += 1;
        p.keys.blue += 1;
        p.keys.red += 1;
        toast('钥匙包：黄/蓝/红钥匙各 +1', 'good');
        sfx('pickup');
        break;
      case 'master':
        p.masterKeys += 1;
        toast('万能钥匙 +1', 'good');
        sfx('pickup');
        break;
      default:
        break;
    }
    refreshAll();
    renderShop();
    saveGame(false);
  }

  function openFloorFlyer() {
    const visited = state.world
      .map((f, i) => (f.visited && i !== state.player.floor ? i : -1))
      .filter((i) => i >= 0);
    const body = `
      <p class="book-note">选择要前往的楼层。使用后消耗 1 个楼层飞行器。</p>
      <div class="shop-grid">
        ${visited.map((i) => `<button class="btn btn-ghost" data-floor="${i}">${i === 0 ? '序章 · 囚牢' : `${i}F · ${FLOORS[i].theme}`}</button>`).join('')}
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close="1">取消</button></div>
    `;
    openModal('楼层飞行器', body);
  }

  function useFloorFlyer(target) {
    if (!state) return;
    if (!state.world[target] || !state.world[target].visited) return;
    const p = state.player;
    if (p.items[52] <= 0) { toast('没有楼层飞行器了', 'danger'); return; }
    p.items[52] -= 1;
    if (p.items[52] <= 0) delete p.items[52];
    closeModal(true);
    travelTo(target);
  }

  function touchPrincess(x, y) {
    const p = state.player;
    if (p.floor === 50 && p.flags.finalBossDown) {
      victory();
      return;
    }
    if (p.floor === 26) {
      pushUndo();
      setTile(x, y, 0);
      p.maxHp += 100;
      p.hp = Math.min(p.maxHp, p.hp + 100);
      p.atk += 10;
      p.def += 10;
      showDialogue([
        { speaker: '公主（幻影）', portrait: '144', text: '终于有人走到这里了……可惜，我只是魔王留下的幻象。' },
        { speaker: '旁白', portrait: '100', text: '幻影化作光点。你感到一股力量涌入体内。真正的公主，还在更高处。' }
      ], () => refreshAll());
      sfx('heal');
      return;
    }
    showDialogue([
      { speaker: '公主', portrait: '144', text: '勇者，请继续向上。塔顶还有更强大的敌人在等你。' }
    ]);
  }

  // -------------------------------------------------------------------------
  // Monster book / notes / help
  // -------------------------------------------------------------------------
  function openMonsterBook(tab = 'floor') {
    const body = `<div class="book-tabs">
      <button class="book-tab ${tab === 'floor' ? 'is-active' : ''}" data-book-tab="floor">本层</button>
      <button class="book-tab ${tab === 'all' ? 'is-active' : ''}" data-book-tab="all">全塔图鉴</button>
    </div><div id="book-content"></div>`;
    openModal('怪物手册', body);
    fillBook(tab);
  }

  function fillBook(tab) {
    const content = $('book-content');
    if (!content) return;
    const p = state.player;
    if (tab === 'floor') {
      const ids = new Set();
      const grid = currentFloor().grid;
      for (let r = 1; r <= VIEW; r++) {
        for (let c = 1; c <= VIEW; c++) {
          const id = grid[r][c];
          if (isMonster(id)) ids.add(id);
        }
      }
      if (!ids.size) {
        content.innerHTML = '<p class="book-note">本层已经被净化，没有怪物了。</p>';
        return;
      }
      const rows = [...ids].sort((a, b) => a - b).map((id) => {
        const preview = battlePreview(id);
        const m = preview.m;
        const cls = preview.canWin ? 'is-safe' : 'is-danger';
        return `<div class="monster-row">
          <canvas data-icon="${id}" width="34" height="34"></canvas>
          <span class="m-name">${escapeHtml(m.name)}</span>
          <span class="m-stat"><b>${m.hp}</b><small>生命</small></span>
          <span class="m-stat"><b>${m.atk}</b><small>攻击</small></span>
          <span class="m-stat"><b>${m.def}</b><small>防御</small></span>
          <span class="m-stat"><b>${m.gold}</b><small>金币</small></span>
          <span class="m-dmg ${cls}">${preview.canWin ? `-${preview.dmg} HP` : preview.reason}<small>${preview.canWin ? '预计损失' : '暂时无法战胜'}</small></span>
        </div>`;
      }).join('');
      content.innerHTML = `<p class="book-note">按当前属性计算。攻击 ≤ 怪物防御时无法造成伤害。</p><div class="monster-list">${rows}</div>`;
    } else {
      const ids = Object.keys(MON).map(Number).sort((a, b) => a - b);
      const rows = ids.map((id) => {
        const m = scaledMonster(id);
        const seen = p.bestiary[id] && p.bestiary[id].seen;
        const firstFloor = findMonsterFloor(id);
        return `<div class="monster-row">
          <canvas data-icon="${id}" width="34" height="34" style="${seen ? '' : 'opacity:.28'}"></canvas>
          <span class="m-name" style="${seen ? '' : 'opacity:.55'}">${seen ? escapeHtml(m.name) : '？？？'}</span>
          <span class="m-stat"><b>${seen ? m.hp : '—'}</b><small>生命</small></span>
          <span class="m-stat"><b>${seen ? m.atk : '—'}</b><small>攻击</small></span>
          <span class="m-stat"><b>${seen ? m.def : '—'}</b><small>防御</small></span>
          <span class="m-stat"><b>${seen ? m.gold : '—'}</b><small>金币</small></span>
          <span class="m-dmg" style="color:#8a8378">${firstFloor >= 0 ? `${firstFloor}F 起` : '—'}<small>${seen ? '已遭遇' : '未遭遇'}</small></span>
        </div>`;
      }).join('');
      content.innerHTML = `<p class="book-note">全塔共 ${ids.length} 种怪物。未遭遇的怪物会保持未知状态。</p><div class="monster-list">${rows}</div>`;
    }
    content.querySelectorAll('canvas[data-icon]').forEach((canvas) => {
      drawSpriteTo(canvas, Number(canvas.dataset.icon));
    });
  }

  function findMonsterFloor(id) {
    for (let i = 0; i < FLOORS.length; i++) {
      const grid = FLOORS[i].grid;
      for (let r = 0; r < MAP_N; r++) {
        if (grid[r].includes(id)) return i;
      }
    }
    return -1;
  }

  function markSeenOnFloor() {
    if (!state) return;
    const p = state.player;
    const grid = currentFloor().grid;
    for (let r = 1; r <= VIEW; r++) {
      for (let c = 1; c <= VIEW; c++) {
        const id = grid[r][c];
        if (isMonster(id)) {
          if (!p.bestiary[id]) p.bestiary[id] = { seen: true, killed: 0 };
          else p.bestiary[id].seen = true;
        }
      }
    }
  }

  function openNotes() {
    openModal('记事本', `
      <p class="book-note">从塔里捡到的纸页、墙上的刻痕，以及你记得的事。</p>
      <div class="notes-list">
        ${DATA.messages.map((m) => `<div class="note-entry">${escapeHtml(m)}</div>`).join('')}
        <div class="note-entry">调查提示：每清空一层怪物，都会得到净化祝福。老人会免费治疗，商人出售属性与钥匙。</div>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close="1">合上记事本</button></div>
    `);
  }

  function openHelp() {
    openModal('操作说明', `
      <div class="help-grid">
        <div class="help-card"><h3>移动</h3><p><code>方向键</code> / <code>WASD</code> 移动。手机可使用地图下方的方向键。</p></div>
        <div class="help-card"><h3>交互</h3><p><code>空格</code> / <code>Enter</code>：与面前的 NPC / 商店交互。走到楼梯上会自动换层。</p></div>
        <div class="help-card"><h3>战斗</h3><p>走进怪物即自动战斗。伤害 = 回合数 × (怪物攻击 − 你的防御)。打不过时先提升属性。</p></div>
        <div class="help-card"><h3>快捷键</h3><p><code>H</code> 怪物手册 · <code>Shift+S</code> 存档 · <code>L</code> 读档 · <code>Z</code> 撤销 · <code>M</code> 音效</p></div>
        <div class="help-card"><h3>门与钥匙</h3><p>黄/蓝/红门分别消耗对应钥匙。铁门需要 2 把黄钥匙或 1 把万能钥匙；机关门可用蓝钥匙启动，或强行推开损失生命。</p></div>
        <div class="help-card"><h3>目标</h3><p>从序章囚牢出发，登上 50 层，在塔顶击败魔王齐诺，救出公主。</p></div>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close="1">知道了</button></div>
    `);
  }

  function openMenu() {
    openModal('菜单', `
      <div class="shop-grid">
        <button class="btn btn-ghost" data-menu="help">操作说明</button>
        <button class="btn btn-ghost" data-menu="book">怪物手册</button>
        <button class="btn btn-ghost" data-menu="save">保存进度</button>
        <button class="btn btn-ghost" data-menu="load">读取存档</button>
        <button class="btn btn-ghost" data-menu="undo">撤销上一步</button>
        <button class="btn btn-danger" data-menu="restart">重新开始</button>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close="1">返回游戏</button></div>
    `);
  }

  function openRestartConfirm() {
    openModal('重新开始', `
      <p class="confirm-text">确认要重新开始吗？<br><b>当前进度与未保存的楼层探索都会丢失。</b></p>
      <div class="modal-actions">
        <button class="btn btn-ghost" data-close="1">取消</button>
        <button class="btn btn-danger" data-confirm-restart="1">确认重开</button>
      </div>
    `);
  }

  // -------------------------------------------------------------------------
  // Floor travel
  // -------------------------------------------------------------------------
  function findSpawn(floorIndex, dir) {
    const f = state.world[floorIndex];
    const grid = f.grid;
    const find = (tile) => {
      for (let r = 1; r <= VIEW; r++) {
        for (let c = 1; c <= VIEW; c++) {
          if (grid[r][c] === tile) return { x: c, y: r };
        }
      }
      return null;
    };
    if (dir > 0) {
      return find(11) || find(10) || find(0) || { x: 1, y: 1 };
    }
    if (dir < 0) {
      return find(10) || find(11) || find(0) || { x: 1, y: 1 };
    }
    return find(10) || find(11) || find(0) || { x: 1, y: 1 };
  }

  function changeFloor(dir) {
    if (isBusy() || !state) return;
    const target = state.player.floor + dir;
    if (target < 0 || target >= FLOORS.length) {
      toast(dir > 0 ? '已经到塔顶了' : '已经是最底层了', 'danger');
      return;
    }
    travelTo(target, dir);
  }

  function travelTo(target, dir = 0) {
    if (!state) return;
    if (target < 0 || target >= FLOORS.length) return;
    transitioning = true;
    undoStack = [];
    const spawn = findSpawn(target, dir);
    const floor = FLOORS[target];
    el.transitionFloor.textContent = target === 0 ? '0F' : `${target}F`;
    el.transitionName.textContent = floor.name.replace(/^\d+F\s*·\s*/, '') || floor.name;
    el.transition.classList.add('is-active');
    sfx('stair');
    updateHints();
    setTimeout(() => {
      state.player.floor = target;
      state.player.x = spawn.x;
      state.player.y = spawn.y;
      state.player.facing = dir > 0 ? 'up' : (dir < 0 ? 'down' : 'down');
      const arrivedTile = state.world[target].grid[spawn.y][spawn.x];
      state.player.stairLock = arrivedTile === 10 || arrivedTile === 11;
      state.world[target].visited = true;
      anim = null;
      bump = null;
      floaters = [];
      hover = { x: -1, y: -1 };
      resetParticles();
      refreshAll();
      markSeenOnFloor();
      setTimeout(() => {
        el.transition.classList.remove('is-active');
        transitioning = false;
        updateHints();
        toast(target === 0 ? '序章 · 囚牢' : `第 ${target} 层 · ${FLOORS[target].theme}`);
        saveGame(false);
        checkFloorClear();
      }, 260);
    }, 280);
  }

  // -------------------------------------------------------------------------
  // Save / load
  // -------------------------------------------------------------------------
  function saveGame(showMessage = true) {
    if (!state) return;
    try {
      const payload = {
        v: 1,
        savedAt: Date.now(),
        diff: state.diff,
        player: state.player,
        world: state.world.map((f) => ({
          grid: f.grid,
          cleared: f.cleared,
          visited: f.visited,
          totalMonsters: f.totalMonsters
        }))
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      el.continueBtn.classList.remove('hidden');
      if (showMessage) toast('进度已保存', 'good');
    } catch (err) {
      if (showMessage) toast('存档失败：浏览器禁止了本地存储', 'danger');
    }
  }

  function hasSave() {
    try { return Boolean(localStorage.getItem(SAVE_KEY)); } catch (_) { return false; }
  }

  function loadGame() {
    let raw;
    try { raw = localStorage.getItem(SAVE_KEY); } catch (_) { raw = null; }
    if (!raw) { toast('没有找到存档', 'danger'); return false; }
    let data;
    try { data = JSON.parse(raw); } catch (_) { toast('存档已损坏', 'danger'); return false; }
    if (!data || data.v !== 1 || !data.player || !Array.isArray(data.world) || data.world.length !== FLOORS.length) {
      toast('存档版本不兼容', 'danger');
      return false;
    }
    try {
      state = {
        diff: DIFFS[data.diff] ? data.diff : 'normal',
        player: data.player,
        world: data.world.map((f, i) => ({
          grid: f.grid,
          cleared: Boolean(f.cleared),
          visited: Boolean(f.visited),
          totalMonsters: f.totalMonsters != null ? f.totalMonsters : countMonsters(f.grid)
        }))
      };
      state.player.keys = state.player.keys || { yellow: 0, blue: 0, red: 0 };
      state.player.items = state.player.items || {};
      state.player.flags = state.player.flags || {};
      state.player.bestiary = state.player.bestiary || {};
      state.player.equipment = state.player.equipment || { sword: 0, shield: 0 };
      state.player.doubleGold = state.player.doubleGold || 0;
      state.player.stairLock = Boolean(state.player.stairLock);
      selectedDifficulty = state.diff;
      gameStarted = true;
      transitioning = false;
      undoStack = [];
      closeModal(true);
      closeDialogue(true);
      el.victoryLayer.classList.add('hidden');
      el.start.classList.add('hidden');
      el.game.classList.remove('hidden');
      initAudio();
      resetParticles();
      refreshAll();
      markSeenOnFloor();
      toast('读取存档成功', 'good');
      return true;
    } catch (err) {
      toast('读取存档失败', 'danger');
      return false;
    }
  }

  // -------------------------------------------------------------------------
  // Victory
  // -------------------------------------------------------------------------
  function victory() {
    if (!state) return;
    const p = state.player;
    gameStarted = false;
    sfx('victory');
    el.victoryStats.innerHTML = `
      <div><b>${p.floor}F</b><span>抵达楼层</span></div>
      <div><b>Lv.${p.level}</b><span>最终等级</span></div>
      <div><b>${p.steps}</b><span>行走步数</span></div>
      <div><b>${p.gold}</b><span>剩余金币</span></div>
      <div><b>${p.atk}</b><span>攻击</span></div>
      <div><b>${p.def}</b><span>防御</span></div>
    `;
    el.victoryLayer.classList.remove('hidden');
    try { localStorage.removeItem(SAVE_KEY); } catch (_) { /* ignore */ }
    el.continueBtn.classList.add('hidden');
    updateHints();
  }

  // -------------------------------------------------------------------------
  // Input
  // -------------------------------------------------------------------------
  function handleDirection(dir, event) {
    if (event) event.preventDefault();
    if (!state || !gameStarted) return;
    if (el.dialogueLayer.classList.contains('hidden') === false) { advanceDialogue(); return; }
    if (!el.modalLayer.classList.contains('hidden')) return;
    if (!el.victoryLayer.classList.contains('hidden')) return;
    if (transitioning) return;
    const d = DIRS[dir];
    if (!d) return;
    tryMove(d.x, d.y, d.facing);
  }

  function act() {
    if (!state || !gameStarted) return;
    if (!el.dialogueLayer.classList.contains('hidden')) { advanceDialogue(); return; }
    if (!el.modalLayer.classList.contains('hidden')) return;
    if (!el.victoryLayer.classList.contains('hidden')) return;
    if (transitioning) return;
    const p = state.player;
    const dir = directionVector(p.facing);
    const tx = p.x + dir.x, ty = p.y + dir.y;
    if (tx < 1 || tx > VIEW || ty < 1 || ty > VIEW) return;
    const id = tileAt(tx, ty);
    const interactable = isMonster(id) || isBossPart(id) || ITEM_IDS.has(id)
      || DOOR_IDS.has(id) || id === 14 || SHOP_TILES.has(id) || NPC_IDS.has(id)
      || id === 144 || id === 201;
    if (!interactable) {
      toast('面前没有可以交互的东西');
      return;
    }
    pushUndo();
    handleTarget(tx, ty, id, dir.x, dir.y);
  }

  document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (el.start.classList.contains('hidden') === false) {
      if (key === 'Enter') { event.preventDefault(); el.startBtn.click(); }
      return;
    }
    if (!el.victoryLayer.classList.contains('hidden')) {
      if (key === 'Enter') { el.victoryRestart.click(); }
      return;
    }
    if (!el.dialogueLayer.classList.contains('hidden')) {
      if (key === ' ' || key === 'Enter' || key === 'Escape') {
        event.preventDefault();
        advanceDialogue();
      }
      return;
    }
    if (!el.modalLayer.classList.contains('hidden')) {
      if (key === 'Escape') closeModal();
      return;
    }
    if (!gameStarted) return;

    if (key === 'ArrowUp' || key === 'w' || key === 'W') { handleDirection('up', event); return; }
    if (key === 'ArrowDown' || key === 's' || key === 'S') {
      // S is movement; Shift+S / Ctrl+S save.
      if (event.shiftKey || event.ctrlKey || event.metaKey) { event.preventDefault(); saveGame(); }
      else handleDirection('down', event);
      return;
    }
    if (key === 'ArrowLeft' || key === 'a' || key === 'A') { handleDirection('left', event); return; }
    if (key === 'ArrowRight' || key === 'd' || key === 'D') { handleDirection('right', event); return; }
    if (key === ' ' || key === 'Enter') { event.preventDefault(); act(); return; }

    if (key === 'h' || key === 'H') { event.preventDefault(); openMonsterBook('floor'); return; }
    if (key === 'l' || key === 'L') { event.preventDefault(); loadGame(); return; }
    if (key === 'z' || key === 'Z') { event.preventDefault(); undo(); return; }
    if (key === 'm' || key === 'M') { event.preventDefault(); toggleMute(); return; }
    if (key === 'r' || key === 'R') { event.preventDefault(); openRestartConfirm(); return; }
    if (key === 'Escape') { openMenu(); return; }
  });

  // -------------------------------------------------------------------------
  // UI event wiring
  // -------------------------------------------------------------------------
  el.difficulty.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedDifficulty = btn.dataset.difficulty;
      el.difficulty.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', active ? 'true' : 'false');
      });
    });
  });

  el.startBtn.addEventListener('click', () => {
    initAudio();
    newGame(selectedDifficulty);
  });

  el.continueBtn.addEventListener('click', () => {
    initAudio();
    loadGame();
  });

  el.dialogueNext.addEventListener('click', (event) => {
    event.stopPropagation();
    advanceDialogue();
  });

  el.dialogueLayer.addEventListener('click', (event) => {
    if (event.target.closest('button')) return;
    advanceDialogue();
  });

  el.modalClose.addEventListener('click', () => closeModal());

  el.modalLayer.addEventListener('click', (event) => {
    if (event.target === el.modalLayer) { closeModal(); return; }
    const target = event.target.closest('[data-close], [data-buy], [data-book-tab], [data-floor], [data-menu], [data-confirm-restart]');
    if (!target) return;
    if (target.dataset.close) { closeModal(); return; }
    if (target.dataset.buy) { buyShop(target.dataset.buy); return; }
    if (target.dataset.bookTab) { openMonsterBook(target.dataset.bookTab); return; }
    if (target.dataset.floor) { useFloorFlyer(Number(target.dataset.floor)); return; }
    if (target.dataset.menu) {
      const menu = target.dataset.menu;
      if (menu === 'help') openHelp();
      if (menu === 'book') openMonsterBook('floor');
      if (menu === 'save') saveGame();
      if (menu === 'load') loadGame();
      if (menu === 'undo') { closeModal(true); undo(); }
      if (menu === 'restart') openRestartConfirm();
      return;
    }
    if (target.dataset.confirmRestart) {
      closeModal(true);
      newGame(selectedDifficulty);
    }
  });

  el.inventory.addEventListener('click', (event) => {
    const item = event.target.closest('[data-item]');
    if (!item) return;
    useItem(Number(item.dataset.item));
  });

  document.querySelectorAll('[data-dir]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      const dir = btn.dataset.dir;
      if (dir === 'action') act();
      else handleDirection(dir);
    });
  });

  $('btn-book').addEventListener('click', () => openMonsterBook('floor'));
  $('btn-help').addEventListener('click', openHelp);
  $('btn-save').addEventListener('click', () => saveGame());
  $('btn-load').addEventListener('click', () => loadGame());
  $('btn-menu').addEventListener('click', openMenu);
  $('btn-restart').addEventListener('click', openRestartConfirm);
  $('btn-inventory-help').addEventListener('click', () => {
    openModal('行囊说明', `
      <p class="book-note">点击行囊里可使用的道具即可使用。部分道具只在特定情况下有效。</p>
      <div class="notes-list">
        <div class="note-entry">楼层飞行器：传送到已经到过的楼层。</div>
        <div class="note-entry">炸药 / 镐：破坏面前的一面墙或门。</div>
        <div class="note-entry">飞行器上 / 下：直接上升或下降一层。</div>
        <div class="note-entry">记事本 / 怪物图册：查看线索与怪物信息。</div>
      </div>
      <div class="modal-actions"><button class="btn btn-ghost" data-close="1">知道了</button></div>
    `);
  });

  el.dpadToggle.addEventListener('click', () => {
    el.dpad.classList.toggle('is-open');
  });

  el.soundBtn.addEventListener('click', toggleMute);

  function toggleMute() {
    muted = !muted;
    el.soundBtn.classList.toggle('is-off', muted);
    try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (_) { /* ignore */ }
    if (!muted) { initAudio(); sfx('pickup'); }
    toast(muted ? '音效已关闭' : '音效已开启');
  }

  el.victoryRestart.addEventListener('click', () => {
    el.victoryLayer.classList.add('hidden');
    newGame(selectedDifficulty);
  });

  // Map hover coordinates
  el.mapCanvas.addEventListener('mousemove', (event) => {
    if (!state) return;
    const rect = el.mapCanvas.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * BOARD;
    const py = ((event.clientY - rect.top) / rect.height) * BOARD;
    const x = Math.floor(px / T) + 1;
    const y = Math.floor(py / T) + 1;
    hover = { x, y };
  });

  el.mapCanvas.addEventListener('mouseleave', () => { hover = { x: -1, y: -1 }; });

  el.mapCanvas.addEventListener('click', () => {
    if (!state || isBusy()) return;
    const p = state.player;
    const target = hover;
    if (!target || target.x < 1 || target.x > VIEW || target.y < 1 || target.y > VIEW) return;
    const dx = target.x - p.x;
    const dy = target.y - p.y;
    if (Math.abs(dx) + Math.abs(dy) !== 1) return;
    const id = tileAt(target.x, target.y);
    if (isMonster(id) || isBossPart(id) || ITEM_IDS.has(id) || DOOR_IDS.has(id) || NPC_IDS.has(id) || SHOP_TILES.has(id) || id === 144 || id === 201) {
      pushUndo();
      handleTarget(target.x, target.y, id, dx, dy);
    }
  });

  // -------------------------------------------------------------------------
  // Game loop
  // -------------------------------------------------------------------------
  function frame(now) {
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    if (state) {
      updateParticles(dt, now);
      render(now);
    }
    requestAnimationFrame(frame);
  }

  // -------------------------------------------------------------------------
  // Boot
  // -------------------------------------------------------------------------
  function boot() {
    el.soundBtn.classList.toggle('is-off', muted);
    if (hasSave()) el.continueBtn.classList.remove('hidden');
    drawAllStaticIcons();
    requestAnimationFrame(frame);

    const params = new URLSearchParams(location.search);
    if (params.get('autostart') === '1') {
      newGame(params.get('diff') || 'normal', { silentIntro: params.get('intro') !== '1' });
      const floorParam = Number(params.get('floor'));
      if (Number.isFinite(floorParam) && floorParam > 0 && state) {
        state.player.floor = clamp(floorParam, 0, 50);
        state.world[state.player.floor].visited = true;
        const spawn = findSpawn(state.player.floor, 0);
        state.player.x = spawn.x;
        state.player.y = spawn.y;
        resetParticles();
        refreshAll();
      }
    }
  }

  // debug / automation hook
  window.MotaGame = {
    get state() { return state; },
    get busy() { return isBusy(); },
    get transitioning() { return transitioning; },
    get undoDepth() { return undoStack.length; },
    newGame, loadGame, saveGame, refreshAll, travelTo, changeFloor,
    setDifficulty: (d) => { selectedDifficulty = d; },
    act, handleDirection, useItem, openShop, openMonsterBook, openHelp,
    openNotes, openFloorFlyer, tryMove,
    floorName: (i) => FLOORS[i] && FLOORS[i].name
  };

  boot();
})();
