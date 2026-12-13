'use strict';

// ==========================================
// DOM REFERENCES
// ==========================================
const boardColumn = document.getElementById('board-column');
const board = document.getElementById('board');
const boardWrapper = document.getElementById('board-wrapper');
const arrowLayer = document.getElementById('arrow-layer');
const promoOverlay = document.getElementById('promo-overlay');
const gameOverToast = document.getElementById('game-over-toast');

const evalBar = document.getElementById('eval-bar');
const evalFill = document.getElementById('eval-fill');
const evalScore = document.getElementById('eval-score');

const feedback = document.getElementById('move-feedback');
const bestLinesWrap = document.getElementById('best-lines-wrap');
const bestLinesEl = document.getElementById('best-lines');
const openingBanner = document.getElementById('opening-banner');
const moveList = document.getElementById('move-list');

const enginePill = document.getElementById('engine-pill');
const engineStatus = document.getElementById('engine-status');

const topPlayerBar = document.getElementById('top-player-bar');
const topAvatar = document.getElementById('top-avatar');
const topName = document.getElementById('top-name');
const topAcc = document.getElementById('top-acc');
const topCaptured = document.getElementById('top-captured');
const topClock = document.getElementById('top-clock');

const bottomPlayerBar = document.getElementById('bottom-player-bar');
const bottomAvatar = document.getElementById('bottom-avatar');
const bottomName = document.getElementById('bottom-name');
const bottomAcc = document.getElementById('bottom-acc');
const bottomCaptured = document.getElementById('bottom-captured');
const bottomClock = document.getElementById('bottom-clock');

const gameModeEl = document.getElementById('game-mode');
const modeBtnAnalysis = document.getElementById('mode-btn-analysis');
const modeBtnBot = document.getElementById('mode-btn-bot');
const botInlineControls = document.getElementById('bot-inline-controls');
const playerColorEl = document.getElementById('player-color');
const botLevelEl = document.getElementById('bot-level');
const timeControlEl = document.getElementById('time-control');

const btnReview = document.getElementById('btn-review');
const btnNextMistake = document.getElementById('btn-next-mistake');
const btnAutoplay = document.getElementById('btn-autoplay');
const iconPlay = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');
const btnSound = document.getElementById('btn-sound');
const iconSoundOn = document.getElementById('icon-sound-on');
const iconSoundOff = document.getElementById('icon-sound-off');

const reviewProgressWrap = document.getElementById('review-progress-wrap');
const reviewProgressFill = document.getElementById('review-progress-fill');
const reviewProgressText = document.getElementById('review-progress-text');
const reviewReportEl = document.getElementById('review-report');

// Toggles & Quick Toggles
const toggleEval = document.getElementById('toggle-eval');
const toggleLines = document.getElementById('toggle-lines');
const toggleArrow = document.getElementById('toggle-arrow');
const toggleFeedback = document.getElementById('toggle-feedback');
const toggleSound = document.getElementById('toggle-sound');
const toggleIllegal = document.getElementById('toggle-illegal');

const qtoggleEval = document.getElementById('qtoggle-eval');
const qtoggleLines = document.getElementById('qtoggle-lines');
const qtoggleArrow = document.getElementById('qtoggle-arrow');
const qtoggleFeedback = document.getElementById('qtoggle-feedback');
const qtoggleIllegal = document.getElementById('qtoggle-illegal');

// Modals
const ioModal = document.getElementById('io-modal');
const ioText = document.getElementById('io-text');
const ioMsg = document.getElementById('io-msg');
const chesscomUserEl = document.getElementById('chesscom-user');
const chesscomStatus = document.getElementById('chesscom-status');
const chesscomGamesEl = document.getElementById('chesscom-games');
const lichessUserEl = document.getElementById('lichess-user');
const lichessStatus = document.getElementById('lichess-status');
const lichessGamesEl = document.getElementById('lichess-games');

const settingsModal = document.getElementById('settings-modal');
const pieceSetSelect = document.getElementById('piece-set-select');
const themeSwatchesEl = document.getElementById('theme-swatches');

// ==========================================
// CONSTANTS & MOVE CLASSIFICATIONS
// ==========================================
const DEFAULT_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const PREFS_KEY = 'chessweb_prefs_v2';
const files = 'abcdefgh';
const PIECE_VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const PIECE_NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };

const OPERA_GAME_PGN = `[Event "Paris Opera"]
[Site "Paris FRA"]
[Date "1858.??.??"]
[White "Paul Morphy"]
[Black "Duke Karl / Count Isouard"]
[Result "1-0"]

1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0`;

const MOVE_TYPES = {
  brilliant: {
    label: 'Brilliant',
    color: '#26c2a3',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1baca6"/><circle cx="16" cy="15.2" r="14.5" fill="#26c2a3"/><path d="M10.4 7.8h3.4l-.6 10.6h-2.2l-.6-10.6zm1.7 13.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm6.1-13.5h3.4L21 18.4h-2.2l-.6-10.6zm1.7 13.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" fill="#fff"/></svg>`
  },
  great: {
    label: 'Great Move',
    color: '#5c8bb0',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#4b779b"/><circle cx="16" cy="15.2" r="14.5" fill="#5c8bb0"/><path d="M13.8 7.5h4.4l-.8 11.1h-2.8l-.8-11.1zm2.2 13.8a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6z" fill="#fff"/></svg>`
  },
  best: {
    label: 'Best',
    color: '#81b64c',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#6d9c3e"/><circle cx="16" cy="15.2" r="14.5" fill="#81b64c"/><path d="M16 6.8l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L16 6.8z" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></svg>`
  },
  excellent: {
    label: 'Excellent',
    color: '#96bc4b',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#7fa33d"/><circle cx="16" cy="15.2" r="14.5" fill="#96bc4b"/><path d="M9.2 14.5h3.2v8.3H9.2v-8.3zm4.8.2l3.3-5.6c.4-.7 1.4-.9 2-.4.6.4.9 1.2.6 2l-.8 3h3.6c1.3 0 2.2 1.2 1.9 2.4l-1.1 4.9c-.3 1.1-1.2 1.8-2.3 1.8H14v-8.1z" fill="#fff"/></svg>`
  },
  good: {
    label: 'Good',
    color: '#95af8a',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#7f9974"/><circle cx="16" cy="15.2" r="14.5" fill="#95af8a"/><path d="M9.6 16.4l4.3 4.3 8.7-9" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  book: {
    label: 'Book',
    color: '#d5a47d',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#917354"/><circle cx="16" cy="15.2" r="14.5" fill="#a88865"/><path d="M15.1 11.4c-1.8-1.1-4.2-1.3-6.2-.8-.5.1-.9.5-.9 1.1v9.5c0 .6.6 1 1.2.9 1.9-.4 4-.2 5.9.9V11.4zm1.8 0V23c1.9-1.1 4-1.3 5.9-.9.6.1 1.2-.3 1.2-.9v-9.5c0-.6-.4-1-.9-1.1-2-.5-4.4-.3-6.2.8z" fill="#fff"/></svg>`
  },
  forced: {
    label: 'Forced',
    color: '#81b64c',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#6d9c3e"/><circle cx="16" cy="15.2" r="14.5" fill="#81b64c"/><path d="M8 13.5h8.5V9.5l7.5 6.5-7.5 6.5v-4H8v-5z" fill="#fff"/></svg>`
  },
  inaccuracy: {
    label: 'Inaccuracy',
    color: '#f7c631',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#d9ab1f"/><circle cx="16" cy="15.2" r="14.5" fill="#f7c631"/><path d="M8.2 12c0-2.6 2.1-4.4 5-4.4 2.8 0 4.8 1.6 4.8 4 0 1.8-.9 3-2.5 3.9-1.1.7-1.4 1.2-1.4 2.3v.6h-2.8v-.9c0-1.6.6-2.7 2-3.5 1.1-.7 1.6-1.2 1.6-2.1 0-1-.7-1.7-1.8-1.7-1.1 0-1.8.7-1.9 1.9H8.2zm4.4 9.1a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm7.7-13.3h3.3l-.6 10.6h-2.1l-.6-10.6zm1.6 13.3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" fill="#fff"/></svg>`
  },
  mistake: {
    label: 'Mistake',
    color: '#e6912c',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#cc7a1b"/><circle cx="16" cy="15.2" r="14.5" fill="#e6912c"/><path d="M10.8 12.2c0-2.9 2.3-4.9 5.5-4.9 3.1 0 5.3 1.8 5.3 4.4 0 2-1 3.3-2.8 4.4-1.2.7-1.6 1.3-1.6 2.5v.8h-3.1v-1.1c0-1.8.7-3.1 2.2-4 1.2-.7 1.8-1.3 1.8-2.3 0-1.1-.8-1.8-2-1.8-1.3 0-2 .8-2.1 2.1h-3.2zm4.9 9a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z" fill="#fff"/></svg>`
  },
  miss: {
    label: 'Miss',
    color: '#ff7769',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#e55d50"/><circle cx="16" cy="15.2" r="14.5" fill="#ff7769"/><path d="M11 11l10 10M21 11L11 21" stroke="#fff" stroke-width="3.8" stroke-linecap="round"/></svg>`
  },
  blunder: {
    label: 'Blunder',
    color: '#fa412d',
    svg: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#d92b1a"/><circle cx="16" cy="15.2" r="14.5" fill="#fa412d"/><path d="M6.4 12.2c0-2.5 1.9-4.3 4.5-4.3 2.5 0 4.3 1.5 4.3 3.8 0 1.7-.8 2.8-2.2 3.7-1 .6-1.3 1.1-1.3 2.1v.6H9.2v-.9c0-1.5.5-2.6 1.8-3.4 1-.6 1.4-1.1 1.4-1.9 0-.9-.6-1.5-1.6-1.5-1 0-1.6.7-1.7 1.8H6.4zm4.1 8.8a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zm6.3-8.8c0-2.5 1.9-4.3 4.5-4.3 2.5 0 4.3 1.5 4.3 3.8 0 1.7-.8 2.8-2.2 3.7-1 .6-1.3 1.1-1.3 2.1v.6h-2.5v-.9c0-1.5.5-2.6 1.8-3.4 1-.6 1.4-1.1 1.4-1.9 0-.9-.6-1.5-1.6-1.5-1 0-1.6.7-1.7 1.8h-2.7zm4.1 8.8a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8z" fill="#fff"/></svg>`
  }
};

const BOT_LEVELS = {
  1: { skill: 0,  depth: 1,  movetime: 150, blunderChance: 0.45 },
  2: { skill: 0,  depth: 2,  movetime: 220, blunderChance: 0.20 },
  3: { skill: 4,  depth: 4,  movetime: 320, blunderChance: 0.04 },
  4: { skill: 9,  depth: 7,  movetime: 480, blunderChance: 0 },
  5: { skill: 14, depth: 10, movetime: 650, blunderChance: 0 },
  6: { skill: 20, depth: 14, movetime: 850, blunderChance: 0 }
};

// ==========================================
// GAME & UI STATE
// ==========================================
const game = new Chess();
let prefs = {
  theme: 'green',
  pieceSet: 'neo',
  evalBar: true,
  lines: true,
  arrow: true,
  feedback: true,
  sound: true,
  illegal: false
};

let startFen = DEFAULT_FEN;
let playerNames = { w: 'White', b: 'Black' };
let accuracyStats = { w: null, b: null };
let estimatedElo = { w: null, b: null };

let moveHistory = [];
let currentStep = 0;
let flipped = false;

let selectedSquare = null;
let dangerSquare = null;
let warningMsg = null;
let warningTimer = null;
let lastAnimatedBadgeStep = -1;

// Clocks
let timeControlSec = 0;
let clocks = { w: 0, b: 0 };
let clockTimer = null;
let lastClockTick = 0;
let flaggedWinner = null;
let toastDismissed = false;

// Pointer drag-and-drop & RMB annotations
let dragState = null;
let rmbStartSquare = null;
let rmbHoverSquare = null;
let rmbLastEvent = null;
let markedSquares = new Map();
let userArrows = [];
let hintArrow = null;

// Stockfish state
let stockfish = null;
let engineReady = false;
let engineName = 'SF19';
let engineTask = 'idle'; // 'idle' | 'analyze' | 'bot' | 'review'
let pendingJob = null;
let activeFen = null;
let engineLines = {};
let bestMoveArrow = null;
let positionCache = new Map();
let lastUiDraw = 0;
let botTimer = null;
let engineSafetyTimer = null;
let reviewState = null;
let fxHoldUntil = 0;
let autoPlayTimer = null;
let lastGraphSignature = '';
let fetchSeq = { chesscom: 0, lichess: 0 };

// ==========================================
// PREFERENCES & UTILITIES
// ==========================================
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      prefs = { ...prefs, ...parsed };
    }
  } catch (_) {}
}

function savePrefs() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch (_) {}
}

function applyThemeAndPiecePrefs() {
  const validThemes = ['green', 'walnut', 'icy', 'tournament', 'dark'];
  const theme = validThemes.includes(prefs.theme) ? prefs.theme : 'green';
  document.body.className = `theme-${theme}`;
  themeSwatchesEl.querySelectorAll('.swatch-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });

  if (pieceSetSelect) pieceSetSelect.value = prefs.pieceSet || 'neo';

  setToggleState('evalBar', !!prefs.evalBar, true);
  setToggleState('lines', !!prefs.lines, true);
  setToggleState('arrow', !!prefs.arrow, true);
  setToggleState('feedback', !!prefs.feedback, true);
  setToggleState('sound', prefs.sound !== false, true);
  setToggleState('illegal', !!prefs.illegal, true);
}

function setToggleState(key, val, skipSideEffects = false) {
  prefs[key] = val;
  savePrefs();

  const map = {
    evalBar: { chk: toggleEval, q: qtoggleEval },
    lines: { chk: toggleLines, q: qtoggleLines },
    arrow: { chk: toggleArrow, q: qtoggleArrow },
    feedback: { chk: toggleFeedback, q: qtoggleFeedback },
    sound: { chk: toggleSound, q: null },
    illegal: { chk: toggleIllegal, q: qtoggleIllegal }
  };
  const pair = map[key];
  if (!pair) return;
  if (pair.chk) pair.chk.checked = val;
  if (pair.q) pair.q.classList.toggle('active', val);

  if (key === 'evalBar') {
    evalBar.classList.toggle('hidden', !val);
    boardColumn.classList.toggle('no-eval', !val);
  } else if (key === 'lines') {
    bestLinesWrap.classList.toggle('hidden', !val);
    if (!skipSideEffects) startPositionFlow();
  } else if (key === 'arrow') {
    if (!skipSideEffects) renderArrows();
  } else if (key === 'feedback') {
    if (!skipSideEffects) renderBoard();
  } else if (key === 'sound') {
    iconSoundOn.classList.toggle('hidden', !val);
    iconSoundOff.classList.toggle('hidden', val);
    btnSound.title = `Sound Effects: ${val ? 'On' : 'Off'}`;
  } else if (key === 'illegal') {
    if (!skipSideEffects) {
      selectedSquare = null;
      renderBoard({ skipReview: true });
    }
  }
}

// ==========================================
// LOCAL ICONS & AUDIO
// ==========================================
const localIcons = {};
let iconRedrawTimer = null;

function detectLocalIcons() {
  Object.keys(MOVE_TYPES).forEach(key => {
    const img = new Image();
    img.onload = () => {
      localIcons[key] = `icons/${key}.png`;
      clearTimeout(iconRedrawTimer);
      iconRedrawTimer = setTimeout(() => {
        renderBoard();
      }, 60);
    };
    img.src = `icons/${key}.png`;
  });
}

function getClassIconHtml(key) {
  const meta = MOVE_TYPES[key];
  if (!meta) return '';
  if (localIcons[key]) {
    return `<img class="class-icon-img" src="${localIcons[key]}" alt="${meta.label}">`;
  }
  return meta.svg;
}

const soundBase = 'https://images.chesscomfiles.com/chess-themes/sounds/_MP3_/default/';
const sounds = {
  move: new Audio(soundBase + 'move-self.mp3'),
  capture: new Audio(soundBase + 'capture.mp3'),
  castle: new Audio(soundBase + 'castle.mp3'),
  check: new Audio(soundBase + 'move-check.mp3'),
  gameEnd: new Audio(soundBase + 'game-end.mp3'),
  illegal: new Audio(soundBase + 'illegal.mp3')
};

function playSound(name) {
  if (!prefs.sound) return;
  const sfx = sounds[name];
  if (!sfx) return;
  sfx.currentTime = 0;
  sfx.play().catch(() => {});
}

function playMoveEntrySound(entry) {
  if (safeGameOver() || flaggedWinner) {
    playSound('gameEnd');
  } else if (isEngineSafePosition() && game.in_check()) {
    playSound('check');
  } else if (entry && entry.flags && (entry.flags.includes('k') || entry.flags.includes('q'))) {
    playSound('castle');
  } else if (entry && entry.captured) {
    playSound('capture');
  } else {
    playSound('move');
  }
}

function getPieceImgUrl(color, type) {
  const set = prefs.pieceSet || 'neo';
  return `https://images.chesscomfiles.com/chess-themes/pieces/${set}/150/${color}${type}.png`;
}

// ==========================================
// ENGINE & GAME STATE HELPERS
// ==========================================
function isEngineSafePosition(fen = game.fen()) {
  const placement = fen.split(' ')[0];
  if (!placement.includes('K') || !placement.includes('k')) return false;
  const parts = fen.split(' ');
  parts[1] = parts[1] === 'w' ? 'b' : 'w';
  parts[3] = '-';
  const test = new Chess();
  if (!test.load(parts.join(' '))) return false;
  return !test.in_check();
}

function safeGameOver() {
  if (!isEngineSafePosition()) return false;
  return game.game_over();
}

function isBotMode() {
  return gameModeEl.value === 'bot';
}

function isBotTurn() {
  return (
    isBotMode() &&
    !reviewState &&
    !flaggedWinner &&
    currentStep === moveHistory.length &&
    game.turn() !== playerColorEl.value &&
    !safeGameOver()
  );
}

// ==========================================
// REAL OPENING BOOK (3,500+ Lichess ECO lines)
// ==========================================
const openingNames = new Map();
const bookPrefixes = new Set();

async function loadOpeningBook() {
  const base = 'https://raw.githubusercontent.com/lichess-org/chess-openings/master/';
  const vols = ['a.tsv', 'b.tsv', 'c.tsv', 'd.tsv', 'e.tsv'];
  try {
    const texts = await Promise.all(
      vols.map(v => fetch(base + v).then(r => (r.ok ? r.text() : '')))
    );
    texts.forEach(tsv => {
      tsv.split('\n').slice(1).forEach(line => {
        if (!line) return;
        const [eco, name, pgn] = line.split('\t');
        if (!name || !pgn) return;
        const clean = pgn.replace(/\d+\.\s*/g, '').replace(/\s+/g, ' ').trim();
        if (!clean) return;
        openingNames.set(clean, { eco: (eco || '').trim(), name: name.trim() });
        const tokens = clean.split(' ');
        let seq = '';
        for (let i = 0; i < tokens.length; i++) {
          seq = i === 0 ? tokens[i] : seq + ' ' + tokens[i];
          bookPrefixes.add(seq);
        }
      });
    });
    renderOpeningBanner();
  } catch (err) {
    console.warn('Could not load opening book:', err);
  }
}

function getBookInfoAt(stepNum) {
  if (startFen !== DEFAULT_FEN || stepNum <= 0) {
    return { isBook: false, openingName: null, eco: null };
  }
  const slice = moveHistory.slice(0, stepNum);
  if (slice.some(m => m.isIllegal)) {
    return { isBook: false, openingName: null, eco: null };
  }

  const sans = slice.map(m => m.san);
  const fullSeq = sans.join(' ');
  const isBook = stepNum <= 16 && bookPrefixes.has(fullSeq);

  let openingName = null;
  let eco = null;
  for (let len = sans.length; len >= 1; len--) {
    const key = sans.slice(0, len).join(' ');
    if (openingNames.has(key)) {
      const hit = openingNames.get(key);
      openingName = hit.name;
      eco = hit.eco;
      break;
    }
  }
  return { isBook, openingName, eco };
}

function renderOpeningBanner() {
  const { openingName, eco } = getBookInfoAt(currentStep);
  if (!openingName) {
    openingBanner.classList.add('hidden');
    return;
  }
  openingBanner.classList.remove('hidden');
  openingBanner.innerHTML = `
    <span class="opening-icon">${getClassIconHtml('book')}</span>
    ${eco ? `<span class="eco-badge">${escapeHtml(eco)}</span>` : ''}
    <span title="${escapeHtml(openingName)}">${escapeHtml(openingName)}</span>
  `;
}

// ==========================================
// TIMED CLOCKS
// ==========================================
function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function stopClock() {
  clearInterval(clockTimer);
  clockTimer = null;
}

function resetClocks() {
  stopClock();
  flaggedWinner = null;
  timeControlSec = parseInt(timeControlEl.value, 10) || 0;
  clocks = { w: timeControlSec, b: timeControlSec };
  renderClocks();
}

function syncClockLoop() {
  if (
    timeControlSec <= 0 ||
    moveHistory.length === 0 ||
    currentStep !== moveHistory.length ||
    safeGameOver() ||
    flaggedWinner ||
    reviewState
  ) {
    stopClock();
    renderClocks();
    return;
  }

  if (!clockTimer) {
    lastClockTick = performance.now();
    clockTimer = setInterval(() => {
      const now = performance.now();
      const dt = (now - lastClockTick) / 1000;
      lastClockTick = now;

      if (
        reviewState ||
        flaggedWinner ||
        safeGameOver() ||
        currentStep !== moveHistory.length
      ) {
        stopClock();
        renderClocks();
        return;
      }

      const turn = game.turn();
      clocks[turn] = Math.max(0, clocks[turn] - dt);
      if (clocks[turn] <= 0) {
        clocks[turn] = 0;
        flaggedWinner = turn === 'w' ? 'b' : 'w';
        stopClock();
        clearTimeout(botTimer);
        clearTimeout(engineSafetyTimer);
        if (stockfish) stockfish.postMessage('stop');
        engineTask = 'idle';
        playSound('gameEnd');
        toastDismissed = false;
        renderClocks();
        updateStatus();
        renderGameOverToast();
        return;
      }
      renderClocks();
    }, 200);
  }
  renderClocks();
}

function renderClocks() {
  if (timeControlSec <= 0) {
    topClock.classList.add('hidden');
    bottomClock.classList.add('hidden');
    return;
  }
  const topColor = flipped ? 'w' : 'b';
  const botColor = flipped ? 'b' : 'w';
  const turn = game.turn();
  const active =
    moveHistory.length > 0 &&
    currentStep === moveHistory.length &&
    !safeGameOver() &&
    !flaggedWinner &&
    !reviewState;

  [
    { el: topClock, color: topColor },
    { el: bottomClock, color: botColor }
  ].forEach(({ el, color }) => {
    el.classList.remove('hidden');
    el.textContent = formatClock(clocks[color]);
    el.classList.toggle('active-clock', active && turn === color);
    el.classList.toggle('low-time', clocks[color] > 0 && clocks[color] <= 20);
  });
}

// ==========================================
// CONTROLLED SQUARES + BRILLIANT & GREAT FX
// ==========================================
function getControlledSquares(fen, squareName) {
  const temp = new Chess();
  if (!temp.load(fen)) return [];
  const piece = temp.get(squareName);
  if (!piece) return [];

  const pos = temp.board();
  const col = files.indexOf(squareName[0]);
  const row = 8 - parseInt(squareName[1], 10);
  const controlled = [];

  const addIfValid = (r, c) => {
    if (r < 0 || r > 7 || c < 0 || c > 7) return false;
    const sq = files[c] + (8 - r);
    const dist = Math.max(Math.abs(r - row), Math.abs(c - col));
    controlled.push({ sq, dist });
    return pos[r][c] === null;
  };

  if (piece.type === 'p') {
    const dir = piece.color === 'w' ? -1 : 1;
    addIfValid(row + dir, col - 1);
    addIfValid(row + dir, col + 1);
  } else if (piece.type === 'n') {
    [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]
      .forEach(([dr, dc]) => addIfValid(row + dr, col + dc));
  } else if (piece.type === 'k') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr !== 0 || dc !== 0) addIfValid(row + dr, col + dc);
      }
    }
  } else {
    const dirs = [];
    if (piece.type === 'b' || piece.type === 'q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
    if (piece.type === 'r' || piece.type === 'q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
    dirs.forEach(([dr, dc]) => {
      let r = row + dr;
      let c = col + dc;
      while (r >= 0 && r <= 7 && c >= 0 && c <= 7) {
        const keepGoing = addIfValid(r, c);
        if (!keepGoing) break;
        r += dr;
        c += dc;
      }
    });
  }
  return controlled.sort((a, b) => a.dist - b.dist);
}

function clearMoveFx() {
  board
    .querySelectorAll('.brilliant-origin-glow, .brilliant-ripple, .brilliant-control-glow, .great-from-flash, .great-to-glow, .great-ring, .great-spark')
    .forEach(el => el.remove());
}

function triggerBrilliantEffect(toSquare, fenAfter) {
  if (!prefs.feedback) return;
  clearMoveFx();

  const originSq = board.querySelector(`[data-square="${toSquare}"]`);
  if (originSq) {
    const glow = document.createElement('div');
    glow.className = 'brilliant-origin-glow';
    const ripple = document.createElement('div');
    ripple.className = 'brilliant-ripple';
    originSq.appendChild(glow);
    originSq.appendChild(ripple);
    setTimeout(() => { glow.remove(); ripple.remove(); }, 2300);
  }

  const controlled = getControlledSquares(fenAfter, toSquare);
  controlled.forEach(({ sq, dist }) => {
    const sqEl = board.querySelector(`[data-square="${sq}"]`);
    if (!sqEl) return;
    const fx = document.createElement('div');
    fx.className = 'brilliant-control-glow';
    fx.style.animationDelay = `${dist * 65}ms`;
    sqEl.appendChild(fx);
    setTimeout(() => fx.remove(), 2200 + dist * 65);
  });
}

function triggerGreatEffect(fromSquare, toSquare) {
  if (!prefs.feedback) return;
  clearMoveFx();

  const fromSq = board.querySelector(`[data-square="${fromSquare}"]`);
  if (fromSq) {
    const flash = document.createElement('div');
    flash.className = 'great-from-flash';
    fromSq.appendChild(flash);
    setTimeout(() => flash.remove(), 950);
  }

  const toSq = board.querySelector(`[data-square="${toSquare}"]`);
  if (!toSq) return;

  const glow = document.createElement('div');
  glow.className = 'great-to-glow';
  const ring = document.createElement('div');
  ring.className = 'great-ring';
  toSq.appendChild(glow);
  toSq.appendChild(ring);

  [45, 135, 225, 315].forEach(deg => {
    const spark = document.createElement('div');
    spark.className = 'great-spark';
    spark.style.setProperty('--ang', `${deg}deg`);
    toSq.appendChild(spark);
    setTimeout(() => spark.remove(), 700);
  });

  const badge = toSq.querySelector('.move-badge');
  if (badge) {
    badge.classList.remove('great-badge-pop');
    void badge.offsetWidth;
    badge.classList.add('great-badge-pop');
  }

  setTimeout(() => {
    glow.remove();
    ring.remove();
  }, 1400);
}

function triggerMoveFx(entry) {
  if (!entry || !entry.classification) return;
  if (entry.classification.key === 'brilliant') {
    fxHoldUntil = performance.now() + 1350;
    triggerBrilliantEffect(entry.to, entry.fenAfter);
  } else if (entry.classification.key === 'great') {
    fxHoldUntil = performance.now() + 1050;
    triggerGreatEffect(entry.from, entry.to);
  }
}

// ==========================================
// COACH MOVE EXPLANATION ENGINE
// ==========================================
function countDoubledPawns(chessInst, color) {
  const pos = chessInst.board();
  let doubled = 0;
  for (let c = 0; c < 8; c++) {
    let pawns = 0;
    for (let r = 0; r < 8; r++) {
      const p = pos[r][c];
      if (p && p.color === color && p.type === 'p') pawns++;
    }
    if (pawns > 1) doubled += (pawns - 1);
  }
  return doubled;
}

function detectFork(fenAfter, toSq, moverColor) {
  const temp = new Chess();
  if (!temp.load(fenAfter)) return null;
  const movedPiece = temp.get(toSq);
  if (!movedPiece) return null;

  const oppColor = moverColor === 'w' ? 'b' : 'w';
  const movedVal = PIECE_VAL[movedPiece.type];
  const targets = [];

  getControlledSquares(fenAfter, toSq).forEach(({ sq }) => {
    const t = temp.get(sq);
    if (!t || t.color !== oppColor) return;
    if (t.type === 'k' || PIECE_VAL[t.type] >= 3) {
      if (t.type === 'k' || PIECE_VAL[t.type] > movedVal || movedPiece.type === 'n' || movedPiece.type === 'p') {
        targets.push(PIECE_NAMES[t.type]);
      }
    }
  });

  if (targets.length >= 2) {
    if (targets[0] === targets[1]) {
      return `Creates a fork attacking both of the opponent's ${targets[0]}s!`;
    }
    return `Creates a fork attacking the opponent's ${targets[0]} and ${targets[1]}!`;
  }
  return null;
}

function detectPin(fenAfter, toSq, moverColor) {
  const temp = new Chess();
  if (!temp.load(fenAfter)) return null;
  const piece = temp.get(toSq);
  if (!piece || !['b', 'r', 'q'].includes(piece.type)) return null;

  const oppColor = moverColor === 'w' ? 'b' : 'w';
  const pos = temp.board();
  const col = files.indexOf(toSq[0]);
  const row = 8 - parseInt(toSq[1], 10);

  const dirs = [];
  if (piece.type === 'b' || piece.type === 'q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
  if (piece.type === 'r' || piece.type === 'q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);

  for (const [dr, dc] of dirs) {
    let r = row + dr, c = col + dc;
    let first = null;
    while (r >= 0 && r <= 7 && c >= 0 && c <= 7) {
      const p = pos[r][c];
      if (p) {
        if (!first) {
          if (p.color !== oppColor || p.type === 'k') break;
          first = p;
        } else {
          if (p.color === oppColor && (p.type === 'k' || PIECE_VAL[p.type] > PIECE_VAL[first.type])) {
            return `Pins the opponent's ${PIECE_NAMES[first.type]} to their ${PIECE_NAMES[p.type]}.`;
          }
          break;
        }
      }
      r += dr;
      c += dc;
    }
  }
  return null;
}

function isPassedPawn(fenAfter, toSq, moverColor) {
  const temp = new Chess();
  if (!temp.load(fenAfter)) return false;
  const piece = temp.get(toSq);
  if (!piece || piece.type !== 'p') return false;

  const pos = temp.board();
  const col = files.indexOf(toSq[0]);
  const row = 8 - parseInt(toSq[1], 10);
  if (moverColor === 'w' && row > 4) return false;
  if (moverColor === 'b' && row < 3) return false;

  const oppColor = moverColor === 'w' ? 'b' : 'w';
  const startR = moverColor === 'w' ? 0 : row + 1;
  const endR = moverColor === 'w' ? row - 1 : 7;

  for (let r = startR; r <= endR; r++) {
    for (let c = Math.max(0, col - 1); c <= Math.min(7, col + 1); c++) {
      const p = pos[r][c];
      if (p && p.color === oppColor && p.type === 'p') return false;
    }
  }
  return true;
}

function checkForcedDoubledPawns(entry, afterCache) {
  const oppColor = entry.color === 'w' ? 'b' : 'w';
  const beforeChess = new Chess();
  const afterChess = new Chess();
  if (!beforeChess.load(entry.fenBefore) || !afterChess.load(entry.fenAfter)) return false;

  const doubledBefore = countDoubledPawns(beforeChess, oppColor);

  if (afterCache && afterCache.bestUci && afterCache.bestUci.length >= 4) {
    const replyFrom = afterCache.bestUci.slice(0, 2);
    const replyTo = afterCache.bestUci.slice(2, 4);
    const repPiece = afterChess.get(replyFrom);
    if (repPiece && repPiece.type === 'p' && replyTo === entry.to) {
      const sim = new Chess(entry.fenAfter);
      if (sim.move({ from: replyFrom, to: replyTo, promotion: afterCache.bestUci[4] || undefined })) {
        if (countDoubledPawns(sim, oppColor) > doubledBefore) return true;
      }
    }
  }

  if (entry.captured) {
    const recaptures = afterChess.moves({ verbose: true }).filter(m => m.to === entry.to);
    if (recaptures.length > 0 && recaptures.every(m => m.piece === 'p')) {
      const sim = new Chess(entry.fenAfter);
      if (sim.move(recaptures[0]) && countDoubledPawns(sim, oppColor) > doubledBefore) {
        return true;
      }
    }
  }

  return false;
}

function detectOpenRookFile(fenAfter, toSq, moverColor) {
  const temp = new Chess();
  if (!temp.load(fenAfter)) return null;
  const piece = temp.get(toSq);
  if (!piece || piece.type !== 'r') return null;

  const pos = temp.board();
  const col = files.indexOf(toSq[0]);
  let myPawns = 0, oppPawns = 0;
  for (let r = 0; r < 8; r++) {
    const p = pos[r][col];
    if (p && p.type === 'p') {
      if (p.color === moverColor) myPawns++;
      else oppPawns++;
    }
  }
  if (myPawns === 0 && oppPawns === 0) return `Activates your rook on the open ${toSq[0]}-file.`;
  if (myPawns === 0) return `Places your rook on the semi-open ${toSq[0]}-file.`;
  return null;
}

function generateMoveExplanation(entry, key, pre, afterCache, stepNum, openingName, hadForcedMate, stillForcedMate) {
  const badMoves = ['inaccuracy', 'mistake', 'miss', 'blunder'];
  const afterChess = new Chess();
  const loadedAfter = afterChess.load(entry.fenAfter);
  const oppReplyUci = afterCache && afterCache.bestUci ? afterCache.bestUci : null;

  if (loadedAfter && afterChess.in_checkmate()) {
    return { detail: `${entry.san} delivers checkmate and wins the game!`, bestNote: '' };
  }

  if (key === 'forced') {
    return { detail: `Forced — the only legal move available in this position.`, bestNote: '' };
  }

  if (key === 'book') {
    return {
      detail: openingName ? `Standard theory in the ${openingName}.` : `Standard opening book move.`,
      bestNote: ''
    };
  }

  if (key === 'brilliant') {
    const pName = PIECE_NAMES[entry.piece] || 'piece';
    return {
      detail: `Brilliant ${pName} sacrifice! Breaks open the opponent's defense for a decisive attack.`,
      bestNote: ''
    };
  }

  if (badMoves.includes(key)) {
    let reason = '';
    const bestNote = pre && pre.bestSan ? `Best was ${pre.bestSan}.` : '';

    if (hadForcedMate && !stillForcedMate) {
      reason = `You missed a forced checkmate on the board!`;
    } else if (oppReplyUci && oppReplyUci.length >= 4 && loadedAfter) {
      const sim = new Chess(entry.fenAfter);
      const reply = sim.move({
        from: oppReplyUci.slice(0, 2),
        to: oppReplyUci.slice(2, 4),
        promotion: oppReplyUci[4] || undefined
      });
      if (reply) {
        if (sim.in_checkmate()) {
          reason = `Walks straight into checkmate with ${reply.san}!`;
        } else if (reply.captured) {
          const hungName = PIECE_NAMES[reply.captured];
          if (reply.to === entry.to) {
            reason = `Moves your ${hungName} to an attacked square — opponent wins it with ${reply.san}.`;
          } else {
            reason = `Leaves your ${hungName} on ${reply.to} hanging to ${reply.san}.`;
          }
        } else {
          const beforeChess = new Chess(entry.fenBefore);
          if (countDoubledPawns(afterChess, entry.color) > countDoubledPawns(beforeChess, entry.color)) {
            reason = `Weakens your structure with doubled pawns and allows ${reply.san}.`;
          } else if (key === 'miss') {
            const preChess = new Chess(entry.fenBefore);
            const bestMoveObj = pre.bestUci && pre.bestUci.length >= 4
              ? preChess.move({ from: pre.bestUci.slice(0, 2), to: pre.bestUci.slice(2, 4), promotion: pre.bestUci[4] })
              : null;
            if (bestMoveObj && bestMoveObj.captured) {
              reason = `Missed winning the opponent's ${PIECE_NAMES[bestMoveObj.captured]} with ${pre.bestSan}!`;
            } else {
              reason = `Missed a strong tactical shot that increased your advantage.`;
            }
          } else {
            reason = `Gives up control and allows the opponent to play ${reply.san}.`;
          }
        }
      }
    }

    if (!reason) {
      reason = key === 'blunder'
        ? `Severely damages your position and gives the opponent a winning edge.`
        : key === 'miss'
          ? `Missed a winning continuation in this position.`
          : `Loses momentum compared to stronger alternatives.`;
    }

    return { detail: reason, bestNote };
  }

  if (entry.promotion) {
    return { detail: `Promotes your pawn into a ${PIECE_NAMES[entry.promotion]}!`, bestNote: '' };
  }

  if (entry.flags && (entry.flags.includes('k') || entry.flags.includes('q'))) {
    const side = entry.flags.includes('k') ? 'kingside' : 'queenside';
    return { detail: `Castles ${side}, tucking your king to safety and connecting your rooks.`, bestNote: '' };
  }

  const forkText = detectFork(entry.fenAfter, entry.to, entry.color);
  if (forkText) return { detail: forkText, bestNote: '' };

  if (checkForcedDoubledPawns(entry, afterCache)) {
    return { detail: `Smart trade — forces your opponent to double their pawns and damages their structure!`, bestNote: '' };
  }

  const pinText = detectPin(entry.fenAfter, entry.to, entry.color);
  if (pinText) return { detail: pinText, bestNote: '' };

  if (entry.captured) {
    const capName = PIECE_NAMES[entry.captured];
    const myVal = PIECE_VAL[entry.piece] || 0;
    const capVal = PIECE_VAL[entry.captured] || 0;
    const oppRecaps = loadedAfter ? afterChess.moves({ verbose: true }).filter(m => m.to === entry.to) : [];

    if (oppRecaps.length === 0 && capVal >= 3) {
      return { detail: `Captures a free ${capName}!`, bestNote: '' };
    }
    if (capVal > myVal && myVal >= 3) {
      return { detail: `Wins material by taking the opponent's ${capName} with your ${PIECE_NAMES[entry.piece]}.`, bestNote: '' };
    }
    if (loadedAfter && afterChess.in_check()) {
      return { detail: `Captures the ${capName} with check, keeping the initiative.`, bestNote: '' };
    }
    return { detail: `Trades off the opponent's ${capName} to improve your position.`, bestNote: '' };
  }

  if (isPassedPawn(entry.fenAfter, entry.to, entry.color)) {
    return { detail: `Pushes a dangerous passed pawn toward promotion!`, bestNote: '' };
  }

  if (loadedAfter && afterChess.in_check()) {
    return { detail: `Delivers check, forcing the opponent's king to react.`, bestNote: '' };
  }

  const openFileText = detectOpenRookFile(entry.fenAfter, entry.to, entry.color);
  if (openFileText) return { detail: openFileText, bestNote: '' };

  if (stepNum <= 16 && (entry.piece === 'n' || entry.piece === 'b')) {
    const backRank = entry.color === 'w' ? '1' : '8';
    if (entry.from[1] === backRank) {
      return { detail: `Develops your ${PIECE_NAMES[entry.piece]} into the game and fights for control.`, bestNote: '' };
    }
  }

  if (entry.piece === 'p' && ['d4', 'e4', 'd5', 'e5', 'c4', 'c5'].includes(entry.to)) {
    return { detail: `Claims space and fights for control of the center.`, bestNote: '' };
  }

  if (key === 'great') {
    return { detail: `The only move that keeps your edge — sharp find!`, bestNote: '' };
  }
  if (key === 'best') {
    return { detail: `${entry.san} is the strongest move in the position.`, bestNote: '' };
  }
  if (key === 'excellent') {
    return { detail: `Strong, accurate move that keeps pressure on your opponent.`, bestNote: '' };
  }
  return { detail: `Solid move that keeps the position balanced.`, bestNote: '' };
}

// ==========================================
// FAST STOCKFISH 19 WASM LOADER + FALLBACK
// ==========================================
function setEnginePillState(state, text) {
  enginePill.classList.remove('loading', 'error');
  if (state === 'loading' || state === 'error') {
    enginePill.classList.add(state);
  }
  engineStatus.textContent = text;
}

function waitForUciOk(worker, timeoutMs) {
  return new Promise(resolve => {
    const timer = setTimeout(() => resolve(false), timeoutMs);
    worker.onmessage = e => {
      if (typeof e.data === 'string' && e.data.includes('uciok')) {
        clearTimeout(timer);
        resolve(true);
      }
    };
    worker.onerror = () => { clearTimeout(timer); resolve(false); };
    worker.postMessage('uci');
  });
}

async function initStockfish() {
  setEnginePillState('loading', 'Loading SF19...');

  // unpkg serves stockfish@19 cleanly (jsDelivr rejects stockfish@19 package >150MB limit)
  const cdnBases = [
    'https://unpkg.com/stockfish@19.0.2/bin/',
    'https://unpkg.com/stockfish@19.0.1/bin/'
  ];

  for (const base of cdnBases) {
    try {
      const jsUrl = base + 'stockfish-19-lite-single.js';
      const wasmUrl = base + 'stockfish-19-lite-single.wasm';
      const check = await fetch(jsUrl);
      if (!check.ok) continue;

      const wrapper = `
        const WASM_URL = ${JSON.stringify(wasmUrl)};
        const origFetch = self.fetch;
        self.fetch = function(input, init) {
          const url = typeof input === 'string' ? input : (input && input.url) || '';
          if (url.includes('.wasm')) return origFetch.call(this, WASM_URL, init);
          return origFetch.call(this, input, init);
        };
        const origOpen = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function(method, url, ...rest) {
          if (typeof url === 'string' && url.includes('.wasm')) url = WASM_URL;
          return origOpen.call(this, method, url, ...rest);
        };
        importScripts(${JSON.stringify(jsUrl)});
      `;
      const blob = new Blob([wrapper], { type: 'application/javascript' });
      const blobUrl = URL.createObjectURL(blob);
      const worker = new Worker(blobUrl + '#' + encodeURIComponent(wasmUrl));

      const ok = await waitForUciOk(worker, 7500);
      URL.revokeObjectURL(blobUrl);
      if (ok) {
        attachEngine(worker, 'SF19 WASM');
        return;
      }
      worker.terminate();
    } catch (err) {
      console.warn('SF19 WASM attempt failed:', err);
    }
  }

  try {
    const res = await fetch('https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js');
    const code = await res.text();
    const blob = new Blob([code], { type: 'application/javascript' });
    const blobUrl = URL.createObjectURL(blob);
    const worker = new Worker(blobUrl);
    const ok = await waitForUciOk(worker, 7000);
    URL.revokeObjectURL(blobUrl);
    if (ok) {
      attachEngine(worker, 'SF10 JS');
      return;
    }
    worker.terminate();
  } catch (err) {
    console.error('Stockfish fallback failed:', err);
  }

  setEnginePillState('error', 'Engine Offline');
}

function attachEngine(worker, label) {
  stockfish = worker;
  engineName = label;
  stockfish.onmessage = e => handleEngineMessage(e.data);
  stockfish.postMessage('isready');
}

function queueEngineJob(job) {
  if (!stockfish || !engineReady) return;
  clearTimeout(engineSafetyTimer);
  pendingJob = job;
  stockfish.postMessage('stop');
  stockfish.postMessage('isready');
}

function handleEngineMessage(line) {
  if (typeof line !== 'string') return;

  if (line === 'readyok') {
    if (!engineReady) {
      engineReady = true;
      setEnginePillState('ready', `${engineName} Ready`);
      startPositionFlow();
      return;
    }

    if (pendingJob) {
      const job = pendingJob;
      pendingJob = null;
      engineTask = job.type;
      activeFen = job.fen;

      if (job.type === 'bot') {
        setEnginePillState('loading', 'Bot thinking...');
        stockfish.postMessage('setoption name MultiPV value 1');
        stockfish.postMessage(`setoption name Skill Level value ${job.skill}`);
        stockfish.postMessage(`position fen ${job.fen}`);
        stockfish.postMessage(`go depth ${job.depth}`);
        engineSafetyTimer = setTimeout(() => {
          if (engineTask === 'bot') stockfish.postMessage('stop');
        }, job.movetime || 650);
      } else if (job.type === 'review') {
        stockfish.postMessage('setoption name MultiPV value 2');
        stockfish.postMessage('setoption name Skill Level value 20');
        stockfish.postMessage(`position fen ${job.fen}`);
        stockfish.postMessage('go depth 12');
        engineSafetyTimer = setTimeout(() => {
          if (engineTask === 'review' && activeFen === job.fen) {
            stockfish.postMessage('stop');
          }
        }, 850);
      } else {
        const multiPv = prefs.lines ? 3 : 2;
        stockfish.postMessage(`setoption name MultiPV value ${multiPv}`);
        stockfish.postMessage('setoption name Skill Level value 20');
        stockfish.postMessage(`position fen ${job.fen}`);
        stockfish.postMessage(`go depth ${job.depth}`);
        engineSafetyTimer = setTimeout(() => {
          if (engineTask === 'analyze' && activeFen === job.fen) {
            stockfish.postMessage('stop');
          }
        }, job.movetime || 1250);
      }
    }
    return;
  }

  if (pendingJob !== null) return;

  if (engineTask === 'review' && reviewState) {
    handleReviewLine(line);
    return;
  }

  if (engineTask === 'bot') {
    if (line.startsWith('bestmove') && activeFen === game.fen()) {
      clearTimeout(engineSafetyTimer);
      const uci = line.split(' ')[1];
      engineTask = 'idle';
      if (uci && uci !== '(none)' && isBotTurn()) {
        tryMove(uci.slice(0, 2), uci.slice(2, 4), uci[4] || null, true, true);
      }
    }
    return;
  }

  if (engineTask !== 'analyze' || activeFen !== game.fen()) return;

  if (line.startsWith('info') && line.includes('score ')) {
    const parsed = parseInfoLine(line, activeFen);
    if (!parsed) return;

    const { pvNum, isBound, depth, scoreType, scoreVal, uciMoves } = parsed;
    if (isBound && engineLines[pvNum]) return;

    engineLines[pvNum] = {
      depth,
      scoreType,
      scoreVal,
      uciMoves,
      sanMoves: uciListToSan(activeFen, uciMoves.slice(0, 7))
    };

    if (pvNum === 1 || pvNum === 2) {
      savePositionCache(activeFen, pvNum, engineLines[pvNum], isBound);
    }

    const now = performance.now();
    if (now - lastUiDraw > 85 || depth >= 12) {
      lastUiDraw = now;
      if (engineLines[1]) {
        setEnginePillState('ready', `${engineName} · d${engineLines[1].depth}`);
        updateEvalBar(engineLines[1].scoreType, engineLines[1].scoreVal);

        const firstMove = engineLines[1].uciMoves[0];
        if (firstMove && firstMove.length >= 4 && !isBotTurn()) {
          bestMoveArrow = { from: firstMove.slice(0, 2), to: firstMove.slice(2, 4) };
          renderArrows();
        }
      }
      renderBestLines();
    }

    if (pvNum === 1 && depth >= 10 && !isBound) {
      classifyCurrentMove(engineLines[1]);
    }
  }

  if (line.startsWith('bestmove') && activeFen === game.fen()) {
    clearTimeout(engineSafetyTimer);
    engineTask = 'idle';
    if (engineLines[1]) {
      setEnginePillState('ready', `${engineName} · d${engineLines[1].depth}`);
      updateEvalBar(engineLines[1].scoreType, engineLines[1].scoreVal);
      const firstMove = engineLines[1].uciMoves[0];
      if (firstMove && firstMove.length >= 4 && !isBotTurn()) {
        bestMoveArrow = { from: firstMove.slice(0, 2), to: firstMove.slice(2, 4) };
        renderArrows();
      }
      renderBestLines();
      classifyCurrentMove(engineLines[1]);
    }
    if (isBotTurn()) scheduleBotMove();
  }
}

function parseInfoLine(line, fen) {
  const depthMatch = line.match(/depth (\d+)/);
  const pvNumMatch = line.match(/multipv (\d+)/);
  const scoreMatch = line.match(/score (cp|mate) (-?\d+)/);
  const pvMatch = line.match(/ pv (.+)/);
  if (!scoreMatch) return null;

  const sideToMove = fen.split(' ')[1];
  const turnMult = sideToMove === 'w' ? 1 : -1;
  const rawMoves = pvMatch ? pvMatch[1].trim().split(/\s+/) : [];
  const uciMoves = rawMoves.filter(tok => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(tok));

  return {
    pvNum: pvNumMatch ? parseInt(pvNumMatch[1], 10) : 1,
    isBound: line.includes('upperbound') || line.includes('lowerbound'),
    depth: depthMatch ? parseInt(depthMatch[1], 10) : 1,
    scoreType: scoreMatch[1],
    scoreVal: parseInt(scoreMatch[2], 10) * turnMult,
    uciMoves
  };
}

function savePositionCache(fen, pvNum, lineObj, isBound = false) {
  const prev = positionCache.get(fen) || {};
  if (pvNum === 1) {
    if (isBound && prev.top1 && !prev.top1Bound) return;
    prev.bestUci = lineObj.uciMoves[0] || prev.bestUci || '';
    prev.bestSan = (lineObj.sanMoves && lineObj.sanMoves[0]) || prev.bestSan || prev.bestUci;
    prev.top1 = { scoreType: lineObj.scoreType, scoreVal: lineObj.scoreVal };
    prev.top1Bound = isBound;
    prev.depth = Math.max(prev.depth || 0, lineObj.depth || 0);
  } else if (pvNum === 2) {
    if (isBound && prev.top2 && !prev.top2Bound) return;
    prev.top2 = { scoreType: lineObj.scoreType, scoreVal: lineObj.scoreVal };
    prev.top2Bound = isBound;
  }
  positionCache.set(fen, prev);
}

// ==========================================
// FULL GAME REVIEW + ESTIMATED GAME ELO
// ==========================================
function startFullReview() {
  if (reviewState) {
    cancelReview();
    return;
  }
  if (!engineReady) {
    feedback.textContent = 'Wait 1 sec — Stockfish is still loading!';
    return;
  }
  if (moveHistory.length === 0) {
    feedback.textContent = 'Play or import a game first to review it!';
    return;
  }

  stopAutoPlay();
  clearTimeout(botTimer);
  clearTimeout(engineSafetyTimer);

  moveHistory.forEach(m => {
    m.classification = null;
    m.evalAfter = null;
    m.preAnalysis = null;
  });
  accuracyStats = { w: null, b: null };
  estimatedElo = { w: null, b: null };
  lastAnimatedBadgeStep = -1;
  lastGraphSignature = '';

  const fens = [startFen, ...moveHistory.map(m => m.fenAfter)];
  reviewState = { fens, idx: 0 };

  btnReview.classList.add('reviewing');
  btnReview.innerHTML = `<span>Stop Review</span>`;
  reviewProgressWrap.classList.remove('hidden');
  updateReviewProgress(0, moveHistory.length);
  setEnginePillState('loading', 'Reviewing...');
  switchMobilePane('review-panel');
  renderBoard();
  runNextReviewFen();
}

function updateReviewProgress(done, total) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  reviewProgressFill.style.width = `${pct}%`;
  reviewProgressText.textContent = `Reviewing move ${done} / ${total} (${pct}%)`;
}

function cancelReview() {
  if (!reviewState) return;
  clearTimeout(engineSafetyTimer);
  reviewState = null;
  engineTask = 'idle';
  btnReview.classList.remove('reviewing');
  btnReview.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/></svg><span>Game Review</span>`;
  reviewProgressWrap.classList.add('hidden');
  if (stockfish) stockfish.postMessage('stop');
  startPositionFlow();
}

function completeReviewStep(idx, fen) {
  if (idx > 0) {
    const entry = moveHistory[idx - 1];
    const afterCache = positionCache.get(fen);
    if (afterCache && afterCache.top1) {
      entry.evalAfter = { ...afterCache.top1 };
      classifyEntry(entry, afterCache.top1, idx, false, afterCache);
    }
    updateReviewProgress(idx, moveHistory.length);
    recalculateAccuracyAndElo();
    renderMoveList();
    renderReviewReport(true);
  }
}

function runNextReviewFen() {
  if (!reviewState) return;

  if (reviewState.idx >= reviewState.fens.length) {
    finalizeReview();
    return;
  }

  const idx = reviewState.idx;
  const fen = reviewState.fens[idx];

  const temp = new Chess();
  if (!isEngineSafePosition(fen) || !temp.load(fen) || temp.game_over()) {
    if (temp.in_checkmate()) {
      const winnerSign = temp.turn() === 'w' ? -1 : 1;
      positionCache.set(fen, {
        top1: { scoreType: 'mate', scoreVal: winnerSign },
        bestUci: '',
        bestSan: '',
        depth: 99
      });
    } else {
      positionCache.set(fen, {
        top1: { scoreType: 'cp', scoreVal: 0 },
        bestUci: '',
        bestSan: '',
        depth: 99
      });
    }
    completeReviewStep(idx, fen);
    reviewState.idx++;
    setTimeout(runNextReviewFen, 0);
    return;
  }

  const legalCount = temp.moves().length;
  const existing = positionCache.get(fen);
  const hasTop2IfNeeded = legalCount <= 1 || existing?.top2 !== undefined;
  if (existing && existing.top1 && !existing.top1Bound && existing.depth >= 12 && hasTop2IfNeeded) {
    completeReviewStep(idx, fen);
    reviewState.idx++;
    setTimeout(runNextReviewFen, 0);
    return;
  }

  queueEngineJob({ type: 'review', fen });
}

function handleReviewLine(line) {
  if (!reviewState) return;
  const idx = reviewState.idx;
  const fen = reviewState.fens[idx];
  if (activeFen !== fen) return;

  if (line.startsWith('info') && line.includes('score ')) {
    const parsed = parseInfoLine(line, fen);
    if (!parsed) return;
    const sanMoves = uciListToSan(fen, parsed.uciMoves.slice(0, 3));
    savePositionCache(fen, parsed.pvNum, { ...parsed, sanMoves }, parsed.isBound);
  }

  if (line.startsWith('bestmove')) {
    clearTimeout(engineSafetyTimer);
    engineTask = 'idle';

    if (!positionCache.get(fen) || !positionCache.get(fen).top1) {
      const uci = line.split(' ')[1] || '';
      const san = uci && uci !== '(none)' ? (uciListToSan(fen, [uci])[0] || uci) : '';
      positionCache.set(fen, {
        top1: { scoreType: 'cp', scoreVal: 0 },
        bestUci: uci,
        bestSan: san,
        depth: 1
      });
    }

    completeReviewStep(idx, fen);
    reviewState.idx++;
    runNextReviewFen();
  }
}

function finalizeReview() {
  clearTimeout(engineSafetyTimer);
  reviewState = null;
  engineTask = 'idle';
  btnReview.classList.remove('reviewing');
  btnReview.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/></svg><span>Game Review</span>`;
  reviewProgressWrap.classList.add('hidden');
  setEnginePillState('ready', `${engineName} Ready`);

  lastGraphSignature = '';
  recalculateAccuracyAndElo();
  renderBoard();
  renderReviewReport(true);

  const cur = currentStep > 0 ? moveHistory[currentStep - 1] : null;
  triggerMoveFx(cur);
  startPositionFlow();
}

function estimateGameEloFromAccuracy(acc, nonBookCount, mistakes, misses, blunders, brilGreat) {
  if (acc === null || nonBookCount < 3) return null;
  const clamped = Math.max(30, Math.min(99.5, acc));
  let raw = 150 + 2600 * Math.pow((clamped - 30) / 69.5, 2.1);
  raw += Math.min(100, brilGreat * 30);
  raw -= Math.min(280, blunders * 75 + misses * 40 + mistakes * 20);
  if (blunders >= 1) {
    raw = Math.min(raw, 2000 - (blunders - 1) * 150);
  }
  raw = Math.max(100, Math.min(3000, raw));
  return Math.round(raw / 50) * 50;
}

function recalculateAccuracyAndElo() {
  const stats = {
    w: { wSum: 0, waSum: 0, hmDenom: 0, nonBook: 0, mistakes: 0, misses: 0, blunders: 0, brilGreat: 0 },
    b: { wSum: 0, waSum: 0, hmDenom: 0, nonBook: 0, mistakes: 0, misses: 0, blunders: 0, brilGreat: 0 }
  };

  moveHistory.forEach(entry => {
    const cls = entry.classification;
    if (!cls || typeof cls.winLoss !== 'number') return;

    const s = stats[entry.color];
    const wl = cls.winLoss;
    const wb = typeof cls.winBefore === 'number' ? cls.winBefore : 50;
    const moveAcc = Math.min(100, Math.max(0, 103.1668 * Math.exp(-0.04354 * wl) - 3.1669));

    // Discount dead-lost / garbage-time mop-up moves and book/forced moves,
    // while keeping full weight on real tactical phases and heavy weight on mistakes/blunders.
    let w;
    if (wb < 15 || wb > 95) {
      w = 0.3;
    } else {
      const tension = 4 * (wb / 100) * (1 - wb / 100);
      w = 0.55 + 0.6 * tension;
    }
    if (cls.key === 'book' || cls.key === 'forced') {
      w = Math.min(w, 0.35);
    } else {
      s.nonBook++;
    }
    if (wl >= 20) {
      w = Math.max(w, 1.4);
    } else if (wl >= 10) {
      w = Math.max(w, 1.05);
    }

    s.wSum += w;
    s.waSum += w * moveAcc;
    s.hmDenom += w / Math.max(moveAcc, 15);

    if (cls.key === 'mistake') s.mistakes++;
    else if (cls.key === 'miss') s.misses++;
    else if (cls.key === 'blunder') s.blunders++;
    else if (cls.key === 'brilliant' || cls.key === 'great') s.brilGreat++;
  });

  const calcSideAcc = s => {
    if (s.wSum <= 0) return null;
    const wMean = s.waSum / s.wSum;
    const hMean = s.wSum / s.hmDenom;
    return 0.75 * wMean + 0.25 * hMean;
  };

  const wAcc = calcSideAcc(stats.w);
  const bAcc = calcSideAcc(stats.b);

  accuracyStats.w = wAcc !== null ? wAcc.toFixed(1) : null;
  accuracyStats.b = bAcc !== null ? bAcc.toFixed(1) : null;

  estimatedElo.w = estimateGameEloFromAccuracy(wAcc, stats.w.nonBook, stats.w.mistakes, stats.w.misses, stats.w.blunders, stats.w.brilGreat);
  estimatedElo.b = estimateGameEloFromAccuracy(bAcc, stats.b.nonBook, stats.b.mistakes, stats.b.misses, stats.b.blunders, stats.b.brilGreat);

  renderPlayerBars();
}

function evalObjToGraphPct(ev) {
  if (!ev) return null;
  if (ev.scoreType === 'mate') return ev.scoreVal > 0 ? 100 : 0;
  const pct = 50 + 50 * (2 / (1 + Math.exp(-0.004 * ev.scoreVal)) - 1);
  return Math.max(3, Math.min(97, pct));
}

function jumpToNextByClassification(keys) {
  const keySet = new Set(Array.isArray(keys) ? keys : [keys]);
  const indices = [];
  moveHistory.forEach((m, i) => {
    if (m.classification && keySet.has(m.classification.key)) indices.push(i + 1);
  });
  if (indices.length === 0) return;
  const next = indices.find(step => step > currentStep) ?? indices[0];
  goToStep(next);
}

function renderReviewReport(forceRebuild = false) {
  const gradedCount = moveHistory.filter(m => m.classification).length;
  const hasBadMoves = moveHistory.some(
    m => m.classification && ['inaccuracy', 'mistake', 'miss', 'blunder'].includes(m.classification.key)
  );
  btnNextMistake.classList.toggle('hidden', !hasBadMoves);

  if (moveHistory.length === 0 || gradedCount === 0) {
    lastGraphSignature = '';
    reviewReportEl.innerHTML = `
      <div class="report-empty">
        <div class="report-empty-icon">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/></svg>
        </div>
        <div>
          Play a game or import from <b>Chess.com / Lichess</b>, then hit <b>Game Review</b> for Accuracy %, Estimated Game ELO, Eval Graph, and Coaching.
        </div>
        <button type="button" id="btn-load-opera" class="btn btn-sub">Load Sample: Morphy Opera Game</button>
      </div>
    `;
    const operaBtn = document.getElementById('btn-load-opera');
    if (operaBtn) {
      operaBtn.addEventListener('click', () => {
        if (importPgnOrFen(OPERA_GAME_PGN)) {
          startFullReview();
        }
      });
    }
    return;
  }

  const sig = `${moveHistory.length}:${gradedCount}:${accuracyStats.w}:${accuracyStats.b}:${playerNames.w}:${playerNames.b}`;
  const W = 280, H = 76;
  const stepX = moveHistory.length > 0 ? W / moveHistory.length : W;

  // Fast playhead update when stepping through moves without rebuilding graph DOM
  if (!forceRebuild && sig === lastGraphSignature) {
    const playhead = document.getElementById('eval-playhead');
    if (playhead) {
      const curX = (currentStep * stepX).toFixed(1);
      playhead.setAttribute('x1', curX);
      playhead.setAttribute('x2', curX);
      return;
    }
  }
  lastGraphSignature = sig;
  const prevScroll = reviewReportEl.scrollTop;

  const order = ['brilliant', 'great', 'best', 'excellent', 'good', 'book', 'forced', 'inaccuracy', 'mistake', 'miss', 'blunder'];
  const counts = { w: {}, b: {} };
  order.forEach(k => { counts.w[k] = 0; counts.b[k] = 0; });

  moveHistory.forEach(m => {
    if (m.classification && counts[m.color][m.classification.key] !== undefined) {
      counts[m.color][m.classification.key]++;
    }
  });

  const startCached = positionCache.get(startFen)?.top1;
  const pts = [evalObjToGraphPct(startCached) ?? 50];
  moveHistory.forEach(m => {
    const ev = m.evalAfter || positionCache.get(m.fenAfter)?.top1;
    const pct = evalObjToGraphPct(ev);
    pts.push(pct !== null ? pct : pts[pts.length - 1]);
  });

  const polyCoords = pts.map((pct, i) => `${(i * stepX).toFixed(1)},${(H - (pct / 100) * H).toFixed(1)}`).join(' ');
  const curX = (currentStep * stepX).toFixed(1);

  const rowsHtml = order.map(k => {
    const meta = MOVE_TYPES[k];
    const totalK = counts.w[k] + counts.b[k];
    if (k === 'forced' && totalK === 0) return '';
    return `
      <div class="report-row ${totalK > 0 ? 'clickable' : ''}" data-class-key="${k}" title="${totalK > 0 ? `Click to jump to ${meta.label} move` : ''}">
        <span class="report-count" style="color:${counts.w[k] ? meta.color : '#605c56'}">${counts.w[k]}</span>
        <span class="report-label">${meta.label}</span>
        <span class="report-icon">${getClassIconHtml(k)}</span>
        <span class="report-count" style="color:${counts.b[k] ? meta.color : '#605c56'}">${counts.b[k]}</span>
      </div>
    `;
  }).join('');

  reviewReportEl.innerHTML = `
    <div class="report-grid-2">
      <div class="stat-card">
        <div class="stat-card-player">${escapeHtml(playerNames.w)}</div>
        <div class="stat-card-acc" style="color:#f5f5f4">${accuracyStats.w ? accuracyStats.w + '%' : '—'}</div>
        <div class="stat-card-elo">${estimatedElo.w ? estimatedElo.w : '—'}</div>
        <div class="elo-caption">Est. Game ELO</div>
      </div>
      <div class="stat-card">
        <div class="stat-card-player">${escapeHtml(playerNames.b)}</div>
        <div class="stat-card-acc" style="color:#d6d3d1">${accuracyStats.b ? accuracyStats.b + '%' : '—'}</div>
        <div class="stat-card-elo">${estimatedElo.b ? estimatedElo.b : '—'}</div>
        <div class="elo-caption">Est. Game ELO</div>
      </div>
    </div>

    <div class="eval-graph-box" id="eval-graph-box" title="Click or drag to jump to any move">
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
        <rect width="${W}" height="${H}" fill="#1b1a17"/>
        <polygon points="0,${H} ${polyCoords} ${W},${H}" fill="#eae8e4"/>
        <line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" stroke="#57534e" stroke-dasharray="3,3" stroke-width="1"/>
        <line id="eval-hover-line" x1="-10" y1="0" x2="-10" y2="${H}" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
        <line id="eval-playhead" x1="${curX}" y1="0" x2="${curX}" y2="${H}" stroke="#81b64c" stroke-width="2.2"/>
      </svg>
      <div id="eval-tooltip" class="eval-tooltip hidden"></div>
    </div>

    <div class="report-table">${rowsHtml}</div>
  `;

  reviewReportEl.scrollTop = prevScroll;

  // Clickable breakdown rows
  reviewReportEl.querySelectorAll('.report-row.clickable').forEach(row => {
    row.addEventListener('click', () => jumpToNextByClassification(row.dataset.classKey));
  });

  // Interactive Eval Graph scrubbing + hover tooltip
  const graphBox = document.getElementById('eval-graph-box');
  const tooltip = document.getElementById('eval-tooltip');
  const hoverLine = document.getElementById('eval-hover-line');
  if (graphBox) {
    let scrubbing = false;
    const stepFromPointer = e => {
      const rect = graphBox.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      return { ratio, step: Math.round(ratio * moveHistory.length) };
    };
    const updateTooltip = e => {
      const { ratio, step } = stepFromPointer(e);
      if (hoverLine) {
        const hx = (ratio * W).toFixed(1);
        hoverLine.setAttribute('x1', hx);
        hoverLine.setAttribute('x2', hx);
      }
      if (tooltip) {
        if (step === 0) {
          tooltip.textContent = 'Start';
        } else {
          const entry = moveHistory[step - 1];
          const ev = entry.evalAfter || positionCache.get(entry.fenAfter)?.top1;
          const evStr = ev ? formatScore(ev.scoreType, ev.scoreVal) : '—';
          tooltip.textContent = `${entry.san} · ${evStr}`;
        }
        tooltip.style.left = `${Math.max(14, Math.min(86, ratio * 100))}%`;
        tooltip.classList.remove('hidden');
      }
    };

    graphBox.addEventListener('pointerdown', e => {
      scrubbing = true;
      graphBox.setPointerCapture(e.pointerId);
      const { step } = stepFromPointer(e);
      goToStep(step);
    });
    graphBox.addEventListener('pointermove', e => {
      updateTooltip(e);
      if (scrubbing) {
        const { step } = stepFromPointer(e);
        goToStep(step);
      }
    });
    graphBox.addEventListener('pointerup', e => {
      scrubbing = false;
      if (graphBox.hasPointerCapture(e.pointerId)) graphBox.releasePointerCapture(e.pointerId);
    });
    graphBox.addEventListener('pointerleave', () => {
      scrubbing = false;
      if (tooltip) tooltip.classList.add('hidden');
      if (hoverLine) {
        hoverLine.setAttribute('x1', '-10');
        hoverLine.setAttribute('x2', '-10');
      }
    });
  }
}

// ==========================================
// POSITION FLOW & BOT LOGIC
// ==========================================
function startPositionFlow() {
  if (reviewState) return;
  clearTimeout(botTimer);
  clearTimeout(engineSafetyTimer);
  engineLines = {};
  bestMoveArrow = null;
  renderArrows();
  renderBestLines();

  if (!isEngineSafePosition()) {
    if (stockfish) stockfish.postMessage('stop');
    pendingJob = null;
    setEnginePillState('ready', 'Custom Pos');
    return;
  }

  if (game.game_over()) {
    if (stockfish) stockfish.postMessage('stop');
    pendingJob = null;
    if (game.in_checkmate()) {
      const winnerSign = game.turn() === 'w' ? -1 : 1;
      updateEvalBar('mate', winnerSign, true);
      classifyCurrentMove({ scoreType: 'mate', scoreVal: winnerSign });
    } else {
      updateEvalBar('cp', 0, false, true);
      classifyCurrentMove({ scoreType: 'cp', scoreVal: 0 });
    }
    setEnginePillState('ready', 'Game Over');
    return;
  }

  if (flaggedWinner) {
    if (stockfish) stockfish.postMessage('stop');
    pendingJob = null;
    setEnginePillState('ready', 'Time Out');
    return;
  }

  if (!stockfish || !engineReady) return;

  if (isBotTurn()) {
    const needQuickEval = prefs.feedback || prefs.evalBar || prefs.lines;
    if (needQuickEval && currentStep > 0 && !moveHistory[currentStep - 1].classification) {
      queueEngineJob({ type: 'analyze', fen: game.fen(), depth: 10, movetime: 450 });
    } else {
      scheduleBotMove();
    }
    return;
  }

  queueEngineJob({ type: 'analyze', fen: game.fen(), depth: 14, movetime: 1250 });
}

function scheduleBotMove() {
  clearTimeout(botTimer);
  if (!isBotTurn()) return;

  const lvl = BOT_LEVELS[botLevelEl.value] || BOT_LEVELS[3];
  setEnginePillState('loading', 'Bot thinking...');

  const fxWait = Math.max(0, fxHoldUntil - performance.now());

  if (lvl.blunderChance > 0 && Math.random() < lvl.blunderChance) {
    botTimer = setTimeout(() => {
      if (!isBotTurn()) return;
      const legal = game.moves({ verbose: true });
      if (legal.length === 0) return;
      const pick = legal[Math.floor(Math.random() * legal.length)];
      tryMove(pick.from, pick.to, pick.promotion || null, true, true);
    }, Math.max(320, fxWait));
    return;
  }

  botTimer = setTimeout(() => {
    if (!isBotTurn()) return;
    queueEngineJob({
      type: 'bot',
      fen: game.fen(),
      skill: lvl.skill,
      depth: lvl.depth,
      movetime: lvl.movetime
    });
  }, Math.max(180, fxWait));
}

// ==========================================
// MOVE CLASSIFICATION + COACH EXPLANATIONS
// ==========================================
function scoreToWinPct(scoreObj, moverColor) {
  if (!scoreObj) return 50;
  const pov = moverColor === 'w' ? scoreObj.scoreVal : -scoreObj.scoreVal;
  if (scoreObj.scoreType === 'mate') return pov > 0 ? 100 : 0;
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * pov)) - 1);
}

function isPieceSacrifice(entry) {
  if (!entry.piece || !entry.fenAfter) return false;
  const movedVal = PIECE_VAL[entry.piece] || 0;
  const capturedVal = PIECE_VAL[entry.captured] || 0;
  if (movedVal < 3 || movedVal <= capturedVal) return false;

  const temp = new Chess();
  if (!temp.load(entry.fenAfter)) return false;

  const oppResponses = temp.moves({ verbose: true }).filter(m => m.to === entry.to);
  if (oppResponses.length === 0) return false;

  const attackedByCheaper = oppResponses.some(m => (PIECE_VAL[m.piece] || 0) < movedVal);
  if (attackedByCheaper) return true;

  temp.move(oppResponses[0]);
  const recaptures = temp.moves({ verbose: true }).filter(m => m.to === entry.to);
  return recaptures.length === 0;
}

function pickBestPreAnalysis(entry) {
  const cached = positionCache.get(entry.fenBefore);
  const inline = entry.preAnalysis;
  if (cached && inline) {
    return (cached.depth || 0) >= (inline.depth || 0) ? cached : inline;
  }
  return cached || inline || null;
}

function classifyEntry(entry, afterScore, stepNum, triggerLiveUi = true, afterCacheObj = null) {
  if (!entry || entry.isIllegal) return;
  const pre = pickBestPreAnalysis(entry);
  if (!pre || !pre.top1) return;

  const mover = entry.color;
  const playedUci = entry.from + entry.to + (entry.promotion || '');
  const isBest = playedUci === pre.bestUci;

  const beforeChess = new Chess();
  const legalMovesCount = beforeChess.load(entry.fenBefore) ? beforeChess.moves().length : 2;

  const winBefore = scoreToWinPct(pre.top1, mover);
  const winAfter = scoreToWinPct(afterScore, mover);
  let winLoss = Math.max(0, winBefore - winAfter);
  const secondWin = pre.top2 ? scoreToWinPct(pre.top2, mover) : null;

  const afterChess = new Chess();
  const isMate = afterChess.load(entry.fenAfter) && afterChess.in_checkmate();
  const hadForcedMate = pre.top1.scoreType === 'mate' && (mover === 'w' ? pre.top1.scoreVal > 0 : pre.top1.scoreVal < 0);
  const stillForcedMate = afterScore.scoreType === 'mate' && (mover === 'w' ? afterScore.scoreVal > 0 : afterScore.scoreVal < 0);

  const { isBook, openingName } = getBookInfoAt(stepNum);

  let key = 'good';
  if (isMate) {
    key = isPieceSacrifice(entry) ? 'brilliant' : 'best';
  } else if (legalMovesCount === 1) {
    key = 'forced';
    winLoss = 0;
  } else if ((isBest || winLoss <= 2.2) && winBefore < 92 && winAfter >= 42 && isPieceSacrifice(entry)) {
    key = 'brilliant';
  } else if (isBook && winLoss <= 5.5 && winAfter >= 35) {
    key = 'book';
  } else if ((isBest || winLoss <= 1.2) && secondWin !== null && (winBefore - secondWin) >= 12) {
    key = 'great';
  } else if (isBest || winLoss <= 0.8) {
    key = 'best';
  } else if (winLoss <= 2.5) {
    key = 'excellent';
  } else if (winLoss <= 5.5) {
    key = 'good';
  } else if (hadForcedMate && !stillForcedMate && winAfter >= 55) {
    key = 'miss';
  } else if (winLoss <= 10.5) {
    key = 'inaccuracy';
  } else if (winBefore >= 68 && winLoss >= 13 && winAfter >= 35) {
    key = 'miss';
  } else if (winLoss <= 20.0) {
    key = 'mistake';
  } else {
    key = 'blunder';
  }

  const afterCache = afterCacheObj || positionCache.get(entry.fenAfter);
  const { detail, bestNote } = generateMoveExplanation(
    entry, key, pre, afterCache, stepNum, openingName, hadForcedMate, stillForcedMate
  );

  const wasAlreadyClassified = !!entry.classification;
  entry.evalAfter = { ...afterScore };
  entry.classification = {
    key,
    detail,
    bestNote,
    winLoss,
    winBefore,
    bestUci: pre.bestUci || '',
    bestSan: pre.bestSan || ''
  };

  if (triggerLiveUi) {
    recalculateAccuracyAndElo();
    renderBoard();
    if (!wasAlreadyClassified) {
      triggerMoveFx(entry);
    }
  }
}

function classifyCurrentMove(afterScore) {
  if (currentStep === 0) return;
  const entry = moveHistory[currentStep - 1];
  if (!entry || entry.classification) return;
  const afterCache = positionCache.get(entry.fenAfter);
  classifyEntry(entry, afterScore, currentStep, true, afterCache);
}

// ==========================================
// CAPTURED PIECES & PLAYER BARS
// ==========================================
function getPlayerAvatarSvg(isBot) {
  if (isBot) {
    return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a1 1 0 0 1 1 1v1.07A7 7 0 0 1 19 11v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-5a7 7 0 0 1 6-6.93V3a1 1 0 0 1 1-1zm-2.5 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-5.5 5h6v1.5H9V16z"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.42 0-8 2.24-8 5v2h16v-2c0-2.76-3.58-5-8-5z"/></svg>`;
}

function renderPlayerBars() {
  const topColor = flipped ? 'w' : 'b';
  const botColor = flipped ? 'b' : 'w';
  const turn = game.turn();
  const isActiveGame = !safeGameOver() && !flaggedWinner && currentStep === moveHistory.length;
  const aiSide = isBotMode() ? (playerColorEl.value === 'w' ? 'b' : 'w') : null;

  topAvatar.className = `player-avatar ${topColor === 'w' ? 'white-avatar' : 'black-avatar'}`;
  bottomAvatar.className = `player-avatar ${botColor === 'w' ? 'white-avatar' : 'black-avatar'}`;
  topAvatar.innerHTML = getPlayerAvatarSvg(aiSide === topColor);
  bottomAvatar.innerHTML = getPlayerAvatarSvg(aiSide === botColor);

  topPlayerBar.classList.toggle('active-turn', isActiveGame && turn === topColor);
  bottomPlayerBar.classList.toggle('active-turn', isActiveGame && turn === botColor);

  topName.textContent = playerNames[topColor];
  bottomName.textContent = playerNames[botColor];

  updateAccPill(topAcc, accuracyStats[topColor]);
  updateAccPill(bottomAcc, accuracyStats[botColor]);

  const startCounts = { p: 8, n: 2, b: 2, r: 2, q: 1 };
  const current = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
  let matW = 0, matB = 0;

  game.board().forEach(row => {
    row.forEach(p => {
      if (!p || p.type === 'k') return;
      current[p.color][p.type]++;
      if (p.color === 'w') matW += PIECE_VAL[p.type];
      else matB += PIECE_VAL[p.type];
    });
  });

  const capBy = { w: [], b: [] };
  ['q', 'r', 'b', 'n', 'p'].forEach(type => {
    const missingB = Math.max(0, startCounts[type] - current.b[type]);
    const missingW = Math.max(0, startCounts[type] - current.w[type]);
    for (let i = 0; i < missingB; i++) capBy.w.push({ color: 'b', type });
    for (let i = 0; i < missingW; i++) capBy.b.push({ color: 'w', type });
  });

  fillCapturedEl(topCaptured, capBy[topColor], topColor === 'w' ? matW - matB : matB - matW);
  fillCapturedEl(bottomCaptured, capBy[botColor], botColor === 'w' ? matW - matB : matB - matW);
  renderClocks();
}

function updateAccPill(el, val) {
  if (val === null || !prefs.feedback) {
    el.classList.add('hidden');
    return;
  }
  el.textContent = `${val}%`;
  el.classList.remove('hidden');
  el.classList.toggle('good-acc', parseFloat(val) >= 80);
}

function fillCapturedEl(el, pieces, diff) {
  el.innerHTML = '';
  pieces.forEach(p => {
    const img = document.createElement('img');
    img.src = getPieceImgUrl(p.color, p.type);
    img.className = 'cap-piece';
    img.alt = p.type;
    el.appendChild(img);
  });
  if (diff > 0) {
    const span = document.createElement('span');
    span.className = 'mat-diff';
    span.textContent = `+${diff}`;
    el.appendChild(span);
  }
}

// ==========================================
// IMPORT / EXPORT (PGN, FEN, CHESS.COM, LICHESS)
// ==========================================
function stripPgnAnnotations(raw) {
  let out = '';
  let inTag = false;
  let inBrace = false;
  let parenDepth = 0;
  let inLineComment = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inLineComment) {
      if (ch === '\n') {
        inLineComment = false;
        out += ch;
      }
      continue;
    }
    if (inBrace) {
      if (ch === '}') inBrace = false;
      continue;
    }
    if (inTag) {
      out += ch;
      if (ch === ']') inTag = false;
      continue;
    }
    if (ch === '[') {
      inTag = true;
      out += ch;
      continue;
    }
    if (ch === '{') {
      inBrace = true;
      continue;
    }
    if (ch === ';') {
      inLineComment = true;
      continue;
    }
    if (ch === '(') {
      parenDepth++;
      continue;
    }
    if (ch === ')') {
      if (parenDepth > 0) parenDepth--;
      continue;
    }
    if (parenDepth === 0) out += ch;
  }

  let cleaned = out.replace(/\$\d+/g, '').replace(/\r\n/g, '\n').trim();
  // chess.js 0.10.3 requires a blank line (\n\n) between PGN [Header] tags and movetext
  const lines = cleaned.split('\n');
  let lastHeaderIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*\[[^\]]+\]\s*$/.test(lines[i])) lastHeaderIdx = i;
    else if (lines[i].trim() !== '') break;
  }
  if (lastHeaderIdx !== -1 && lastHeaderIdx + 1 < lines.length) {
    const headerPart = lines.slice(0, lastHeaderIdx + 1).join('\n');
    const bodyPart = lines.slice(lastHeaderIdx + 1).join('\n').trim();
    cleaned = bodyPart ? `${headerPart}\n\n${bodyPart}` : headerPart;
  }
  return cleaned;
}

function buildCurrentPgn() {
  const temp = new Chess();
  if (startFen !== DEFAULT_FEN) {
    temp.load(startFen);
    temp.header('SetUp', '1', 'FEN', startFen);
  }
  temp.header('White', playerNames.w, 'Black', playerNames.b);
  for (const m of moveHistory) {
    if (m.isIllegal) break;
    temp.move({ from: m.from, to: m.to, promotion: m.promotion || undefined });
  }
  return temp.pgn();
}

function importPgnOrFen(rawText, customNames = null, flipToColor = null) {
  const text = rawText.replace(/^\uFEFF/, '').trim();
  if (!text) {
    ioMsg.textContent = 'Paste a PGN or FEN first!';
    return false;
  }

  cancelReview();
  stopAutoPlay();
  resetClocks();

  const fenTry = new Chess();
  if (!text.includes('\n') && text.split(/\s+/).length >= 4 && fenTry.load(text)) {
    startFen = fenTry.fen();
    game.load(startFen);
    moveHistory = [];
    currentStep = 0;
    playerNames = customNames || { w: 'White', b: 'Black' };
    accuracyStats = { w: null, b: null };
    estimatedElo = { w: null, b: null };
    if (flipToColor) flipped = flipToColor === 'b';
    setMode('analysis', true);
    finishImportUI();
    return true;
  }

  const cleaned = stripPgnAnnotations(text);
  const pgnChess = new Chess();
  if (!pgnChess.load_pgn(cleaned, { sloppy: true })) {
    ioMsg.textContent = 'Could not read that PGN or FEN.';
    return false;
  }

  const headers = pgnChess.header();
  const initialFen = headers.FEN || DEFAULT_FEN;
  const verboseMoves = pgnChess.history({ verbose: true });

  const replay = new Chess();
  if (!replay.load(initialFen)) {
    ioMsg.textContent = 'Invalid starting FEN inside PGN.';
    return false;
  }

  const builtHistory = [];
  for (const m of verboseMoves) {
    const fenBefore = replay.fen();
    const res = replay.move({ from: m.from, to: m.to, promotion: m.promotion });
    if (!res) break;
    builtHistory.push({
      from: res.from,
      to: res.to,
      promotion: res.promotion || null,
      piece: res.piece,
      captured: res.captured || null,
      san: res.san,
      flags: res.flags || '',
      color: res.color,
      isIllegal: false,
      fenBefore,
      fenAfter: replay.fen(),
      preAnalysis: null,
      evalAfter: null,
      classification: null
    });
  }

  startFen = initialFen;
  moveHistory = builtHistory;
  currentStep = builtHistory.length;
  game.load(replay.fen());
  playerNames = customNames || {
    w: headers.White || 'White',
    b: headers.Black || 'Black'
  };
  accuracyStats = { w: null, b: null };
  estimatedElo = { w: null, b: null };
  if (flipToColor) flipped = flipToColor === 'b';

  setMode('analysis', true);
  finishImportUI();
  return true;
}

function finishImportUI() {
  selectedSquare = null;
  warningMsg = null;
  dangerSquare = null;
  hintArrow = null;
  toastDismissed = false;
  lastAnimatedBadgeStep = -1;
  lastGraphSignature = '';
  clearAnnotations();
  updateEvalBar('cp', 0);
  ioModal.classList.add('hidden');
  renderBoard();
  renderGameOverToast();
  startPositionFlow();
}

async function fetchChessComGames() {
  const user = chesscomUserEl.value.trim().toLowerCase();
  if (!user) return;
  const seq = ++fetchSeq.chesscom;

  chesscomStatus.textContent = 'Fetching archives from Chess.com...';
  chesscomGamesEl.innerHTML = '';

  try {
    const archRes = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(user)}/games/archives`);
    if (seq !== fetchSeq.chesscom) return;
    if (!archRes.ok) throw new Error('User not found on Chess.com');
    const archData = await archRes.json();
    const archives = archData.archives || [];
    if (archives.length === 0) throw new Error('No public games found');

    let games = [];
    for (let i = archives.length - 1; i >= 0 && games.length < 15; i--) {
      const mRes = await fetch(archives[i]);
      if (seq !== fetchSeq.chesscom) return;
      if (!mRes.ok) continue;
      const mData = await mRes.json();
      const std = (mData.games || []).filter(g => g.rules === 'chess' && g.pgn).reverse();
      games = games.concat(std);
    }
    if (seq !== fetchSeq.chesscom) return;

    games = games.slice(0, 15);
    if (games.length === 0) throw new Error('No standard chess games found');

    chesscomStatus.textContent = `Loaded ${games.length} recent games (click to import):`;
    games.forEach(g => {
      const isWhite = g.white.username.toLowerCase() === user;
      const myResult = isWhite ? g.white.result : g.black.result;
      const resType = myResult === 'win' ? 'win' : ['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient'].includes(myResult) ? 'draw' : 'loss';
      const dateStr = g.end_time ? new Date(g.end_time * 1000).toLocaleDateString() : '';

      const card = document.createElement('div');
      card.className = 'game-card';
      card.innerHTML = `
        <div>
          <div class="game-card-players">${escapeHtml(g.white.username)} (${escapeHtml(g.white.rating)}) vs ${escapeHtml(g.black.username)} (${escapeHtml(g.black.rating)})</div>
          <div class="game-card-meta">${escapeHtml(g.time_class || 'chess')} • ${escapeHtml(dateStr)}</div>
        </div>
        <span class="game-res-badge res-${resType}">${resType.toUpperCase()}</span>
      `;
      card.addEventListener('click', () => {
        importPgnOrFen(
          g.pgn,
          { w: `${g.white.username} (${g.white.rating})`, b: `${g.black.username} (${g.black.rating})` },
          isWhite ? 'w' : 'b'
        );
      });
      chesscomGamesEl.appendChild(card);
    });
  } catch (err) {
    if (seq !== fetchSeq.chesscom) return;
    chesscomStatus.textContent = `Error: ${err.message}`;
  }
}

async function fetchLichessGames() {
  const user = lichessUserEl.value.trim();
  if (!user) return;
  const seq = ++fetchSeq.lichess;

  lichessStatus.textContent = 'Fetching games from Lichess...';
  lichessGamesEl.innerHTML = '';

  try {
    const url = `https://lichess.org/api/games/user/${encodeURIComponent(user)}?max=15&pgnInJson=true&opening=true`;
    const res = await fetch(url, { headers: { Accept: 'application/x-ndjson' } });
    if (seq !== fetchSeq.lichess) return;
    if (!res.ok) throw new Error('User not found on Lichess');

    const raw = await res.text();
    if (seq !== fetchSeq.lichess) return;

    const games = raw
      .trim()
      .split('\n')
      .filter(Boolean)
      .map(line => JSON.parse(line))
      .filter(g => g.variant === 'standard' && g.pgn);

    if (games.length === 0) throw new Error('No standard public games found');

    lichessStatus.textContent = `Loaded ${games.length} recent games (click to import):`;
    games.forEach(g => {
      const wName = g.players.white.user ? g.players.white.user.name : 'AI';
      const bName = g.players.black.user ? g.players.black.user.name : 'AI';
      const wRat = g.players.white.rating ? ` (${g.players.white.rating})` : '';
      const bRat = g.players.black.rating ? ` (${g.players.black.rating})` : '';
      const isWhite = wName.toLowerCase() === user.toLowerCase();

      let resType = 'draw';
      if (g.winner) {
        resType = (g.winner === 'white' && isWhite) || (g.winner === 'black' && !isWhite) ? 'win' : 'loss';
      }
      const dateStr = g.createdAt ? new Date(g.createdAt).toLocaleDateString() : '';

      const card = document.createElement('div');
      card.className = 'game-card';
      card.innerHTML = `
        <div>
          <div class="game-card-players">${escapeHtml(wName + wRat)} vs ${escapeHtml(bName + bRat)}</div>
          <div class="game-card-meta">${escapeHtml(g.speed || 'standard')} • ${escapeHtml(dateStr)}</div>
        </div>
        <span class="game-res-badge res-${resType}">${resType.toUpperCase()}</span>
      `;
      card.addEventListener('click', () => {
        importPgnOrFen(
          g.pgn,
          { w: `${wName}${wRat}`, b: `${bName}${bRat}` },
          isWhite ? 'w' : 'b'
        );
      });
      lichessGamesEl.appendChild(card);
    });
  } catch (err) {
    if (seq !== fetchSeq.lichess) return;
    lichessStatus.textContent = `Error: ${err.message}`;
  }
}

// ==========================================
// HELPERS, EVAL BAR & BEST LINES
// ==========================================
function uciListToSan(fen, uciMoves) {
  const temp = new Chess();
  if (!temp.load(fen)) return [];
  const sanList = [];
  for (const uci of uciMoves) {
    const m = temp.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci[4] || undefined
    });
    if (!m) break;
    sanList.push(m.san);
  }
  return sanList;
}

function formatScore(scoreType, scoreVal) {
  if (scoreType === 'mate') {
    const sign = scoreVal >= 0 ? '' : '-';
    return `${sign}M${Math.abs(Math.round(scoreVal))}`;
  }
  const pawns = scoreVal / 100;
  return (pawns > 0 ? '+' : '') + pawns.toFixed(1);
}

function updateEvalBar(scoreType, scoreVal, isCheckmate = false, isDraw = false) {
  let whitePct = 50;
  let label = '0.0';
  let blackWinning = false;

  if (isCheckmate) {
    whitePct = scoreVal > 0 ? 100 : 0;
    label = scoreVal > 0 ? '1-0' : '0-1';
    blackWinning = scoreVal < 0;
  } else if (isDraw) {
    whitePct = 50;
    label = '½-½';
    blackWinning = false;
  } else if (scoreType === 'mate') {
    whitePct = scoreVal > 0 ? 100 : 0;
    label = `M${Math.abs(scoreVal)}`;
    blackWinning = scoreVal < 0;
  } else {
    const pawns = scoreVal / 100;
    whitePct = 50 + 50 * (2 / (1 + Math.exp(-0.4 * pawns)) - 1);
    whitePct = Math.max(4, Math.min(96, whitePct));
    label = Math.abs(pawns).toFixed(1);
    blackWinning = scoreVal < 0;
  }

  evalBar.classList.toggle('flipped', flipped);
  evalFill.style.height = `${whitePct}%`;
  evalScore.textContent = label;
  evalScore.classList.toggle('top', flipped ? !blackWinning : blackWinning);
}

function syncEvalBarFromState() {
  evalBar.classList.toggle('flipped', flipped);
  const entry = currentStep > 0 ? moveHistory[currentStep - 1] : null;
  const cached = positionCache.get(game.fen());

  if (isEngineSafePosition() && game.in_checkmate()) {
    const winnerSign = game.turn() === 'w' ? -1 : 1;
    updateEvalBar('mate', winnerSign, true);
  } else if (isEngineSafePosition() && game.game_over()) {
    updateEvalBar('cp', 0, false, true);
  } else if (entry && entry.evalAfter) {
    updateEvalBar(entry.evalAfter.scoreType, entry.evalAfter.scoreVal);
  } else if (cached && cached.top1) {
    updateEvalBar(cached.top1.scoreType, cached.top1.scoreVal);
  } else if (currentStep === 0) {
    updateEvalBar('cp', 0);
  }
}

function renderBestLines() {
  bestLinesEl.innerHTML = '';

  if (reviewState) {
    bestLinesEl.innerHTML = `<div class="line-moves" style="padding:4px 6px;color:#bef264;">Scanning moves for Game Review...</div>`;
    return;
  }
  if (isBotTurn()) {
    bestLinesEl.innerHTML = `<div class="line-moves" style="padding:4px 6px;color:var(--text-muted);">Stockfish is thinking...</div>`;
    return;
  }

  const nums = [1, 2, 3].filter(n => engineLines[n]);
  if (nums.length === 0) {
    bestLinesEl.innerHTML = `<div class="line-moves" style="padding:4px 6px;color:var(--text-muted);">${
      safeGameOver() || flaggedWinner ? 'Game finished' : 'Calculating lines...'
    }</div>`;
    return;
  }

  nums.forEach(n => {
    const data = engineLines[n];
    const row = document.createElement('div');
    row.className = 'engine-line';
    row.title = 'Click to play top move in this line';

    const badge = document.createElement('span');
    badge.className = 'line-score ' + (data.scoreVal >= 0 ? 'white' : 'black');
    badge.textContent = formatScore(data.scoreType, data.scoreVal);

    const movesSpan = document.createElement('span');
    movesSpan.className = 'line-moves';
    movesSpan.textContent = data.sanMoves.join(' ');

    row.appendChild(badge);
    row.appendChild(movesSpan);

    row.addEventListener('click', () => {
      const first = data.uciMoves[0];
      if (!first || safeGameOver() || flaggedWinner || isBotTurn()) return;
      tryMove(first.slice(0, 2), first.slice(2, 4), first[4] || null, true);
    });

    bestLinesEl.appendChild(row);
  });
}

// ==========================================
// MODE, SETTINGS & NAVIGATION ACTIONS
// ==========================================
function setMode(mode, skipNewGame = false) {
  gameModeEl.value = mode;
  const vsBot = mode === 'bot';
  modeBtnAnalysis.classList.toggle('active', !vsBot);
  modeBtnBot.classList.toggle('active', vsBot);
  botInlineControls.classList.toggle('hidden', !vsBot);
  if (!skipNewGame) {
    flipped = vsBot && playerColorEl.value === 'b';
    newGame();
  }
}

function switchMobilePane(paneId) {
  document.querySelectorAll('.mobile-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.pane === paneId);
  });
  document.querySelectorAll('.side-card').forEach(card => {
    card.classList.toggle('active-pane', card.id === paneId);
  });
}

function stopAutoPlay() {
  if (!autoPlayTimer) return;
  clearInterval(autoPlayTimer);
  autoPlayTimer = null;
  iconPlay.classList.remove('hidden');
  iconPause.classList.add('hidden');
}

function toggleAutoPlay() {
  if (autoPlayTimer) {
    stopAutoPlay();
    return;
  }
  if (moveHistory.length === 0 || reviewState) return;
  if (currentStep >= moveHistory.length) {
    goToStep(0);
  }
  iconPlay.classList.add('hidden');
  iconPause.classList.remove('hidden');
  autoPlayTimer = setInterval(() => {
    if (currentStep >= moveHistory.length || reviewState) {
      stopAutoPlay();
      return;
    }
    goToStep(currentStep + 1);
  }, 850);
}

function undoMove() {
  if (reviewState || moveHistory.length === 0) return;
  stopAutoPlay();
  clearTimeout(botTimer);

  let targetStep = Math.max(0, currentStep - 1);
  if (isBotMode()) {
    const humanColor = playerColorEl.value;
    if (currentStep === moveHistory.length && game.turn() === humanColor && currentStep >= 2) {
      targetStep = currentStep - 2;
    } else if (currentStep === moveHistory.length && game.turn() !== humanColor) {
      targetStep = currentStep - 1;
    }
  }

  moveHistory = moveHistory.slice(0, targetStep);
  currentStep = targetStep;
  if (currentStep === 0) game.load(startFen);
  else game.load(moveHistory[currentStep - 1].fenAfter);

  selectedSquare = null;
  warningMsg = null;
  dangerSquare = null;
  hintArrow = null;
  flaggedWinner = null;
  toastDismissed = false;
  lastAnimatedBadgeStep = -1;
  lastGraphSignature = '';
  clearAnnotations();
  recalculateAccuracyAndElo();
  renderBoard();
  renderGameOverToast();
  syncClockLoop();
  startPositionFlow();
}

function showHint() {
  if (reviewState || safeGameOver() || flaggedWinner) return;
  const cached = positionCache.get(game.fen());
  const topMove = engineLines[1]?.uciMoves?.[0] || cached?.bestUci;
  if (topMove && topMove.length >= 4) {
    hintArrow = { from: topMove.slice(0, 2), to: topMove.slice(2, 4) };
    renderArrows();
  } else if (engineReady) {
    feedback.textContent = 'Calculating hint...';
    startPositionFlow();
  }
}

// ==========================================
// BOARD, DRAG/DROP, ANIMATIONS & ARROWS
// ==========================================
function findKingSquare(color) {
  const pos = game.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = pos[r][c];
      if (p && p.type === 'k' && p.color === color) return files[c] + (8 - r);
    }
  }
  return null;
}

function getSquareFromPoint(x, y) {
  const rect = board.getBoundingClientRect();
  if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) return null;
  const visCol = Math.floor(((x - rect.left) / rect.width) * 8);
  const visRow = Math.floor(((y - rect.top) / rect.height) * 8);
  const col = flipped ? 7 - visCol : visCol;
  const row = flipped ? 7 - visRow : visRow;
  return files[col] + (8 - row);
}

function getAnnotationColor(e, isArrow) {
  if (e.shiftKey) return isArrow ? '#81b64c' : 'rgba(129, 182, 76, 0.55)';
  if (e.ctrlKey) return isArrow ? '#38bdf8' : 'rgba(56, 189, 248, 0.55)';
  if (e.altKey) return isArrow ? '#facc15' : 'rgba(250, 204, 21, 0.55)';
  return isArrow ? '#f59e0b' : 'rgba(235, 97, 80, 0.65)';
}

function clearAnnotations() {
  if (markedSquares.size === 0 && userArrows.length === 0) return;
  markedSquares.clear();
  userArrows = [];
  renderArrows();
}

function renderBoard(opts = {}) {
  board.innerHTML = '';
  const position = game.board();
  const lastMove = currentStep > 0 ? moveHistory[currentStep - 1] : null;
  const checkKingSq = isEngineSafePosition() && game.in_check() ? findKingSquare(game.turn()) : null;
  const legalMoves = selectedSquare && isEngineSafePosition()
    ? game.moves({ square: selectedSquare, verbose: true })
    : [];

  const shouldPopBadge =
    prefs.feedback &&
    lastMove &&
    lastMove.classification &&
    currentStep !== lastAnimatedBadgeStep;

  if (prefs.feedback && lastMove && lastMove.classification) {
    lastAnimatedBadgeStep = currentStep;
  } else if (!lastMove || !lastMove.classification) {
    lastAnimatedBadgeStep = -1;
  }

  for (let visRow = 0; visRow < 8; visRow++) {
    for (let visCol = 0; visCol < 8; visCol++) {
      const row = flipped ? 7 - visRow : visRow;
      const col = flipped ? 7 - visCol : visCol;

      const square = document.createElement('div');
      const squareName = files[col] + (8 - row);

      square.dataset.square = squareName;
      square.classList.add('square');
      square.classList.add((row + col) % 2 === 0 ? 'light' : 'dark');

      if (lastMove && (squareName === lastMove.from || squareName === lastMove.to)) {
        square.classList.add('last-move');
      }
      if (squareName === selectedSquare) square.classList.add('selected');
      if (squareName === checkKingSq) square.classList.add('in-check');
      if (squareName === dangerSquare) square.classList.add('king-danger');

      if (markedSquares.has(squareName)) {
        const mark = document.createElement('div');
        mark.className = 'square-mark';
        mark.style.backgroundColor = markedSquares.get(squareName);
        square.appendChild(mark);
      }

      const legalMatch = legalMoves.find(m => m.to === squareName);
      if (legalMatch) {
        square.classList.add(legalMatch.captured ? 'legal-capture' : 'legal-dot');
      }

      if (visCol === 0) {
        const rank = document.createElement('span');
        rank.className = 'coord coord-rank';
        rank.textContent = 8 - row;
        square.appendChild(rank);
      }
      if (visRow === 7) {
        const file = document.createElement('span');
        file.className = 'coord coord-file';
        file.textContent = files[col];
        square.appendChild(file);
      }

      const piece = position[row][col];
      if (piece) {
        const img = document.createElement('img');
        img.src = getPieceImgUrl(piece.color, piece.type);
        img.classList.add('piece');
        img.draggable = false;
        img.alt = `${piece.color}${piece.type}`;
        if (dragState && dragState.isDragging && dragState.from === squareName) {
          img.classList.add('dragging-hidden');
        }
        square.appendChild(img);
      }

      if (prefs.feedback && lastMove && lastMove.classification && squareName === lastMove.to) {
        const meta = MOVE_TYPES[lastMove.classification.key];
        const badge = document.createElement('div');
        badge.className = 'move-badge' + (shouldPopBadge ? ' pop' : '');
        badge.innerHTML = getClassIconHtml(lastMove.classification.key);
        badge.title = meta.label;
        square.appendChild(badge);
      }

      board.appendChild(square);
    }
  }

  syncEvalBarFromState();
  renderPlayerBars();
  renderOpeningBanner();
  renderArrows();
  updateStatus();
  renderMoveList();
  if (!opts.skipReview) {
    renderReviewReport();
  }
}

function animatePiece(from, to) {
  const fromSq = board.querySelector(`[data-square="${from}"]`);
  const toSq = board.querySelector(`[data-square="${to}"]`);
  if (!fromSq || !toSq) return;

  const img = toSq.querySelector('.piece');
  if (!img) return;

  const fromRect = fromSq.getBoundingClientRect();
  const toRect = toSq.getBoundingClientRect();
  const dx = fromRect.left - toRect.left;
  const dy = fromRect.top - toRect.top;

  toSq.style.zIndex = '20';
  img.style.transition = 'none';
  img.style.transform = `translate(${dx}px, ${dy}px)`;

  img.getBoundingClientRect();
  img.style.transition = 'transform 160ms ease-out';
  img.style.transform = 'translate(0, 0)';

  setTimeout(() => { toSq.style.zIndex = ''; }, 170);
}

function animateMoveEntry(entry, reverse = false) {
  if (!entry) return;
  const from = reverse ? entry.to : entry.from;
  const to = reverse ? entry.from : entry.to;
  animatePiece(from, to);

  if (entry.flags && entry.flags.includes('k')) {
    const rank = entry.color === 'w' ? '1' : '8';
    animatePiece((reverse ? 'f' : 'h') + rank, (reverse ? 'h' : 'f') + rank);
  } else if (entry.flags && entry.flags.includes('q')) {
    const rank = entry.color === 'w' ? '1' : '8';
    animatePiece((reverse ? 'd' : 'a') + rank, (reverse ? 'a' : 'd') + rank);
  }
}

function drawArrow(from, to, color, opacity = 0.82) {
  const fColRaw = files.indexOf(from[0]);
  const fRowRaw = 8 - parseInt(from[1], 10);
  const tColRaw = files.indexOf(to[0]);
  const tRowRaw = 8 - parseInt(to[1], 10);

  const fCol = flipped ? 7 - fColRaw : fColRaw;
  const fRow = flipped ? 7 - fRowRaw : fRowRaw;
  const tCol = flipped ? 7 - tColRaw : tColRaw;
  const tRow = flipped ? 7 - tRowRaw : tRowRaw;

  const x1 = fCol * 100 + 50;
  const y1 = fRow * 100 + 50;
  const x2 = tCol * 100 + 50;
  const y2 = tRow * 100 + 50;

  const dc = tCol - fCol;
  const dr = tRow - fRow;
  const isKnight =
    (Math.abs(dc) === 1 && Math.abs(dr) === 2) ||
    (Math.abs(dc) === 2 && Math.abs(dr) === 1);

  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('opacity', String(opacity));

  let ux, uy, startX, startY, midX, midY;

  if (isKnight) {
    if (Math.abs(dr) === 2) { midX = x1; midY = y2; }
    else { midX = x2; midY = y1; }
    const leg1Len = Math.hypot(midX - x1, midY - y1);
    startX = x1 + ((midX - x1) / leg1Len) * 20;
    startY = y1 + ((midY - y1) / leg1Len) * 20;

    const leg2Len = Math.hypot(x2 - midX, y2 - midY);
    ux = (x2 - midX) / leg2Len;
    uy = (y2 - midY) / leg2Len;
  } else {
    const len = Math.hypot(x2 - x1, y2 - y1);
    ux = (x2 - x1) / len;
    uy = (y2 - y1) / len;
    startX = x1 + ux * 20;
    startY = y1 + uy * 20;
  }

  const tipX = x2 + ux * 6;
  const tipY = y2 + uy * 6;
  const baseX = tipX - ux * 36;
  const baseY = tipY - uy * 36;
  const px = -uy * 23;
  const py = ux * 23;

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', isKnight
    ? `M ${startX} ${startY} L ${midX} ${midY} L ${baseX} ${baseY}`
    : `M ${startX} ${startY} L ${baseX} ${baseY}`);
  path.setAttribute('stroke', color);
  path.setAttribute('stroke-width', '20');
  path.setAttribute('stroke-linejoin', 'round');
  path.setAttribute('fill', 'none');

  const head = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  head.setAttribute('points', `${tipX},${tipY} ${baseX + px},${baseY + py} ${baseX - px},${baseY - py}`);
  head.setAttribute('fill', color);

  g.appendChild(path);
  g.appendChild(head);
  arrowLayer.appendChild(g);
}

function renderArrows(previewEvent = null) {
  arrowLayer.innerHTML = '';

  if (prefs.arrow && bestMoveArrow && !isBotTurn() && !reviewState) {
    drawArrow(bestMoveArrow.from, bestMoveArrow.to, '#81b64c', 0.68);
  }

  if (hintArrow && !reviewState) {
    drawArrow(hintArrow.from, hintArrow.to, '#38bdf8', 0.85);
  }

  userArrows.forEach(({ from, to, color }) => drawArrow(from, to, color, 0.84));

  if (rmbStartSquare && rmbHoverSquare && rmbHoverSquare !== rmbStartSquare) {
    const color = getAnnotationColor(previewEvent || rmbLastEvent || {}, true);
    drawArrow(rmbStartSquare, rmbHoverSquare, color, 0.55);
  }
}

function cleanupInteractions() {
  if (dragState) {
    if (dragState.ghost) dragState.ghost.remove();
    dragState = null;
    renderBoard({ skipReview: true });
  }
  if (rmbStartSquare) {
    rmbStartSquare = null;
    rmbHoverSquare = null;
    renderArrows();
  }
}

boardWrapper.addEventListener('contextmenu', e => e.preventDefault());
window.addEventListener('contextmenu', e => { if (rmbStartSquare) e.preventDefault(); });

board.addEventListener('pointerdown', e => {
  if (!promoOverlay.classList.contains('hidden') || !ioModal.classList.contains('hidden') || !settingsModal.classList.contains('hidden')) return;
  const squareName = getSquareFromPoint(e.clientX, e.clientY);
  if (!squareName) return;

  if (e.button === 2) {
    rmbStartSquare = squareName;
    rmbHoverSquare = squareName;
    rmbLastEvent = e;
    return;
  }

  if (e.button !== 0 && e.pointerType === 'mouse') return;
  clearAnnotations();
  if (reviewState) return;
  if ((safeGameOver() || flaggedWinner) && !prefs.illegal) return;
  if (isBotTurn() && !prefs.illegal) return;

  const clickedPiece = game.get(squareName);
  const allowAnyPiece = prefs.illegal;
  const canPickPiece = clickedPiece && (allowAnyPiece || clickedPiece.color === game.turn());

  if (selectedSquare && allowAnyPiece && squareName !== selectedSquare) {
    handleMoveAttempt(selectedSquare, squareName, true);
    return;
  }

  if (canPickPiece) {
    const wasAlreadySelected = selectedSquare === squareName;
    selectedSquare = squareName;
    dragState = {
      pointerId: e.pointerId,
      from: squareName,
      piece: clickedPiece,
      startX: e.clientX,
      startY: e.clientY,
      wasAlreadySelected,
      isDragging: false,
      ghost: null
    };
    renderBoard({ skipReview: true });
    return;
  }

  if (selectedSquare) {
    handleMoveAttempt(selectedSquare, squareName, true);
  } else {
    renderBoard({ skipReview: true });
  }
});

window.addEventListener('pointermove', e => {
  if (rmbStartSquare) {
    rmbLastEvent = e;
    const hoverSq = getSquareFromPoint(e.clientX, e.clientY);
    if (hoverSq && hoverSq !== rmbHoverSquare) {
      rmbHoverSquare = hoverSq;
      renderArrows(e);
    }
  }

  if (!dragState || e.pointerId !== dragState.pointerId) return;

  if (!dragState.isDragging) {
    const moved = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
    if (moved < 5) return;

    dragState.isDragging = true;
    const ghost = document.createElement('img');
    ghost.src = getPieceImgUrl(dragState.piece.color, dragState.piece.type);
    ghost.className = 'dragging-piece';
    document.body.appendChild(ghost);
    dragState.ghost = ghost;

    const originImg = board.querySelector(`[data-square="${dragState.from}"] .piece`);
    if (originImg) originImg.classList.add('dragging-hidden');
  }

  dragState.ghost.style.left = e.clientX + 'px';
  dragState.ghost.style.top = e.clientY + 'px';
});

window.addEventListener('pointerup', e => {
  if (e.button === 2 && rmbStartSquare) {
    const endSquare = getSquareFromPoint(e.clientX, e.clientY);
    if (endSquare) {
      if (endSquare === rmbStartSquare) {
        const color = getAnnotationColor(e, false);
        if (markedSquares.get(endSquare) === color) markedSquares.delete(endSquare);
        else markedSquares.set(endSquare, color);
        rmbStartSquare = null;
        rmbHoverSquare = null;
        renderBoard({ skipReview: true });
        return;
      } else {
        const color = getAnnotationColor(e, true);
        const existingIdx = userArrows.findIndex(a => a.from === rmbStartSquare && a.to === endSquare);
        if (existingIdx !== -1) userArrows.splice(existingIdx, 1);
        else userArrows.push({ from: rmbStartSquare, to: endSquare, color });
      }
    }
    rmbStartSquare = null;
    rmbHoverSquare = null;
    renderArrows();
    return;
  }

  if (dragState && e.pointerId === dragState.pointerId) {
    const state = dragState;
    dragState = null;
    if (state.ghost) state.ghost.remove();

    if (state.isDragging) {
      const targetSquare = getSquareFromPoint(e.clientX, e.clientY);
      if (targetSquare && targetSquare !== state.from) {
        handleMoveAttempt(state.from, targetSquare, false);
      } else {
        renderBoard({ skipReview: true });
      }
    } else if (state.wasAlreadySelected) {
      selectedSquare = null;
      renderBoard({ skipReview: true });
    }
  }
});

window.addEventListener('pointercancel', cleanupInteractions);
window.addEventListener('blur', cleanupInteractions);

function handleMoveAttempt(from, to, animate) {
  if (isEngineSafePosition()) {
    const legalMoves = game.moves({ square: from, verbose: true });
    const isPromo = legalMoves.some(m => m.to === to && m.flags.includes('p'));
    if (isPromo) {
      openPromoPicker(from, to, game.turn(), animate);
      return;
    }
  }
  tryMove(from, to, null, animate);
}

function forceIllegalMove(from, to) {
  if (from === to) return null;
  const piece = game.get(from);
  if (!piece) return null;

  const captured = game.get(to);
  if (captured && captured.type === 'k') {
    warningMsg = "Can't capture the King (even in Sandbox Mode)";
    renderBoard({ skipReview: true });
    clearTimeout(warningTimer);
    warningTimer = setTimeout(() => { warningMsg = null; renderBoard({ skipReview: true }); }, 1500);
    return null;
  }

  const backupFen = game.fen();
  game.remove(from);
  game.put(piece, to);

  const parts = game.fen().split(' ');
  if (piece.color === parts[1]) {
    parts[1] = parts[1] === 'w' ? 'b' : 'w';
  }
  parts[3] = '-';

  if (!game.load(parts.join(' '))) {
    game.load(backupFen);
    return null;
  }

  const pieceLetter = piece.type === 'p' ? '' : piece.type.toUpperCase();
  const capMark = captured ? 'x' : '';
  return {
    from,
    to,
    piece: piece.type,
    captured: captured ? captured.type : null,
    color: piece.color,
    san: `${pieceLetter}${from}${capMark}${to}*`,
    flags: '',
    isIllegal: true
  };
}

function tryMove(from, to, promotion = null, animate = true, isBotMove = false) {
  if (flaggedWinner && !prefs.illegal) return;
  const fenBefore = game.fen();
  const preAnalysis = positionCache.get(fenBefore) ? { ...positionCache.get(fenBefore) } : null;

  let move = null;
  if (isEngineSafePosition(fenBefore)) {
    const moveObj = promotion ? { from, to, promotion } : { from, to };
    move = game.move(moveObj);
  }

  if (!move && prefs.illegal && !isBotMove) {
    move = forceIllegalMove(from, to);
  }

  if (move) {
    stopAutoPlay();
    const fenAfter = game.fen();
    moveHistory = moveHistory.slice(0, currentStep);
    moveHistory.push({
      from: move.from,
      to: move.to,
      promotion: move.promotion || null,
      piece: move.piece,
      captured: move.captured || null,
      san: move.san,
      flags: move.flags || '',
      color: move.color,
      isIllegal: !!move.isIllegal,
      fenBefore,
      fenAfter,
      preAnalysis,
      evalAfter: null,
      classification: null
    });
    currentStep = moveHistory.length;

    selectedSquare = null;
    warningMsg = null;
    dangerSquare = null;
    hintArrow = null;
    toastDismissed = false;
    fxHoldUntil = 0;

    playMoveEntrySound(move);
    renderBoard();

    if (animate) {
      animateMoveEntry(move, false);
    }

    renderGameOverToast();
    syncClockLoop();
    startPositionFlow();
  } else if (!warningMsg) {
    showIllegalFeedback(from, to);
  }
}

function openPromoPicker(from, to, color, animate) {
  promoOverlay.innerHTML = '';
  const colRaw = files.indexOf(to[0]);
  const rowRaw = 8 - parseInt(to[1], 10);
  const visCol = flipped ? 7 - colRaw : colRaw;
  const visRow = flipped ? 7 - rowRaw : rowRaw;
  const isBottom = visRow >= 4;

  const colBox = document.createElement('div');
  colBox.className = 'promo-column' + (isBottom ? ' from-bottom' : '');
  colBox.style.left = `${visCol * 12.5}%`;
  if (isBottom) colBox.style.bottom = '0';
  else colBox.style.top = '0';

  ['q', 'n', 'r', 'b'].forEach(type => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'promo-btn';
    btn.innerHTML = `<img src="${getPieceImgUrl(color, type)}" alt="${type}">`;
    btn.addEventListener('click', () => {
      promoOverlay.classList.add('hidden');
      tryMove(from, to, type, animate);
    });
    colBox.appendChild(btn);
  });

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.className = 'promo-cancel';
  cancelBtn.textContent = '✕';
  cancelBtn.addEventListener('click', () => promoOverlay.classList.add('hidden'));
  colBox.appendChild(cancelBtn);

  promoOverlay.appendChild(colBox);
  promoOverlay.classList.remove('hidden');
}

promoOverlay.addEventListener('click', e => {
  if (e.target === promoOverlay) promoOverlay.classList.add('hidden');
});

function goToStep(step) {
  const clamped = Math.max(0, Math.min(step, moveHistory.length));
  if (clamped === currentStep) return;

  const diff = clamped - currentStep;
  const steppedEntry = diff === 1
    ? moveHistory[clamped - 1]
    : diff === -1
      ? moveHistory[currentStep - 1]
      : null;

  currentStep = clamped;
  if (currentStep === 0) game.load(startFen);
  else game.load(moveHistory[currentStep - 1].fenAfter);

  selectedSquare = null;
  warningMsg = null;
  dangerSquare = null;
  hintArrow = null;
  clearAnnotations();
  promoOverlay.classList.add('hidden');

  if (diff === 1 && steppedEntry) {
    playMoveEntrySound(steppedEntry);
  } else {
    playSound('move');
  }

  renderBoard();
  renderGameOverToast();

  if (steppedEntry) {
    animateMoveEntry(steppedEntry, diff === -1);
  }

  const entry = currentStep > 0 ? moveHistory[currentStep - 1] : null;
  triggerMoveFx(entry);
  syncClockLoop();
  startPositionFlow();
}

function newGame() {
  cancelReview();
  stopAutoPlay();
  clearTimeout(botTimer);
  startFen = DEFAULT_FEN;
  moveHistory = [];
  currentStep = 0;
  accuracyStats = { w: null, b: null };
  estimatedElo = { w: null, b: null };
  fxHoldUntil = 0;
  hintArrow = null;
  toastDismissed = false;
  lastAnimatedBadgeStep = -1;
  lastGraphSignature = '';

  if (isBotMode()) {
    const botLabel = `Stockfish Lv ${botLevelEl.value}`;
    playerNames = playerColorEl.value === 'w' ? { w: 'You', b: botLabel } : { w: botLabel, b: 'You' };
  } else {
    playerNames = { w: 'White', b: 'Black' };
  }

  game.reset();
  resetClocks();
  selectedSquare = null;
  warningMsg = null;
  dangerSquare = null;
  clearAnnotations();
  promoOverlay.classList.add('hidden');
  updateEvalBar('cp', 0);
  renderBoard();
  renderGameOverToast();
  startPositionFlow();
}

function showIllegalFeedback(from, to) {
  playSound('illegal');
  let reason = 'Illegal move';
  let flashKing = false;

  if (isEngineSafePosition() && game.in_check()) {
    reason = 'Illegal: Your King is in check!';
    flashKing = true;
  } else if (isEngineSafePosition()) {
    const temp = new Chess(game.fen());
    const target = temp.get(to);
    if (!target || target.type !== 'k') {
      const piece = temp.remove(from);
      if (piece) {
        temp.put(piece, to);
        if (temp.in_check()) {
          reason = piece.type === 'k'
            ? "Illegal: Can't move King into check!"
            : 'Illegal: That piece is pinned to your King!';
          flashKing = true;
        }
      }
    }
  }

  warningMsg = reason;
  dangerSquare = flashKing ? findKingSquare(game.turn()) : null;
  renderBoard({ skipReview: true });

  clearTimeout(warningTimer);
  warningTimer = setTimeout(() => {
    warningMsg = null;
    dangerSquare = null;
    renderBoard({ skipReview: true });
  }, 1500);
}

function getGameOverSummary() {
  if (flaggedWinner) {
    const winner = flaggedWinner === 'w' ? playerNames.w : playerNames.b;
    return { title: `${winner} Won`, sub: 'Win on time (Flagged)' };
  }
  if (!isEngineSafePosition() || !game.game_over()) return null;
  if (game.in_checkmate()) {
    const winner = game.turn() === 'w' ? playerNames.b : playerNames.w;
    return { title: `${winner} Won`, sub: 'By checkmate' };
  }
  if (game.in_stalemate()) return { title: 'Draw', sub: 'By stalemate' };
  if (game.in_threefold_repetition()) return { title: 'Draw', sub: 'By threefold repetition' };
  if (game.insufficient_material()) return { title: 'Draw', sub: 'Insufficient material' };
  return { title: 'Draw', sub: '50-move rule' };
}

function renderGameOverToast() {
  const summary = getGameOverSummary();
  if (!summary || toastDismissed || currentStep !== moveHistory.length || reviewState) {
    gameOverToast.classList.add('hidden');
    return;
  }

  gameOverToast.innerHTML = `
    <div class="toast-text">
      <div class="toast-title">${escapeHtml(summary.title)}</div>
      <div class="toast-sub">${escapeHtml(summary.sub)}</div>
    </div>
    <div class="toast-actions">
      <button type="button" class="btn btn-review-primary" id="toast-review-btn" style="padding:5px 10px;font-size:11.5px;">Review</button>
      <button type="button" class="btn btn-sub" id="toast-rematch-btn">New</button>
      <button type="button" class="toast-close" id="toast-close-btn" aria-label="Dismiss">✕</button>
    </div>
  `;
  gameOverToast.classList.remove('hidden');

  document.getElementById('toast-review-btn')?.addEventListener('click', () => {
    gameOverToast.classList.add('hidden');
    startFullReview();
  });
  document.getElementById('toast-rematch-btn')?.addEventListener('click', newGame);
  document.getElementById('toast-close-btn')?.addEventListener('click', () => {
    toastDismissed = true;
    gameOverToast.classList.add('hidden');
  });
}

function updateStatus() {
  if (warningMsg) {
    feedback.style.borderLeftColor = '#e11d48';
    feedback.textContent = warningMsg;
    return;
  }

  const lastMove = currentStep > 0 ? moveHistory[currentStep - 1] : null;
  if (prefs.feedback && lastMove && lastMove.classification) {
    const cls = lastMove.classification;
    const meta = MOVE_TYPES[cls.key];
    const isBad = ['inaccuracy', 'mistake', 'miss', 'blunder'].includes(cls.key);
    feedback.style.borderLeftColor = meta.color;
    feedback.innerHTML = `
      <div class="feedback-title" style="color:${meta.color}">
        <span class="feedback-icon">${getClassIconHtml(cls.key)}</span>
        <span>${escapeHtml(lastMove.san)} — ${meta.label}</span>
      </div>
      <div class="feedback-sub">${escapeHtml(cls.detail)}</div>
      ${cls.bestNote ? `<div class="feedback-best">${escapeHtml(cls.bestNote)}</div>` : ''}
      ${isBad && cls.bestUci && cls.bestUci.length >= 4 && !reviewState ? `
        <div class="coach-actions">
          <button type="button" class="coach-pill-btn" id="coach-show-best">Show ${escapeHtml(cls.bestSan || 'Best')}</button>
          <button type="button" class="coach-pill-btn" id="coach-retry-move">Retry Move</button>
        </div>
      ` : ''}
    `;

    const showBestBtn = document.getElementById('coach-show-best');
    if (showBestBtn) {
      showBestBtn.addEventListener('click', () => {
        const uci = cls.bestUci;
        goToStep(currentStep - 1);
        hintArrow = { from: uci.slice(0, 2), to: uci.slice(2, 4) };
        renderArrows();
      });
    }
    const retryBtn = document.getElementById('coach-retry-move');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        goToStep(currentStep - 1);
      });
    }
    return;
  }

  feedback.style.borderLeftColor = '#57534e';

  if (flaggedWinner) {
    feedback.textContent = `Time Out — ${flaggedWinner === 'w' ? 'White' : 'Black'} wins on time!`;
    return;
  }

  if (!isEngineSafePosition()) {
    feedback.textContent = 'Custom / Sandbox position';
    return;
  }

  const turn = game.turn() === 'w' ? 'White' : 'Black';
  if (game.in_checkmate()) {
    const winner = game.turn() === 'w' ? 'Black' : 'White';
    feedback.textContent = `Checkmate! ${winner} wins.`;
  } else if (game.in_stalemate()) {
    feedback.textContent = 'Draw by stalemate.';
  } else if (game.in_threefold_repetition()) {
    feedback.textContent = 'Draw by repetition.';
  } else if (game.insufficient_material()) {
    feedback.textContent = 'Draw — insufficient material.';
  } else if (game.in_draw()) {
    feedback.textContent = 'Draw by 50-move rule.';
  } else if (game.in_check()) {
    feedback.textContent = `${turn} is in check!`;
  } else {
    feedback.textContent = `${turn} to move.`;
  }
}

function renderMoveList() {
  moveList.innerHTML = '';

  if (moveHistory.length === 0) {
    moveList.innerHTML = `<div class="move-list-empty">Make a move on the board, play Stockfish, or import a game to start analyzing.</div>`;
    return;
  }

  const fenParts = startFen.split(' ');
  const startTurn = fenParts[1] === 'b' ? 'b' : 'w';
  let moveNum = Math.max(1, parseInt(fenParts[5], 10) || 1);
  let i = 0;

  if (startTurn === 'b' && moveHistory.length > 0) {
    const row = document.createElement('div');
    row.className = 'move-row';

    const num = document.createElement('span');
    num.className = 'move-num';
    num.textContent = `${moveNum}.`;
    row.appendChild(num);

    const placeholder = document.createElement('span');
    placeholder.className = 'move-item placeholder';
    placeholder.textContent = '...';
    row.appendChild(placeholder);

    row.appendChild(createMoveCell(moveHistory[0], 1));
    moveList.appendChild(row);
    moveNum++;
    i = 1;
  }

  for (; i < moveHistory.length; i += 2) {
    const row = document.createElement('div');
    row.className = 'move-row';

    const num = document.createElement('span');
    num.className = 'move-num';
    num.textContent = `${moveNum}.`;
    row.appendChild(num);

    row.appendChild(createMoveCell(moveHistory[i], i + 1));
    row.appendChild(moveHistory[i + 1] ? createMoveCell(moveHistory[i + 1], i + 2) : document.createElement('span'));

    moveList.appendChild(row);
    moveNum++;
  }

  const activeEl = moveList.querySelector('.move-item.active');
  if (activeEl) {
    activeEl.scrollIntoView({ block: 'nearest' });
  } else {
    moveList.scrollTop = 0;
  }
}

function createMoveCell(entry, stepNum) {
  const span = document.createElement('span');
  span.className = 'move-item' + (currentStep === stepNum ? ' active' : '');

  const text = document.createElement('span');
  text.textContent = entry.san;
  span.appendChild(text);

  if (prefs.feedback && entry.classification) {
    const meta = MOVE_TYPES[entry.classification.key];
    const icon = document.createElement('span');
    icon.className = 'list-icon';
    icon.innerHTML = getClassIconHtml(entry.classification.key);
    icon.title = meta.label;
    span.appendChild(icon);
  }

  span.addEventListener('click', () => goToStep(stepNum));
  return span;
}

// ==========================================
// EVENT LISTENERS
// ==========================================
modeBtnAnalysis.addEventListener('click', () => setMode('analysis'));
modeBtnBot.addEventListener('click', () => setMode('bot'));
gameModeEl.addEventListener('change', () => setMode(gameModeEl.value));

playerColorEl.addEventListener('change', () => {
  flipped = isBotMode() && playerColorEl.value === 'b';
  newGame();
});

botLevelEl.addEventListener('change', () => {
  if (isBotMode()) {
    const botLabel = `Stockfish Lv ${botLevelEl.value}`;
    playerNames = playerColorEl.value === 'w' ? { w: 'You', b: botLabel } : { w: botLabel, b: 'You' };
    renderPlayerBars();
    renderReviewReport();
  }
  if (isBotTurn()) scheduleBotMove();
});

timeControlEl.addEventListener('change', () => {
  newGame();
});

// Settings & Quick Toggles
toggleEval.addEventListener('change', () => setToggleState('evalBar', toggleEval.checked));
toggleLines.addEventListener('change', () => setToggleState('lines', toggleLines.checked));
toggleArrow.addEventListener('change', () => setToggleState('arrow', toggleArrow.checked));
toggleFeedback.addEventListener('change', () => setToggleState('feedback', toggleFeedback.checked));
toggleSound.addEventListener('change', () => setToggleState('sound', toggleSound.checked));
toggleIllegal.addEventListener('change', () => setToggleState('illegal', toggleIllegal.checked));

qtoggleEval.addEventListener('click', () => setToggleState('evalBar', !prefs.evalBar));
qtoggleLines.addEventListener('click', () => setToggleState('lines', !prefs.lines));
qtoggleArrow.addEventListener('click', () => setToggleState('arrow', !prefs.arrow));
qtoggleFeedback.addEventListener('click', () => setToggleState('feedback', !prefs.feedback));
qtoggleIllegal.classList.add('warn');
qtoggleIllegal.addEventListener('click', () => setToggleState('illegal', !prefs.illegal));

btnSound.addEventListener('click', () => setToggleState('sound', !prefs.sound));

// Settings Modal
document.getElementById('btn-settings').addEventListener('click', () => settingsModal.classList.remove('hidden'));
document.getElementById('btn-close-settings').addEventListener('click', () => settingsModal.classList.add('hidden'));
settingsModal.addEventListener('click', e => { if (e.target === settingsModal) settingsModal.classList.add('hidden'); });

themeSwatchesEl.querySelectorAll('.swatch-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    prefs.theme = btn.dataset.theme;
    savePrefs();
    applyThemeAndPiecePrefs();
  });
});

pieceSetSelect.addEventListener('change', () => {
  prefs.pieceSet = pieceSetSelect.value;
  savePrefs();
  renderBoard({ skipReview: true });
});

// Mobile Tabs
document.querySelectorAll('.mobile-tab').forEach(btn => {
  btn.addEventListener('click', () => switchMobilePane(btn.dataset.pane));
});

// Import / Export Modal
document.getElementById('btn-io').addEventListener('click', () => {
  ioText.value = buildCurrentPgn();
  ioMsg.textContent = '';
  ioModal.classList.remove('hidden');
});
document.getElementById('btn-close-io').addEventListener('click', () => ioModal.classList.add('hidden'));
ioModal.addEventListener('click', e => { if (e.target === ioModal) ioModal.classList.add('hidden'); });

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.add('hidden'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.remove('hidden');
  });
});

document.getElementById('btn-load-input').addEventListener('click', () => importPgnOrFen(ioText.value));

function copyTextSafe(txt, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt)
      .then(() => { ioMsg.textContent = successMsg; })
      .catch(() => {
        ioText.select();
        ioMsg.textContent = 'Text selected — press Ctrl+C to copy.';
      });
  } else {
    ioText.select();
    ioMsg.textContent = 'Text selected — press Ctrl+C to copy.';
  }
}

document.getElementById('btn-copy-pgn').addEventListener('click', () => {
  const pgn = buildCurrentPgn();
  ioText.value = pgn;
  copyTextSafe(pgn, 'PGN copied to clipboard!');
});

document.getElementById('btn-copy-fen').addEventListener('click', () => {
  const fen = game.fen();
  ioText.value = fen;
  copyTextSafe(fen, 'FEN copied to clipboard!');
});

document.getElementById('btn-dl-pgn').addEventListener('click', () => {
  const blob = new Blob([buildCurrentPgn()], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'chessweb-game.pgn';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  ioMsg.textContent = 'Downloaded chessweb-game.pgn!';
});

document.getElementById('btn-fetch-chesscom').addEventListener('click', fetchChessComGames);
chesscomUserEl.addEventListener('keydown', e => { if (e.key === 'Enter') fetchChessComGames(); });
document.getElementById('btn-fetch-lichess').addEventListener('click', fetchLichessGames);
lichessUserEl.addEventListener('keydown', e => { if (e.key === 'Enter') fetchLichessGames(); });

// Navigation & Review Controls
btnReview.addEventListener('click', startFullReview);
btnNextMistake.addEventListener('click', () => jumpToNextByClassification(['inaccuracy', 'mistake', 'miss', 'blunder']));
btnAutoplay.addEventListener('click', toggleAutoPlay);
document.getElementById('btn-first').addEventListener('click', () => { stopAutoPlay(); goToStep(0); });
document.getElementById('btn-prev').addEventListener('click', () => { stopAutoPlay(); goToStep(currentStep - 1); });
document.getElementById('btn-next').addEventListener('click', () => { stopAutoPlay(); goToStep(currentStep + 1); });
document.getElementById('btn-last').addEventListener('click', () => { stopAutoPlay(); goToStep(moveHistory.length); });
document.getElementById('btn-flip').addEventListener('click', () => { flipped = !flipped; renderBoard({ skipReview: true }); });
document.getElementById('btn-undo').addEventListener('click', undoMove);
document.getElementById('btn-hint').addEventListener('click', showHint);
document.getElementById('btn-new').addEventListener('click', newGame);

window.addEventListener('keydown', e => {
  if (!ioModal.classList.contains('hidden')) {
    if (e.key === 'Escape') ioModal.classList.add('hidden');
    return;
  }
  if (!settingsModal.classList.contains('hidden')) {
    if (e.key === 'Escape') settingsModal.classList.add('hidden');
    return;
  }
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (e.key === 'ArrowLeft') { e.preventDefault(); stopAutoPlay(); goToStep(currentStep - 1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); stopAutoPlay(); goToStep(currentStep + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); stopAutoPlay(); goToStep(0); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); stopAutoPlay(); goToStep(moveHistory.length); }
  else if (e.key === ' ') { e.preventDefault(); toggleAutoPlay(); }
  else if (e.key === 'f' || e.key === 'F') { flipped = !flipped; renderBoard({ skipReview: true }); }
  else if (e.key === 'Escape') { promoOverlay.classList.add('hidden'); }
});

// ==========================================
// INITIALIZATION
// ==========================================
loadPrefs();
applyThemeAndPiecePrefs();
detectLocalIcons();
renderBoard();
initStockfish();
loadOpeningBook();
