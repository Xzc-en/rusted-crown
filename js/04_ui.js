"use strict";

const $ = (selector) => document.querySelector(selector);
const frame = $("#frame"),
  view = $("#view"),
  popup = $("#popup");
const teamName = ["反抗军", "王国军"];
const roman = ["I", "II", "III", "IV", "V", "VI", "VII"];
const defaultRoster = () => ["guard", "archer", "gun"];
const expandedArt = new Map();
function expandedUnitArt(kind, team) {
  const key = kind + team;
  if (expandedArt.has(key)) return expandedArt.get(key);
  const color = team ? "#b8474d" : "#327fb8";
  const light = team ? "#ffc0a5" : "#b9efff";
  const baseKind = kind === "archer" ? "archer" : kind === "gun" ? "gun" : "guard";
  const baseName = baseKind + (kind === "boss" || kind === "gate" ? 1 : team) + ".png";
  const base = window.PACK?.[baseName] || "assets/" + baseName;
  let overlay = "";
  if (kind === "guard")
    overlay = `
    <image href="${base}" width="48" height="48"/><path d="M5 17h14v14l-7 8-7-8z" fill="${color}" stroke="#e7d7a5" stroke-width="2"/>
    <path d="M12 20v13M7 25h10" stroke="${light}" stroke-width="2"/><path d="M35 7l7 7M39 5l5 5" stroke="#fff4c4" stroke-width="2"/>`;
  if (kind === "archer")
    overlay = `
    <image href="${base}" width="48" height="48"/><path d="M34 8l7 29M38 6l6 29" stroke="#4a342b" stroke-width="3"/>
    <path d="M33 7l3-5 2 6M38 5l3-5 2 6" fill="#e8e1bd"/><path d="M5 40h30v4H5z" fill="${color}"/><path d="M7 40h14" stroke="${light}" stroke-width="2"/>`;
  if (kind === "gun")
    overlay = `
    <image href="${base}" width="48" height="48"/><circle cx="12" cy="38" r="7" fill="none" stroke="#d0ae68" stroke-width="2"/><circle cx="36" cy="38" r="7" fill="none" stroke="#d0ae68" stroke-width="2"/>
    <path d="M4 43h40" stroke="${color}" stroke-width="4"/><path d="M33 6h10" stroke="${light}" stroke-width="2"/>`;
  if (kind === "rider")
    overlay = `
    <rect x="5" y="27" width="34" height="12" fill="#6e4936"/><rect x="8" y="23" width="25" height="11" fill="#9a6a45"/>
    <rect x="3" y="25" width="8" height="7" fill="#b78a58"/><rect x="7" y="37" width="5" height="8" fill="#352b2b"/><rect x="31" y="37" width="5" height="8" fill="#352b2b"/>
    <rect x="15" y="24" width="24" height="5" fill="${color}"/><image href="${base}" x="16" y="0" width="29" height="29"/><path d="M4 19l8 5-9 2z" fill="${light}"/>`;
  if (kind === "medic")
    overlay = `
    <image href="${base}" width="48" height="48"/><path d="M12 19h24v24H12z" fill="#e8e0c8" opacity=".88"/>
    <path d="M21 22h7v6h6v7h-6v7h-7v-7h-6v-7h6z" fill="${color}"/><rect x="12" y="42" width="25" height="3" fill="#c4b68f"/>`;
  if (kind === "ram")
    overlay = `
    <rect x="4" y="24" width="40" height="14" rx="3" fill="#6d422b" stroke="#2a2330" stroke-width="2"/>
    <rect x="7" y="17" width="5" height="20" fill="#bf8850"/><rect x="35" y="17" width="5" height="20" fill="#bf8850"/>
    <path d="M5 25h38V14H5z" fill="#9c653a"/><path d="M3 27h43" stroke="#d4b177" stroke-width="4"/>
    <circle cx="12" cy="40" r="6" fill="#293443" stroke="#ba8c52" stroke-width="2"/><circle cx="36" cy="40" r="6" fill="#293443" stroke="#ba8c52" stroke-width="2"/>
    <path d="M41 23l7 5-7 5z" fill="#d2d9dc"/>`;
  if (kind === "gate")
    overlay = `
    <path d="M5 44V7h38v37z" fill="#6c7880" stroke="#2b3541" stroke-width="3"/><path d="M14 44V19h20v25" fill="#6f422b" stroke="#d0a25d" stroke-width="2"/>
    <path d="M24 19v25M14 28h20M14 37h20" stroke="#322b2a" stroke-width="2"/><path d="M3 8h42M9 3h8v8M31 3h8v8" stroke="#c4ccd0" stroke-width="4"/>`;
  if (kind === "boss")
    overlay = `
    <image href="${base}" x="5" y="8" width="40" height="40"/><path d="M8 4h6l3 6 7-9 7 9 3-6h6l-3 13H11z" fill="#f3c85f" stroke="#5c382b" stroke-width="2"/>
    <rect x="11" y="16" width="28" height="5" fill="${color}"/><rect x="5" y="42" width="40" height="3" fill="#e0a84f"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" shape-rendering="crispEdges">${overlay}</svg>`;
  const data = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  expandedArt.set(key, data);
  return data;
}
const resource = (name) => {
  const match = name.match(/^(guard|archer|gun|rider|medic|ram|gate|boss)([01])\.png$/);
  return match ? expandedUnitArt(match[1], +match[2]) : window.PACK?.[name] || "assets/" + name;
};
const img = (key, cls = "") => '<img alt="" class="' + cls + '" src="' + resource(key + ".png") + '">';
const px = (key) => img(key, "px");
const unitRoleIcon = (kind) => {
  const unit = units[kind];
  const visual = ["◎", "⚡"].includes(unit.icon)
    ? '<span aria-hidden="true">' + unit.icon + "</span>"
    : img(unit.icon);
  return (
    '<span class="unit-role-icon" data-unit-info="' +
    kind +
    '" data-tip="' +
    unit.role +
    " · " +
    unit.usage +
    '" role="button" tabindex="0" aria-expanded="false" aria-label="' +
    unit.name +
    "：" +
    unit.role +
    "。" +
    unit.usage +
    '">' +
    visual +
    "</span>"
  );
};
const unitStats = (kind, values = {}) => {
  const unit = units[kind];
  const hp = values.hp ?? unit.hp;
  const damage = values.damage ?? unit.power;
  const range = values.range ?? (unit.min === unit.max ? "1" : unit.min + "–" + unit.max);
  const stat = (visual, label, value) =>
    '<span class="unit-stat" title="' +
    label +
    " " +
    value +
    '" aria-label="' +
    label +
    " " +
    value +
    '">' +
    visual +
    "<b>" +
    value +
    "</b></span>";
  if (kind === "medic") {
    return (
      '<div class="unit-stats">' +
      stat(img("potionRed"), "生命", hp) +
      stat('<i aria-hidden="true">✚</i>', "首次移动治疗自己与邻近友军", "+2") +
      '<span class="small mint">无普攻</span></div>'
    );
  }
  if (kind === "archer" && typeof damage === "number") {
    const boosted = damage - unit.power;
    return (
      '<div class="unit-stats">' +
      stat(img("potionRed"), "生命", hp) +
      stat(img("sword"), "贴身 / 远射伤害", 2 + boosted + "/" + damage) +
      stat('<i aria-hidden="true">◎</i>', "直线射程", range) +
      stat(img("castle0"), "建筑伤害", 1 + boosted) +
      "</div>"
    );
  }
  const building = values.building ?? (kind === "gun" ? unit.siege : kind === "rider" ? 1 : undefined);
  return (
    '<div class="unit-stats">' +
    stat(img("potionRed"), "生命", hp) +
    stat(img("sword"), "士兵伤害", damage) +
    stat(
      '<i aria-hidden="true">' + (kind === "gun" ? "◉" : "◎") + "</i>",
      kind === "gun" ? "圆形射程（可斜射、越障）" : "直线射程",
      range,
    ) +
    (building === undefined ? "" : stat(img("castle0"), "建筑伤害", building)) +
    "</div>"
  );
};
const closeUnitTips = (except = null) => {
  document.querySelectorAll(".unit-role-icon.show-tip").forEach((el) => {
    if (el === except) return;
    el.classList.remove("show-tip");
    el.setAttribute("aria-expanded", "false");
  });
};
document.addEventListener(
  "click",
  (event) => {
    const trigger = event.target instanceof Element ? event.target.closest("[data-unit-info]") : null;
    closeUnitTips(trigger);
    if (!trigger) return;
    event.preventDefault();
    event.stopPropagation();
    const show = !trigger.classList.contains("show-tip");
    trigger.classList.toggle("show-tip", show);
    trigger.setAttribute("aria-expanded", String(show));
  },
  true,
);
document.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Escape") closeUnitTips();
    if (
      !["Enter", " "].includes(event.key) ||
      !(event.target instanceof Element) ||
      !event.target.matches("[data-unit-info]")
    )
      return;
    event.preventDefault();
    event.stopPropagation();
    event.target.click();
  },
  true,
);
const button = (id, label, kind = "", disabled = false) =>
  '<button class="btn ' +
  kind +
  '" data-action="' +
  id +
  '" ' +
  (disabled ? "disabled" : "") +
  ">" +
  label +
  "</button>";
const icon = (id, title, content) =>
  '<button class="icon-btn" data-action="' +
  id +
  '" aria-label="' +
  title +
  '" title="' +
  title +
  '">' +
  content +
  "</button>";
const rule = (label) => '<div class="rule">' + label + "</div>";
const logo = () => '<img class="px logo" alt="" src="' + resource("crown.png") + '">';
const tools = () =>
  '<div class="tools">' + icon("help", "作战指南", img("tome")) + icon("sound", "音量设置", "♫") + "</div>";
const pad = (v) => String(v).padStart(2, "0");
const escapeText = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );
const fmtScore = (value) => (Number.isInteger(value) ? String(value) : value.toFixed(1));
const scoreGrade = (total) => (total >= 90 ? "S" : total >= 80 ? "A" : total >= 70 ? "B" : "C");
const fmtTime = (seconds) => pad(Math.floor(Math.ceil(seconds) / 60)) + ":" + pad(Math.ceil(seconds) % 60);
function read(key, original) {
  try {
    return JSON.parse(localStorage.getItem("rustCrown." + key)) ?? original;
  } catch {
    return original;
  }
}
function save(key, value) {
  try {
    localStorage.setItem("rustCrown." + key, JSON.stringify(value));
  } catch {}
}
let unlocked = 0;
const LOCAL_ACCOUNT = "本机账号";
const LEGACY_DEFAULT_PLAYER = "本机玩家";
const DEFAULT_PLAYER = LOCAL_ACCOUNT;
const validRecords = (value) =>
  Object.fromEntries(
    Object.entries(value && typeof value === "object" && !Array.isArray(value) ? value : {}).filter(
      ([level, record]) =>
        /^[0-6]$/.test(level) &&
        record &&
        Number.isFinite(record.score) &&
        record.score >= 0 &&
        record.score <= 100,
    ),
  );
let legacyRecords = validRecords(read("records", {}));
let playerData = read("playerRankings", null);
if (
  !playerData ||
  typeof playerData !== "object" ||
  !playerData.players ||
  typeof playerData.players !== "object"
) {
  playerData = { active: DEFAULT_PLAYER, players: { [DEFAULT_PLAYER]: legacyRecords } };
}
playerData.players = Object.fromEntries(
  Object.entries(playerData.players).map(([name, value]) => [name, validRecords(value)]),
);
if (playerData.players[LEGACY_DEFAULT_PLAYER]) {
  if (!playerData.players[LOCAL_ACCOUNT])
    playerData.players[LOCAL_ACCOUNT] = playerData.players[LEGACY_DEFAULT_PLAYER];
  delete playerData.players[LEGACY_DEFAULT_PLAYER];
  if (playerData.active === LEGACY_DEFAULT_PLAYER) playerData.active = LOCAL_ACCOUNT;
}
if (!playerData.players[LOCAL_ACCOUNT] && Object.keys(legacyRecords).length)
  playerData.players[LOCAL_ACCOUNT] = legacyRecords;
if (!playerData.players[LOCAL_ACCOUNT]) playerData.players[LOCAL_ACCOUNT] = {};
if (!playerData.players[playerData.active]) playerData.active = Object.keys(playerData.players)[0];
const isLocalAccount = (name = playerData.active) => name === LOCAL_ACCOUNT;
const isClearedRecord = (record) => {
  if (!record) return false;
  if (typeof record.cleared === "boolean") return record.cleared;
  if (typeof record.won === "boolean") return record.won;
  return record.items?.[0]?.percent === 100 || record.items?.[0]?.value === "已通关";
};
const playerUnlocked = (book) =>
  chapters.reduce(
    (maximum, _, index) => (isClearedRecord(book?.[index]) ? Math.max(maximum, index + 1) : maximum),
    0,
  );
let records = playerData.players[playerData.active];
unlocked = isLocalAccount() ? chapters.length : playerUnlocked(records);
let leaderboardTab = "total",
  leaderboardLevel = 0;
function persistRecords() {
  playerData.players[playerData.active] = records;
  save("playerRankings", playerData);
  save("records", records);
  if (!isLocalAccount()) save("progress", unlocked);
}
persistRecords();
function switchPlayer(name) {
  let clean = String(name || "")
    .trim()
    .slice(0, 12);
  if (clean === LEGACY_DEFAULT_PLAYER) clean = LOCAL_ACCOUNT;
  if (!clean) return false;
  if (!playerData.players[clean]) playerData.players[clean] = {};
  playerData.active = clean;
  records = playerData.players[clean];
  unlocked = isLocalAccount() ? chapters.length : playerUnlocked(records);
  currentLevel = isLocalAccount() ? 0 : Math.min(unlocked, chapters.length - 1);
  persistRecords();
  return true;
}
function localLevelBest(level) {
  let best = null;
  for (const [name, book] of Object.entries(playerData.players)) {
    if (name === LOCAL_ACCOUNT) continue;
    const record = book?.[level];
    if (!record || !Number.isFinite(record.score)) continue;
    if (!best || record.score > best.score)
      best = { name, score: record.score, rank: record.rank || scoreGrade(record.score) };
  }
  return best;
}
function deletePlayer(name) {
  if (
    !name ||
    name === LOCAL_ACCOUNT ||
    !Object.prototype.hasOwnProperty.call(playerData.players, name)
  )
    return false;
  delete playerData.players[name];
  if (playerData.active === name) {
    if (!playerData.players[LOCAL_ACCOUNT]) playerData.players[LOCAL_ACCOUNT] = {};
    playerData.active = LOCAL_ACCOUNT;
    records = playerData.players[LOCAL_ACCOUNT];
    unlocked = chapters.length;
    currentLevel = 0;
    try {
      localStorage.removeItem("rustCrown.progress");
    } catch {}
  }
  persistRecords();
  return true;
}
let musicLevel = read("music", 28),
  soundLevel = read("sound", 48);
let screen = "home",
  dialog = "",
  game = null,
  currentLevel = isLocalAccount() ? 0 : Math.min(unlocked, chapters.length - 1);
let rosters = [defaultRoster(), defaultRoster()],
  deploymentPositions = [null, null],
  duel = false,
  editing = 0,
  nextFirst = 0;
const online = {
  active: false,
  mode: "duel",
  host: false,
  seat: 0,
  socket: null,
  room: "",
  token: "",
  reconnectTimer: null,
  peer: false,
  level: 0,
  pending: false,
  error: "",
  addresses: [],
  started: false,
  ready: [false, false],
  syncClock: 0,
  coinTimers: [],
};
let selected = null,
  skill = null,
  choices = [],
  preview = null,
  alternative = null,
  hover = -1;
let lastTick = performance.now(),
  aiDelay = 0,
  toastId = 0,
  waiting = false;
let soundtrack = null,
  playing = "",
  interacted = false,
  lastNotice = "",
  noticeTime = 0;
let returnDialog = "";
let visualTimer = 0;
let motion = null;
let openingGuide = null;
let guideBaseline = null;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function setTrack(key) {
  if (!interacted) return;
  if (key !== playing) {
    soundtrack?.pause();
    soundtrack = new Audio(resource(key + ".mp3"));
    soundtrack.loop = true;
    playing = key;
  }
  soundtrack.volume = (musicLevel / 100) * (dialog ? 0.45 : 0.88);
  if (musicLevel && soundtrack.paused) soundtrack.play().catch(() => {});
  if (!musicLevel) soundtrack.pause();
}
function fx(key) {
  if (!interacted || !soundLevel || !key) return;
  const channel = new Audio(resource(key + ".wav"));
  channel.volume = (soundLevel / 100) * (key === "tap" ? 0.24 : 0.55);
  channel.play().catch(() => {});
}
function notify(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  clearTimeout(toastId);
  toastId = setTimeout(() => $("#toast").classList.remove("show"), 1800);
}
function fit() {
  const scale = Math.min(innerWidth / 1440, innerHeight / 810);
  frame.style.transform = "translate(-50%,-50%) scale(" + scale + ")";
}
addEventListener("resize", fit);
fit();

function showScreen(name, body, backdrop = "dawn") {
  clearTimeout(visualTimer);
  motion = null;
  screen = name;
  dialog = "";
  waiting = false;
  popup.replaceChildren();
  view.inert = false;
  $("#toast").classList.remove("show");
  frame.className = name === "home" ? "home" : name === "battle" ? "match" : "inner";
  $("#landscape").style.backgroundImage = "url('" + resource(backdrop + ".png") + "')";
  view.innerHTML = body;
  setTrack(screen === "battle" ? "march" : "bard");
  view.getAnimations().forEach((a) => a.cancel());
  if (!reduced) view.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 220 });
}
function modal(id, body, cls = "") {
  dialog = id;
  view.inert = true;
  popup.innerHTML =
    '<section class="box dialog ' + cls + '" role="dialog" aria-modal="true">' + body + "</section>";
  lastTick = performance.now();
  setTrack(screen === "battle" ? "march" : "bard");
}
function closeModal() {
  dialog = "";
  popup.replaceChildren();
  view.inert = false;
  lastTick = performance.now();
  setTrack(screen === "battle" ? "march" : "bard");
}
function netSend(message) {
  if (online.socket?.readyState === WebSocket.OPEN) online.socket.send(JSON.stringify(message));
}
const ONLINE_SESSION = "rustCrown.onlineSession";
function readOnlineSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(ONLINE_SESSION) || "null");
    if (
      session &&
      /^[A-Z2-9]{4}$/.test(session.room) &&
      [0, 1].includes(session.seat) &&
      typeof session.token === "string"
    )
      return session;
  } catch {}
  return null;
}
function saveOnlineSession() {
  if (!online.room || !online.token) return;
  try {
    sessionStorage.setItem(
      ONLINE_SESSION,
      JSON.stringify({ room: online.room, seat: online.seat, token: online.token, mode: online.mode }),
    );
  } catch {}
}
function clearReconnectTimer() {
  clearTimeout(online.reconnectTimer);
  online.reconnectTimer = null;
}
function disconnectOnline(notifyPeer = true) {
  clearReconnectTimer();
  for (const timer of online.coinTimers) clearTimeout(timer);
  online.coinTimers = [];
  if (notifyPeer && online.active && online.socket?.readyState === WebSocket.OPEN) netSend({ type: "leave" });
  try {
    sessionStorage.removeItem(ONLINE_SESSION);
  } catch {}
  online.active = false;
  online.started = false;
  online.peer = false;
  online.pending = false;
  online.addresses = [];
  online.room = "";
  online.token = "";
  online.ready = [false, false];
  const socket = online.socket;
  online.socket = null;
  if (socket && socket.readyState < WebSocket.CLOSING) socket.close();
}
function connectionWait(title, detail) {
  if (screen === "battle" && game && !game.ended) {
    resetSelection();
    modal(
      "reconnect",
      `<h2>${title}</h2><p>${detail}</p><p>等待期间双方不能操作，回合计时暂停。</p><div class="actions">${button("home", "主动退出本局")}</div>`,
    );
  } else if (screen === "online" || screen === "formation") showOnline();
}
function scheduleReconnect() {
  clearReconnectTimer();
  if (!online.active) return;
  online.reconnectTimer = setTimeout(() => {
    online.reconnectTimer = null;
    if (online.active && online.room && online.token)
      connectOnline({ type: "reconnect", room: online.room, token: online.token }, true);
  }, 2000);
}
function endOnlineDeparture(reason) {
  online.peer = false;
  online.started = false;
  if (screen === "battle" && game && !game.ended) {
    game.ended = { winner: online.seat, reason };
    finish();
  }
  disconnectOnline(false);
  if (screen === "online" || screen === "formation") {
    online.error = reason;
    showOnline();
  }
}
function showOnline() {
  const fileWarning =
    location.protocol === "file:"
      ? '<div class="net-status">房主双击联机包中的「启动联机服务器.command」，再从浏览器打开 <a href="http://localhost:7100/">房主入口</a>。</div>'
      : "";
  let content;
  if (!online.active) {
    content = `${fileWarning}${online.error ? `<div class="net-status">${online.error}</div>` : ""}
      <h3>创建或加入对战房间</h3><p>创建者成为蓝方与同步主机，加入者成为红方。双方分别用 100 金编队，准备后抛硬币决定先手。</p>
      <div class="net-actions">${button("createRoom", "创建对战房间", "primary")}
      <div class="room-join"><input id="roomCode" class="room-input" maxlength="4" placeholder="房间码" autocomplete="off" aria-label="四位房间码">${button("joinRoom", "加入房间")}</div></div>`;
  } else {
    const maps = chapters
      .slice(0, 5)
      .map(
        (ch, i) =>
          `<button class="map-pick ${online.level === i ? "active" : ""}" data-action="netlevel:${i}" ${online.host ? "" : "disabled"}>${roman[i]}<br>${ch.name}</button>`,
      )
      .join("");
    const formationText = (seat) => rosters[seat].map((kind) => units[kind].name).join(" · ");
    const playerCard = (seat) =>
      `<div class="net-player ${online.peer && online.ready[seat] ? "ready" : ""}"><b>${seat ? "红方" : "蓝方"} · ${seat === online.seat ? "你" : seat ? "对手" : "房主"}</b><div class="small">${online.peer ? (online.ready[seat] ? "✓ 已准备" : "正在编队") : "等待加入"}</div><div class="net-roster">${formationText(seat)}</div></div>`;
    const bothReady = online.ready.every(Boolean);
    content = `${online.error ? `<div class="net-status">${online.error}</div>` : ""}<div class="net-status ${online.peer ? "connected" : ""}">${online.peer ? (bothReady ? "双方已准备，可以抛硬币开局" : "双方已连接，请分别完成编队准备") : "房间已创建，等待另一位玩家加入"}</div>
      <div class="small">四位房间码</div><div class="room-code">${online.room}</div>
      <div class="net-players">${playerCard(0)}${playerCard(1)}</div>
      ${button("onlineFormation", online.ready[online.seat] ? "取消准备并修改军团" : "自定义军团并准备", online.ready[online.seat] ? "" : "primary")}
      <h3>${online.host ? "选择战场" : "房主选择战场"}</h3><div class="map-picks">${maps}</div>
      ${online.host ? button("flip", "抛硬币 · 开始对战", "primary", !online.peer || !bothReady) : `<p>${online.ready[online.seat] ? "已准备，等待房主开始。" : "请先完成自己的军团准备。"} 先后手由服务器随机决定。</p>`}`;
  }
  const addresses = online.addresses.length
    ? '<p>发给同一 Wi-Fi 的朋友</p><div class="address-list">' +
      online.addresses
        .filter((a) => !a.includes("localhost"))
        .map((a) => "<div>" + escapeText(a) + "</div>")
        .join("") +
      "</div>"
    : "<p>服务器启动后，终端会显示本机与局域网地址。</p>";
  showScreen(
    "online",
    heading("联机对战", "LAN MULTIPLAYER", "home") +
      `<div class="online-layout"><section class="box online-panel">${content}</section>
      <section class="box online-panel"><h3>连接方法</h3><p>1. 两台电脑连接同一 Wi-Fi。<br>2. 房主启动服务器，在本机网页创建房间。<br>3. 好友打开房主分享的网址，输入四位房间码。<br>4. 房主先选战场，双方布阵并准备，再抛硬币开局。</p>${addresses}
      <p class="net-footnote">服务器校验编队并随机决定先后手；房主客户端同步棋盘状态。再战沿用双方编队。掉线或刷新后可在 120 秒内恢复，等待期间暂停计时。换地图后，双方需要重新布阵。</p></section></div>`,
  );
}
function connectOnline(intent, quiet = intent.type === "reconnect") {
  if (location.protocol === "file:") {
    online.error = "请先启动联机服务器，再通过浏览器地址进入";
    showOnline();
    return;
  }
  if (online.socket?.readyState === WebSocket.OPEN) {
    netSend(intent);
    return;
  }
  if (online.socket?.readyState === WebSocket.CONNECTING) return;
  clearReconnectTimer();
  online.error = quiet ? "连接中断，正在自动重连…" : "正在连接本机服务器…";
  if (!quiet || screen === "online") showOnline();
  const socket = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/ws");
  online.socket = socket;
  socket.onopen = () => {
    if (online.socket !== socket) return;
    online.error = "";
    socket.send(JSON.stringify(intent));
  };
  socket.onmessage = (event) => {
    if (online.socket !== socket) return;
    let message;
    try {
      message = JSON.parse(event.data);
    } catch {
      return;
    }
    handleOnlineMessage(message);
  };
  socket.onerror = () => {
    if (online.socket !== socket) return;
    online.error = "无法连接服务器，将自动重试；请确认启动脚本正在运行";
    if (screen === "online") showOnline();
  };
  socket.onclose = () => {
    if (online.socket !== socket) return;
    online.socket = null;
    if (!online.active) return;
    online.peer = false;
    online.pending = false;
    online.error = "连接中断，正在自动重连…";
    connectionWait("连接中断", "正在自动重连并恢复当前战局；房间会保留 120 秒。");
    scheduleReconnect();
  };
}
function handleOnlineMessage(message) {
  if (message.type === "error") {
    online.error = message.message;
    if (screen === "online" || screen === "formation" || !online.active) showOnline();
    else notify(message.message);
    return;
  }
  if (message.type === "reconnectFailed") {
    disconnectOnline(false);
    game = null;
    online.error = message.message;
    showOnline();
    return;
  }
  if (message.type === "created" || message.type === "joined") {
    online.active = true;
    online.mode = "duel";
    online.host = message.seat === 0;
    online.seat = message.seat;
    online.room = message.room;
    if (message.token) online.token = message.token;
    online.level = message.level || 0;
    online.addresses = message.addresses || [];
    online.peer = message.type === "joined";
    online.started = false;
    online.ready = [...(message.ready || [false, false])];
    rosters = (message.formations || [defaultRoster(), defaultRoster()]).map((roster) => [...roster]);
    deploymentPositions = (message.placements || [null, null]).map((placement) =>
      Array.isArray(placement) ? [...placement] : null,
    );
    online.error = "";
    saveOnlineSession();
    showOnline();
    return;
  }
  if (message.type === "reconnected") {
    clearReconnectTimer();
    online.active = true;
    online.mode = "duel";
    online.host = message.seat === 0;
    online.seat = message.seat;
    online.room = message.room;
    online.level = message.level || 0;
    online.addresses = message.addresses || [];
    online.peer = Boolean(message.peerConnected);
    online.started = Boolean(message.started);
    online.pending = false;
    online.ready = [...(message.ready || [false, false])];
    rosters = (message.formations || [defaultRoster(), defaultRoster()]).map((roster) => [...roster]);
    deploymentPositions = (message.placements || [null, null]).map((placement) =>
      Array.isArray(placement) ? [...placement] : null,
    );
    online.error = "";
    saveOnlineSession();
    if (!online.started) {
      game = null;
      showOnline();
      return;
    }
    currentLevel = online.level;
    duel = true;
    nextFirst = message.first;
    begin();
    if (message.state) {
      game = unpackGame(message.state);
      currentLevel = game.level;
      nextFirst = game.first;
      resetSelection();
      closeModal();
      renderBattle();
      if (game.ended) finish();
    } else {
      playOpeningCoin(message.first);
    }
    if (!game.ended && !online.peer) connectionWait("等待对手重连", "对手暂时离线，恢复连接后会继续当前战局。");
    if (online.host) syncOnline();
    notify("战局已恢复 · 先后手与棋盘保持不变");
    return;
  }
  if (message.type === "formation" || message.type === "ready") {
    online.ready = [...message.ready];
    if (message.roster) rosters[message.seat] = [...message.roster];
    if (message.type === "formation")
      deploymentPositions[message.seat] = Array.isArray(message.placement) ? [...message.placement] : null;
    online.error = "";
    if (message.type === "ready" && message.seat === online.seat) {
      editing = online.seat;
      currentLevel = online.level;
      showFormation();
    } else if (screen === "online" || (message.seat === online.seat && screen === "formation")) showOnline();
    return;
  }
  if (message.type === "level") {
    online.level = message.level;
    online.ready = [false, false];
    deploymentPositions = [null, null];
    if (screen === "online" || screen === "formation") showOnline();
    notify("已更换战场，请双方重新布阵");
    return;
  }
  if (message.type === "flip") {
    online.started = true;
    online.pending = false;
    online.mode = "duel";
    online.level = message.level;
    currentLevel = message.level;
    duel = true;
    rosters = message.formations.map((roster) => [...roster]);
    deploymentPositions = (message.placements || [null, null]).map((placement) =>
      Array.isArray(placement) ? [...placement] : null,
    );
    nextFirst = message.first;
    begin();
    playOpeningCoin(message.first);
    return;
  }
  if (
    message.type === "action" &&
    online.host &&
    online.peer &&
    online.started &&
    game &&
    message.from === game.turn
  ) {
    const action = message.action;
    if (!action || !["move", "attack", "bump", "skill"].includes(action.type)) return;
    if (action.type === "skill" && !Number.isInteger(action.index)) return;
    if (action.type === "skill" && action.card === "support") {
      if (!playableUnits.includes(action.kind)) return;
      game.supportKind = action.kind;
    }
    const canonical =
      action.type === "skill" ? skillOptions(game, action.index) : options(game, game.pieces.get(action.id));
    const legal = canonical.find(
      (candidate) =>
        candidate.type === action.type && candidate.to === action.to && candidate.card === action.card,
    );
    if (legal) perform(legal);
    else syncOnline();
    return;
  }
  if (
    message.type === "end" &&
    online.host &&
    online.peer &&
    online.started &&
    game &&
    message.from === game.turn
  ) {
    endTurn(message.from);
    return;
  }
  if (message.type === "state" && !online.host && online.started) {
    applyOnlineState(message);
    return;
  }
  if (message.type === "peerReconnected") {
    online.peer = true;
    online.error = "";
    if (dialog === "reconnect") closeModal();
    if (screen === "online") showOnline();
    if (screen === "battle") {
      renderBattle();
      if (online.host) syncOnline();
    }
    if (screen === "result") {
      const again = $('#popup [data-action="again"]');
      if (again) again.disabled = !online.host;
    }
    notify("对手已重连 · 继续当前战局");
    return;
  }
  if (message.type === "peerLeft" && message.reconnectable) {
    online.peer = false;
    online.pending = false;
    online.error = "对手掉线，正在等待重连…";
    connectionWait("对手掉线，等待重连", "战局已保留 120 秒；对手刷新页面或恢复网络后即可继续。");
    if (screen === "result") {
      const again = $('#popup [data-action="again"]');
      if (again) again.disabled = true;
    }
    return;
  }
  if (message.type === "peerLeft" && message.intentional) {
    endOnlineDeparture("对手已主动离开，联机对战结束");
    return;
  }
  if (message.type === "peerTimeout") {
    endOnlineDeparture("对手未在 120 秒内重连，联机对战结束");
  }
}
function packGame(s) {
  return {
    ...s,
    pieces: [...s.pieces.values()],
    spaces: [...s.spaces],
    chests: [...s.chests],
    aiStages: [...s.aiStages],
  };
}
function unpackGame(data) {
  const pieces = new Map(data.pieces.map((unit) => [unit.id, unit]));
  return {
    ...data,
    pieces,
    spaces: new Map(data.spaces),
    chests: new Map(data.chests),
    aiStages: new Map(data.aiStages),
    feedbackLog: Array.isArray(data.feedbackLog) ? data.feedbackLog : [],
    stormClock: Number.isFinite(data.stormClock) ? data.stormClock : STORM_INTERVAL,
    forts: data.forts.map((fort) => pieces.get(fort.id) || fort),
    camps: data.camps.map((camp) => pieces.get(camp.id) || camp),
    gates: (data.gates || []).map((gate) => pieces.get(gate.id) || gate),
    ram: data.ram ? pieces.get(data.ram.id) || data.ram : null,
  };
}
function syncOnline(action = null, events = [], origin = null) {
  if (!online.active || !online.host || !game) return;
  netSend({ type: "state", state: packGame(game), action, events, origin });
}
function applyOnlineState(message) {
  const previousTurn = game?.turn;
  const previousRound = game?.round;
  const wasPending = online.pending;
  const selectedSupport = game?.supportKind;
  const pendingSupport = game?.pendingSupport;
  game = unpackGame(message.state);
  online.pending = false;
  currentLevel = game.level;
  nextFirst = game.first;
  if (message.action) animateAction(message.action, message.origin);
  if (message.events?.length) feedback(message.events);
  if (game.ended) {
    redraw();
    clearTimeout(visualTimer);
    visualTimer = setTimeout(finish, reduced ? 0 : 360);
    return;
  }
  if (
    wasPending ||
    message.action ||
    message.events?.length ||
    previousTurn !== game.turn ||
    previousRound !== game.round
  ) {
    resetSelection();
    renderBattle();
    if (message.events?.some((event) => event.label === "技能盒出现")) notify("新的技能盒已出现在随机空格");
  } else if (screen === "battle") {
    game.supportKind = selectedSupport;
    game.pendingSupport = pendingSupport;
    updateClock();
    updateHint();
  }
}
function playOpeningCoin(first) {
  for (const timer of online.coinTimers) clearTimeout(timer);
  online.coinTimers = [];
  modal(
    "coin",
    `<h2>开局抛硬币</h2><div class="coin-stage"><div class="coin-toss ${first ? "red" : ""}"><div class="coin-face">蓝方</div><div class="coin-face back">红方</div></div></div><div class="coin-result" id="coinResult">服务器正在决定先后手…</div><p>结果由服务器随机生成，双方结果一致。</p>`,
    "coin-dialog",
  );
  fx("choose");
  const duration = reduced ? 650 : 2700;
  online.coinTimers.push(
    setTimeout(
      () => {
        if ($("#coinResult"))
          $("#coinResult").textContent =
            (first ? "红方" : "蓝方") + "先手" + (first === online.seat ? " · 由你开始" : "");
      },
      Math.max(200, duration - 650),
    ),
  );
  online.coinTimers.push(
    setTimeout(() => {
      if (dialog === "coin") closeModal();
      renderBattle();
      syncOnline();
    }, duration),
  );
}
function playerBadge() {
  const label = isLocalAccount() ? "本机账号 · 全关开放 · 不计排名" : "玩家 ID";
  return `<div class="home-player"><span class="hp-label">${label}</span><b class="hp-name">${escapeText(playerData.active)}</b><button class="hp-switch" data-action="players">切换 / 新建</button></div>`;
}
function playerChip(name) {
  const active = name === playerData.active;
  const chip = `<button class="player-chip ${active ? "active" : ""}" data-action="pickPlayer:${encodeURIComponent(name)}">${active ? "◆ " : ""}${escapeText(name)}${name === LOCAL_ACCOUNT ? " · 全关 / 不排名" : ""}</button>`;
  if (name === LOCAL_ACCOUNT) return chip;
  return `<span class="player-entry ${active ? "active" : ""}">${chip}<button class="player-del" data-action="askDeletePlayer:${encodeURIComponent(name)}" title="删除玩家「${escapeText(name)}」" aria-label="删除玩家「${escapeText(name)}」">✕</button></span>`;
}
let deleteReturn = "players";
function showPlayerDialog() {
  if (dialog === "pause") returnDialog = "pause";
  else returnDialog = "";
  const names = Object.keys(playerData.players);
  modal(
    "players",
    `<h2>玩家 ID</h2><p class="player-note">「本机账号」开放全部关卡、不计入排行榜；其他玩家 ID 独立记录战绩并参与排名。点击 ID 右侧的 ✕ 可删除该玩家。</p>
    <div class="player-list">${names.map(playerChip).join("")}</div>
    <div class="player-create"><input id="newPlayerName" maxlength="12" placeholder="输入新玩家 ID（最多 12 字）" autocomplete="off" aria-label="新玩家 ID"><button class="btn primary" data-action="createPlayer">创建并进入</button></div>
    <div class="actions">${button("close", "完成")}</div>`,
  );
  const input = $("#newPlayerName");
  input?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      dispatch("createPlayer");
    }
  });
  setTimeout(() => input?.focus(), 40);
}
function showDeleteDialog(name) {
  if (
    !name ||
    name === LOCAL_ACCOUNT ||
    !Object.prototype.hasOwnProperty.call(playerData.players, name)
  ) {
    if (screen === "leaderboard") showLeaderboard();
    else showPlayerDialog();
    return;
  }
  const book = playerData.players[name] || {};
  const cleared = Object.values(book).filter(isClearedRecord).length;
  const scored = Object.values(book).filter((record) => record && Number.isFinite(record.score)).length;
  const detail = scored
    ? `该玩家已有 <b>${scored}</b> 关成绩${cleared ? `（其中 ${cleared} 关已通关）` : ""}。`
    : "该玩家暂无战绩记录。";
  modal(
    "deletePlayer",
    `<h2>删除玩家 ID</h2>
    <p class="player-note">确定要删除玩家「<b>${escapeText(name)}</b>」吗？${detail}删除后该 ID 及其全部战绩会从本机永久移除，排行榜上不再显示，也无法再通过该 ID 找回记录。</p>
    <div class="actions">${button("cancelDeletePlayer", "取消")}${button(`confirmDeletePlayer:${encodeURIComponent(name)}`, "确认删除", "danger")}</div>`,
    "confirm-delete",
  );
  fx("warn");
}
function showHome(leaveOnline = true) {
  if (leaveOnline) disconnectOnline();
  game = null;
  showScreen(
    "home",
    `
    ${playerBadge()}
    <div class="home-tools"><div class="tools">${icon("sound", "声音设置", "♫")}</div></div>
    <div class="title"><div class="title-crown"><span></span>${px("crown")}<span></span></div>
      <h1 class="brush" data-label="锈铁王冠">锈铁王冠</h1>
      <div class="subtitle">THE RUSTED CROWN</div>
    </div>
    <nav class="main-nav" aria-label="游戏菜单">
      ${button("campaign", img("sword") + "单人战役", "primary")}
      ${button("versus", img("shield") + "同屏对战", "secondary")}
      ${button("online", img("helmet") + "联机对战", "secondary")}
      ${button("leaderboard", img("crown") + "排行榜", "secondary")}
      ${button("help", img("scroll") + "作战指南")}
    </nav>
    <div class="home-foot row"><span>第八组　·　CS101A</span>
    <div class="flex"><button data-action="credits">制作与素材</button><span>◆</span><button data-action="full">全屏显示</button></div></div>
  `,
  );
}
function heading(name, sub, back) {
  return (
    '<header class="topline row">' +
    button(back, "‹　返回") +
    '<div class="screen-title"><h2 class="brush">' +
    name +
    '</h2><div class="roman">' +
    sub +
    "</div></div>" +
    tools() +
    "</header>"
  );
}
function showLeaderboard() {
  const localNote = isLocalAccount() ? '<small class="local-account-tag">全关开放 · 不计入排名</small>' : "";
  const activeDelete = isLocalAccount()
    ? ""
    : `<button class="manager-del" data-action="askDeletePlayer:${encodeURIComponent(playerData.active)}" title="删除当前玩家 ID">删除该 ID</button>`;
  const playerManager = `<div class="player-manager"><span>当前玩家：<b>${escapeText(playerData.active)}</b>${localNote}</span><input id="playerName" maxlength="12" placeholder="输入玩家名字" aria-label="玩家名字"><button data-action="switchPlayer">切换 / 新建玩家</button>${activeDelete}</div>`;
  const tabs = `<div class="ranking-tabs">${button("rankTab:total", "总分排名", leaderboardTab === "total" ? "primary" : "")}${button("rankTab:single", "单关排名", leaderboardTab === "single" ? "primary" : "")}</div>`;
  const rankedPlayers = Object.entries(playerData.players).filter(([name]) => name !== LOCAL_ACCOUNT);
  const emptyRanking =
    '<div class="ranking-empty">本机账号不计入排名；创建玩家 ID 并取得战役成绩后即可上榜。</div>';
  let content;
  if (leaderboardTab === "total") {
    const rows = rankedPlayers
      .filter(([, book]) => Object.keys(book).length)
      .map(([name, book]) => {
        const levels = chapters.map((_, i) => book[i]);
        const total = Math.round(levels.reduce((sum, record) => sum + (record?.score || 0), 0) * 10) / 10;
        const grade = scoreGrade(total / chapters.length);
        return { name, levels, total, grade };
      })
      .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, "zh-CN"));
    content =
      `<div class="ranking-caption">每人七关最佳分相加 · 满分 ${chapters.length * 100}</div>` +
      (rows.length
        ? `<div class="total-ranking">${rows.map((row, index) => `<article class="total-rank-row ${row.name === playerData.active ? "current" : ""}"><div class="rank-position">${index + 1}</div><div class="rank-player"><b>${escapeText(row.name)}</b><strong>${fmtScore(row.total)}<small> / ${chapters.length * 100}</small></strong><span class="rank rank-${row.grade}">${row.grade}</span></div><div class="level-scores">${row.levels.map((record, i) => `<div><span>${roman[i]}</span><b>${record ? fmtScore(record.score) : "—"}</b><small>${record?.rank || "未完成"}</small></div>`).join("")}</div><button class="rank-del" data-action="askDeletePlayer:${encodeURIComponent(row.name)}" title="删除玩家「${escapeText(row.name)}」" aria-label="删除玩家「${escapeText(row.name)}」">删除</button></article>`).join("")}</div>`
        : emptyRanking);
  } else {
    const rows = rankedPlayers
      .filter(([, book]) => book[leaderboardLevel])
      .map(([name, book]) => ({ name, record: book[leaderboardLevel] }))
      .sort((a, b) => (b.record?.score || -1) - (a.record?.score || -1) || a.name.localeCompare(b.name, "zh-CN"));
    content =
      `<div class="level-tabs">${chapters.map((chapter, i) => `<button class="map-pick ${leaderboardLevel === i ? "active" : ""}" data-action="rankLevel:${i}">${roman[i]}<br>${chapter.name}</button>`).join("")}</div><div class="ranking-caption">${roman[leaderboardLevel]} · ${chapters[leaderboardLevel].name}　每人仅取本关最佳成绩</div>` +
      (rows.length
        ? `<div class="single-ranking">${rows.map((row, index) => `<article class="single-rank-row ${row.name === playerData.active ? "current" : ""}"><span class="rank-position">${index + 1}</span><b>${escapeText(row.name)}</b><strong>${row.record ? fmtScore(row.record.score) : "—"}<small> / 100</small></strong><span class="rank rank-${row.record?.rank || "C"}">${row.record?.rank || "—"}</span><div class="mini-breakdown">${row.record?.items ? row.record.items.map((item) => `${item.name} ${fmtScore(item.points)}`).join(" · ") : "尚无本关成绩"}</div><button class="rank-del" data-action="askDeletePlayer:${encodeURIComponent(row.name)}" title="删除玩家「${escapeText(row.name)}」" aria-label="删除玩家「${escapeText(row.name)}」">删除</button></article>`).join("")}</div>`
        : emptyRanking);
  }
  showScreen(
    "leaderboard",
    heading("排行榜", "LOCAL RANKINGS", "home") +
      `<section class="leaderboard box">${playerManager}${tabs}${content}<p class="ranking-foot">成绩保存在此浏览器中；本机账号全关开放但不计入排名，其他玩家 ID 的战斗成绩会记入各自排名。</p></section>`,
  );
}
function showChapters() {
  const ch = chapters[currentLevel];
  const freePlay = !duel && isLocalAccount();
  const cards = (duel ? chapters.slice(0, 5) : chapters)
    .map((c, i) => {
      const locked = i > unlocked && !duel && !freePlay;
      const art = ["valley", "valley", "dawn", "dawn", "winter", "dawn", "winter"][i];
      const token = ["tent1", "archer1", "gun1", "castle1", "crown", "gate1", "ram0"][i];
      const done = !duel && isClearedRecord(records[i]);
      return `<button class="stage box ${currentLevel === i ? "active" : ""}" data-action="select:${i}" ${locked ? "disabled" : ""}>
      <div class="art" style="background-image:url('${resource(art + ".png")}');background-position:${[20, 85, 10, 90, 70, 35, 80][i]}% 50%">
        ${px(token)}<span>${roman[i]}</span>
      </div>
      <h3>${c.name}</h3><div class="small">${c.army}</div>
      <span class="status">${locked ? "通关前一关解锁" : done ? "✓ 已攻破" : currentLevel === i ? "◆ 已选择" : "可出战"}</span>
    </button>`;
    })
    .join("");
  showScreen(
    "chapters",
    heading(duel ? "双人对战" : "王冠之路", duel ? "LOCAL DUEL" : "CAMPAIGN", "home") +
      '<div class="trail">' +
      cards +
      '</div><section class="story box">' +
      px(duel ? "castle0" : "guard0") +
      "<div><h3>" +
      (duel ? "同屏轮流指挥 · " + ch.name : ch.quote) +
      "</h3><p>" +
      (duel ? "双方各用 100 金编队，随机先手。全歼敌军或破营立即获胜，回合耗尽按双方战绩结算。" : ch.story) +
      '</p><p class="small">' +
      (duel ? "每方每回合 30 秒、共享 6 点移动力；击毁敌营、全歼敌军或战绩领先者获胜。" : ch.tip) +
      (freePlay ? '</p><p class="small">本机账号：全部关卡已开放，成绩不计入排行榜。</p>' : "</p>") +
      "</div>" +
      button("formation", "编成出战　›", "primary") +
      "</section>",
  );
}
function showFormation() {
  const tutorial = !duel && !online.active && currentLevel === 0;
  if (tutorial) rosters[editing] = openingRoster();
  if (!tutorial && rosterCost(rosters[editing]) > BUDGET) {
    rosters[editing] = defaultRoster();
    deploymentPositions[editing] = null;
  }
  const roster = rosters[editing];
  const left = tutorial ? 0 : BUDGET - rosterCost(roster),
    ch = chapters[currentLevel];
  const previewGame = makeGame(currentLevel, duel, rosters, 0, deploymentPositions);
  const rows = playableUnits
    .map((k) => {
      const unit = units[k],
        n = roster.filter((x) => x === k).length;
      return `<div class="recruit">
      <div class="portrait">${px(k + editing)}</div><div><h3 class="flex">${unit.name}${unitRoleIcon(k)}<span class="price flex">${img("coin")}${unit.cost}</span></h3>
      ${unitStats(k)}</div>
      <div class="counter flex"><button class="icon-btn" data-action="minus:${k}" aria-label="减少${unit.name}" ${!tutorial && n ? "" : "disabled"}>−</button>
      <span>${n}</span><button class="icon-btn" data-action="plus:${k}" aria-label="增加${unit.name}" ${tutorial || left < unit.cost || roster.length >= 4 ? "disabled" : ""}>＋</button></div></div>`;
    })
    .join("");
  const start = online.active ? "保存布阵并准备" : duel && editing === 0 ? "下一步 · 红方布阵" : "确认布阵并出战";
  const back = online.active ? "onlineLobby" : editing ? "blueEdit" : "chapters";
  showScreen(
    "formation",
    heading(online.active ? "我的联机军团" : "编成与布阵", "FORMATION", back) +
      `
    <div class="formation"><section class="box">
    <div class="balance"><h3 class="${editing ? "red" : "blue"}">${editing ? "红方 · 王国军" : "蓝方 · 反抗军"}</h3><div class="flex"><span class="small">${tutorial ? "开场教学编队" : "剩余预算"}</span><span class="budget flex">${tutorial ? "四兵种 · 免费" : img("coin") + left + " / 100"}</span></div></div>
    ${tutorial ? '<div class="formation-tutorial">⚑ 四种战斗兵种全部上场 · 跟随战场光圈学习操作</div>' : ""}${rows}<div class="footnote row"><span>出战　<b class="gold">${roster.length} / 4</b></span>
      <button data-action="reset">${tutorial ? "恢复教学阵容" : "恢复默认组合"}</button></div></section>
    <section class="preview box"><div class="rule">⌖ 开局自由布阵</div>
    <h3 style="margin-top:10px">${ch.name}</h3><canvas id="mini" width="808" height="630" aria-label="点击己方士兵，再点击绿色空格调整开局站位"></canvas>
    <p id="deployHint" class="small"></p>
    <p>${online.active ? "站位随编队保存，由服务器校验。" : duel ? "双方分别布阵；每回合 30 秒，共享 6 点移动力。" : ch.rounds + " 回合内攻破敌方大本营；回合耗尽即失败。"}</p>
    <p class="small">点己方士兵，再点绿色空格调整站位。</p>
    <div class="flex">${button("resetDeployment", "↺ 默认站位")}${button("deploy", start, "primary", roster.length === 0)}</div></section></div>`,
  );
  let formationSelected = null;
  const owned = () =>
    troops(previewGame, editing).filter((unit) => unit.formationOwner === editing && unit.kind !== "ram");
  const paintFormation = () => {
    const unit = previewGame.pieces.get(formationSelected);
    const zone = deploymentCells(previewGame, editing, unit);
    $("#deployHint").textContent = unit
      ? units[unit.kind].name +
        " · 距己方大本营 " +
        deployRadius(unit.kind) +
        " 格内" +
        (unit.kind === "gun" ? " · 禁入河流" : "")
      : "距己方大本营　攻城炮 " + GUN_RANGE + " 格内　其他 " + DEPLOY_RANGE + " 格内";
    const placementChoices = unit
      ? zone.filter((to) => to !== unit.p).map((to) => ({ type: "deploy", id: unit.id, to, cost: 0 }))
      : [];
    paintMap($("#mini"), previewGame, {
      selected: formationSelected,
      choices: placementChoices,
      deploymentZone: zone,
    });
  };
  $("#mini").addEventListener("click", (event) => {
    const p = pointOnBoard(event);
    if (!onBoard(p)) return;
    const unit = previewGame.pieces.get(formationSelected);
    if (unit && p !== unit.p && deploymentCells(previewGame, editing, unit).includes(p)) {
      deploymentPositions[editing] = owned()
        .sort((a, b) => a.formationIndex - b.formationIndex)
        .map((ally) => (ally.id === unit.id ? p : ally.p));
      showFormation();
      notify("✓ 开局站位已保存");
      return;
    }
    const clicked = pieceAt(previewGame, p);
    if (clicked && !clicked.fixed && clicked.formationOwner === editing && clicked.kind !== "ram") {
      formationSelected = formationSelected === clicked.id ? null : clicked.id;
      paintFormation();
      fx("tap");
    } else {
      notify(unit?.kind === "gun" ? "攻城炮限大本营 2 格内，请选择绿色空格" : "先点己方士兵，再点绿色空格");
    }
  });
  paintFormation();
}
function help() {
  returnDialog = dialog === "pause" ? "pause" : "";
  modal(
    "help",
    `<h2>作战指南</h2><div class="read">
    <p><b>胜利目标</b>　在限定回合内击毁敌方大本营（8 点耐久）即可获胜；我方全灭、大本营被毁或回合耗尽则失败。双人可破营或全歼对方取胜。</p>
    <p><b>回合与操作</b>　每个我方回合限时 30 秒（第一关开场引导期间全程不计时，引导中的操作仅作演示，结束或跳过后恢复默认站位），共享 6 点移动力，敌方随后行动。点士兵或左侧卡片选人：青色格移动、红色格攻击、黄色格碰撞；点目标格预览，再点一次或按「确认」执行，右键取消。每名战斗兵种每回合可免费攻击一次。治疗师无普攻，首次普通移动后为自己和正交相邻友军恢复 2 血。</p>
    <p><b>地形</b>　草地每格耗 1 点移动力；河流每格耗 2 点，攻城炮不能进入；山壁阻挡通行和直线射击；岩浆进入时失去 2 点生命。</p>
    <p><b>兵种图鉴</b>　初始布阵距己方大本营最近一格，按横竖步数计。攻城炮限 2 格，其余兵种限 4 格。弓手贴身伤害 2，远射伤害 3。</p><div class="unit-guide">${playableUnits.map((kind) => '<div class="unit-guide-item">' + unitRoleIcon(kind) + "<b>" + units[kind].name + "</b>" + unitStats(kind) + "</div>").join("")}</div>
    <p><b>碰撞</b>　与周围八格内任一方向的敌兵碰撞（上下左右、斜向皆可），消耗对方所在格的移动力，双方各受 1 点伤害，敌兵沿同方向被击退 1 格（落点被挡住时无法碰撞）。治疗师也可碰撞。进入岩浆额外扣 2 血。</p>
    <p><b>技能牌</b>　踩到问号技能盒：75% 随机获得一张技能牌，25% 触发陷阱失去 2 点生命；新技能盒每 30 秒刷新，第一关首个盒子必出「支援」。</p>
    <div class="unit-guide skill-guide">${Object.keys(skills)
      .map(
        (key) =>
          '<div class="unit-guide-item"><span class="skill-guide-icon">' +
          img(skills[key].icon) +
          "</span><b>" +
          skills[key].name +
          "</b><small>" +
          skills[key].desc +
          "</small></div>",
      )
      .join("")}</div>
    <p><b>营地与援军</b>　敌方小营地 5 点耐久，击毁它会获得一张「烈焰轰击」。只要敌方大本营或小营地还有一个未毁，就会按右上方的预告继续增援。</p>
    <p><b>特殊关卡</b>　VI 双层城门：先击毁两座城门，大本营才会解除保护。VII 破城锤：护送破城锤抵达 ▼ 会立即轰击大本营 4 点，之后每个我方回合开始时再轰 2 点；它被毁也不影响常规攻城。</p>
    <p><b>首领与风暴</b>　铁冠统帅生命降到一半后狂暴：获得 2 点护盾、震击周围一格敌兵，之后攻击 +1。最后 2 回合（第一关无风暴，第五关 4 回合）风暴来袭：双方士兵每 30 秒失去 1 点生命，营地和城门不受影响。</p>
    <p><b>评分与玩家 ID</b>　通关、速度、大本营、小营地、兵力各 20 分，合计 100 分（S≥90 / A≥80 / B≥70 / C）。首页左上角可创建或切换玩家 ID。「本机账号」开放全部七关、保存本地通关标记但不参与排名；普通玩家 ID 按各自实际通关记录解锁关卡，并以最佳成绩参与排行榜。</p></div>
    <div class="actions">${!duel && !online.active && currentLevel === 0 && screen === "battle" && game && !game.ended && game.turn === 0 ? button("guideRestart", "重看战场引导") : ""}${button("close", "明白了", "primary")}</div>`,
    "wide",
  );
}
function soundDialog() {
  returnDialog = dialog === "pause" ? "pause" : "";
  const slider = (id, name, value) =>
    `<label class="row setting">${name}<input type="range" min="0" max="100" value="${value}" id="${id}"><span id="${id}Value">${value}%</span></label>`;
  modal(
    "sound",
    "<h2>声音设置</h2>" +
      slider("music", "背景音乐", musicLevel) +
      slider("sound", "音效", soundLevel) +
      '<div class="actions">' +
      button("close", "完成", "primary") +
      "</div>",
  );
  $("#music").oninput = (e) => {
    musicLevel = +e.target.value;
    $("#musicValue").textContent = musicLevel + "%";
    save("music", musicLevel);
    setTrack(screen === "battle" ? "march" : "bard");
  };
  $("#sound").oninput = (e) => {
    soundLevel = +e.target.value;
    $("#soundValue").textContent = soundLevel + "%";
    save("sound", soundLevel);
  };
  $("#sound").onchange = () => fx("choose");
}
function credits() {
  const link = (url, label) => '<a href="' + url + '" target="_blank" rel="noopener">' + label + "</a>";
  const oga = (slug, name) => link("https://opengameart.org/content/" + slug, name);
  modal(
    "credits",
    `<h2>制作与素材</h2><div class="read">
    <p><b>锈铁王冠　·　CS101A 第八组</b>　赵嘉萱、许子宸<br>根据小组提案制作的离线试玩版。</p>
    <p><b>远景</b>　CraftPix.net 2D Game Assets　
    ${oga("nature-landscape-pixel-background", "Nature Landscape Pixel Background")} /
    ${oga("snowy-summits-pixel-art-winter-background", "Snowy Summits")} · ${link("https://opengameart.org/content/oga-by-30-faq", "OGA-BY 3.0")}。山脉分层经调色、裁剪与重新合成。</p>
    <p><b>图标</b>　${link("https://ravenmore.itch.io/", "Ravenmore")} · ${oga("fantasy-icon-pack-by-ravenmore-0", "Fantasy Icon Pack")} · ${link("https://creativecommons.org/licenses/by/3.0/", "CC BY 3.0")}。使用原图标，界面按比例缩放。</p>
    <p><b>配乐</b>　RandomMind · ${oga("medieval-the-bards-tale", "The Bard’s Tale")}，Eldritch Grim · ${oga("epic-march-loop", "Epic March Loop")}。<br><b>音效</b>　SubspaceAudio · ${oga("512-sound-effects-8-bit-style", "512 Sound Effects")}。以上音乐与音效为 CC0，已转换音频格式。</p>
    <p><b>字体</b>　Ma Shan Zheng（中文子集）、Cinzel · SIL OFL 1.1。</p>
    <details><summary>字体授权全文</summary><pre id="licenses"></pre></details></div>
    <div class="actions">${button("close", "返回", "primary")}</div>`,
    "wide",
  );
  $("#licenses").textContent = window.OFL || "请查看源码 assets 目录中的 brush-OFL.txt 和 cinzel-OFL.txt。";
}
function pause() {
  if (screen !== "battle" || game.ended) return;
  if (online.active) {
    modal(
      "pause",
      '<h2>联机菜单</h2><p>联机战斗不会因菜单暂停，当前回合计时仍由同步主机推进。</p><div class="actions">' +
        button("continue", "返回战斗", "primary") +
        button("help", "作战指南") +
        '</div><div class="actions">' +
        button("sound", "声音设置") +
        button("home", "退出本局") +
        "</div>",
    );
    return;
  }
  modal(
    "pause",
    "<h2>战斗暂停</h2><p>" +
      chapters[currentLevel].name +
      "　·　第 " +
      game.round +
      " / " +
      chapters[currentLevel].rounds +
      " 回合" +
      '</p><div class="actions">' +
      button("continue", "继续战斗", "primary") +
      button("help", "作战指南") +
      '</div><div class="actions">' +
      button("sound", "声音设置") +
      button("again", "重新挑战") +
      button("home", "主菜单") +
      "</div>",
  );
}
function bar(hp, max, team) {
  return (
    '<div class="meter ' +
    (team ? "enemy" : "") +
    '">' +
    Array.from({ length: max }, (_, i) => '<i class="' + (i < hp ? "full" : "") + '"></i>').join("") +
    "</div>"
  );
}
function faction(t) {
  const f = game.forts[t],
    camp = game.camps[t];
  const wave = t === 1 ? nextEnemyWave(game) : null;
  const boss = troops(game, t).find((unit) => unit.kind === "boss");
  const bossText = boss
    ? `<div class="small">铁冠统帅 ${boss.hp}/${boss.maxHp} · ${boss.enraged ? "阶段 II · 狂暴" : "阶段 I · 统帅"}</div>`
    : "";
  const gates = (game.gates || []).filter((gate) => gate.team === t);
  const gateText = gates.length
    ? `<div class="small">▥ 城门 ${gates.filter((gate) => gate.hp > 0).length}/2${fortProtected(game, f) ? " · 大本营保护中" : " · 已突破"}</div>`
    : "";
  const ramText =
    t === 0 && game.ram
      ? `<div class="small">▰ 破城锤 ${game.ram.hp}/8${game.ram.p === game.ramGoal && game.ram.hp > 0 ? " · 自动攻城" : " · 前往 ▼"}</div>`
      : "";
  const campText =
    t === 1 && !duel
      ? wave
        ? `小营地 ${camp.hp} / 5 · 第 ${wave.round} 回合增援${camp.hp <= 0 ? "（大本营）" : ""}`
        : `小营地 ${camp.hp} / 5 · 增援耗尽`
      : `小营地　${camp.hp} / 5`;
  return `<div class="faction ${t ? "enemy" : ""}">
   <div class="banner">${img(t ? "helmet" : "shield")}</div>
   <div><div class="who ${t ? "red" : "blue"}">${t && !duel ? chapters[currentLevel].army : teamName[t]}</div><div class="small">${campText}</div>${bossText}${gateText}${ramText}</div>
   <div class="fort"><div class="row"><span>大本营</span><b>${f.hp} / 8</b></div>${bar(f.hp, 8, t)}</div></div>`;
}
function begin() {
  const opening =
    !duel && !online.active && currentLevel === 0 && openingUnits.every((kind) => rosters[0].includes(kind));
  game = makeGame(currentLevel, duel, rosters, nextFirst, deploymentPositions);
  if (!connected(game)) throw new Error("关卡通路无效");
  openingGuide = opening ? { step: 0 } : null;
  guideBaseline = opening ? cloneGameData(packGame(game)) : null;
  resetSelection();
  lastNotice = "";
  noticeTime = 0;
  aiDelay = 0;
  showScreen(
    "battle",
    `
  <section id="battle">
    <header class="battle-head"><div id="leftTeam"></div><div class="clock"><small>攻城剩余回合</small><strong id="clock">${pad(roundsLeft(game))}</strong><span id="stormTime"></span></div><div id="rightTeam"></div></header>
    <div class="match-body">
      <div class="side">
        <section id="squad" class="box squad"></section>
        <section class="box terrain-guide">${rule("地形")}
          <div class="legend">
            <span><i class="swatch"></i>⬦ 平地 1</span><span><i class="swatch river"></i>≈ 河流 2 · 炮禁行</span>
            <span><i class="swatch lava"></i>♨ 岩浆 −2</span><span>${px("cliff")}⛰ 阻挡直线</span>
          </div></section>
      </div>
      <div id="map-area"><canvas id="board" width="1616" height="1260" aria-label="10 列 8 行战棋地图"></canvas>
        <div id="effects"></div><div id="hint"></div>
      </div>
      <div class="side">
        <section class="box turnbox"><div class="row"><span id="turnName"></span><span class="num" id="turnTime"></span></div><div class="turn-caption" id="turnCaption">本回合倒计时 · 归零自动结束</div>
        <div class="row movement"><span>共享移动力</span><b id="moveCount"></b></div><div class="pips" id="pips"></div></section>
        <section id="command" class="box command"></section>
        <section id="cards" class="box skillbox"></section>
        <button class="btn primary end" id="end" data-action="end">提前结束本回合　›</button>
        <div class="tools">${icon("help", "规则说明", img("tome"))}${icon("sound", "音量设置", "♫")}${icon("pause", "暂停", "Ⅱ")}</div>
      </div>
    </div>
    <aside id="coach" class="coach" aria-live="polite" hidden></aside>
  </section><canvas id="weather" width="1440" height="810"></canvas>`,
    currentLevel === 4 ? "winter" : currentLevel >= 2 ? "dawn" : "valley",
  );
  const canvas = $("#board");
  canvas.addEventListener("click", (e) => pointSelect(pointOnBoard(e)));
  canvas.addEventListener("mousemove", (e) => {
    const p = pointOnBoard(e);
    if (p !== hover) {
      hover = p;
      redraw();
      updateHint();
    }
  });
  canvas.addEventListener("mouseleave", () => {
    hover = -1;
    redraw();
    updateHint();
  });
  canvas.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    cancelAction();
  });
  lastTick = performance.now();
  if (duel && !online.active) passScreen();
  renderBattle();
  if (!duel && (currentLevel === 0 || currentLevel >= 5)) {
    let title = "新手攻城局 · 8 回合",
      tutorial =
        '<div class="tutorial-grid"><div><b>1</b><span>点我方兵种<br>青色移动，红色攻击</span></div><div><b>2</b><span>8 回合内主动推进<br>攻破敌方大本营获胜</span></div><div><b>3</b><span>踩技能盒拿牌<br>首个盒子必出「支援」</span></div></div><p>每回合操作限时 <b>30 秒</b>，顶部显示剩余攻城回合。剑士卡位、弓箭手输出、攻城炮拆营、骑兵冲锋。</p>';
    if (opening) {
      title = "开场引导 · 四兵种协同";
      tutorial =
        '<div class="opening-five">' +
        openingUnits
          .map(
            (kind) =>
              "<div>" +
              px(kind + "0") +
              "<b>" +
              units[kind].name +
              "</b><span>" +
              units[kind].role +
              "</span></div>",
          )
          .join("") +
        "</div><p>四个战斗兵种已免费上场。进入战场后，跟随<b>金色光圈与箭头</b>逐步学习；引导全程暂停回合计时，引导中的操作仅作演示；完成或跳过后会恢复默认站位并开始倒计时，也可以随时跳过。</p>";
    }
    if (currentLevel === 5) {
      title = "VI · 双层城门";
      tutorial =
        '<div class="tutorial-grid"><div><b>▥</b><span>先击毁两座城门<br>大本营才会解除保护</span></div><div><b>♜</b><span>城门 5 点耐久<br>用攻城炮快速拆门</span></div><div><b>◆</b><span>击毁小营地<br>奖励「烈焰轰击」</span></div></div><p>小营地是可选目标；击毁大本营即获胜。</p>';
    } else if (currentLevel === 6) {
      title = "VII · 破城锤护送";
      tutorial =
        '<div class="tutorial-grid"><div><b>▰</b><span>选择破城锤<br>每回合推进一格</span></div><div><b>▼</b><span>抵达发光目标<br>立即轰击大本营 4 点</span></div><div><b>⚔</b><span>之后我方回合开始再轰 2 点<br>注意保护破城锤</span></div></div><p>破城锤被毁也不影响常规攻城；击毁大本营即获胜。</p>';
    }
    modal(
      "tutorial",
      "<h2>" +
        title +
        "</h2>" +
        tutorial +
        '<div class="actions">' +
        button("take", opening ? "进入战场引导" : "开始攻城", "primary") +
        "</div>",
      "wide",
    );
  }
}
const cloneGameData = (data) =>
  typeof structuredClone === "function" ? structuredClone(data) : JSON.parse(JSON.stringify(data));
function saveGuideBaseline() {
  guideBaseline = game ? cloneGameData(packGame(game)) : null;
}
function restoreGuideBaseline(keep = false) {
  if (!game || !guideBaseline) return false;
  game = unpackGame(cloneGameData(guideBaseline));
  if (!keep) guideBaseline = null;
  resetSelection();
  motion = null;
  lastTick = performance.now();
  return true;
}
function openingStep() {
  if (!openingGuide || !game) return null;
  const ids = [
    "objective",
    "roles",
    "select",
    "move",
    "attack",
    "terrain",
    "skills",
    "turns",
    "reinforcement",
    "done",
  ];
  const id = ids[openingGuide.step] || "done";
  const ally = (kind) => troops(game, 0).find((unit) => unit.kind === kind);
  const guard = ally("guard");
  const firstTile = (kind) => Array.from({ length: W * H }, (_, p) => p).find((p) => tile(game, p) === kind);
  const river = firstTile("~"),
    mountain = firstTile("^");
  const baseStep = { id, cells: [], target: "", icon: "⚑", title: "", text: "", bottom: false };
  if (id === "objective")
    return {
      ...baseStep,
      icon: "🏰",
      title: "目标：攻破红色大本营",
      text: "8 回合内把红色大本营 8 点耐久打到 0 即可获胜。小营地是可选目标，击毁它还能拿到一张「烈焰轰击」。",
      cells: game.forts[1].cells,
      target: "#rightTeam",
      bottom: true,
    };
  if (id === "roles")
    return {
      ...baseStep,
      icon: "⚔",
      title: "四种兵种，各司其职",
      text: "点击兵种或左侧卡片都能选人：剑士卡位挡路、弓箭手远程输出、攻城炮拆建筑、骑兵冲锋收割。",
      cells: openingUnits.map((kind) => ally(kind)?.p).filter(Number.isInteger),
      target: "#squad",
      roles: true,
    };
  if (id === "select")
    return {
      ...baseStep,
      icon: "👆",
      title: "第一步：选择剑士",
      text: "点击光圈里的蓝色剑士，或点击左侧剑士卡片。",
      cells: guard ? [guard.p] : [],
      target: guard ? `[data-action="unit:${guard.id}"]` : "#squad",
      action: "select",
    };
  if (id === "move") {
    const destination = choices
      .filter((choice) => choice.type === "move" && choice.id === guard?.id)
      .sort(
        (a, b) =>
          Math.abs(a.cost - 3) - Math.abs(b.cost - 3) ||
          distance(a.to, game.forts[1].p) - distance(b.to, game.forts[1].p),
      )[0]?.to;
    return {
      ...baseStep,
      icon: "⬦",
      title: "第二步：移动并确认",
      text: "青色格都能移动，右下角数字是消耗。金框为推荐落点；点格子预览，再点一次或按「确认」，右键可取消。",
      cells: [Number.isInteger(destination) ? destination : guard?.p].filter(Number.isInteger),
      target: ".turnbox",
      action: "move",
    };
  }
  if (id === "attack")
    return {
      ...baseStep,
      icon: "⚔",
      title: "红色攻击，黄色碰撞",
      text: "选中士兵后，红格是普通攻击，不耗移动力，每回合每兵一次；黄格是碰撞：双方各掉 1 点血，并把敌人撞退一格。",
      cells: troops(game, 1).map((unit) => unit.p),
      target: "#command",
      bottom: true,
    };
  if (id === "terrain")
    return {
      ...baseStep,
      icon: "≈",
      title: "看清地形再选路",
      text: "草地每格耗 1 点移动力；河流每格耗 2 点，攻城炮不能过河；山壁挡住道路和直线射击。",
      cells: [river, mountain].filter(Number.isInteger),
      target: ".terrain-guide",
    };
  if (id === "skills")
    return {
      ...baseStep,
      icon: "▣",
      title: "技能盒与支援",
      text: "踩到问号盒：75% 获得一张技能牌，25% 触发陷阱；新盒子每 30 秒刷新。第一个盒子必出「支援」，可以免费部署一名新兵。",
      cells: [...game.chests.keys()],
      target: "#cards",
    };
  if (id === "turns")
    return {
      ...baseStep,
      icon: "⏱",
      title: "移动力、倒计时与回合",
      text: "我方每回合共享 6 点移动力，操作限时 30 秒。顶部是剩余攻城回合；操作完点「提前结束本回合」，双方各行动一次后进入下一回合。",
      target: ".clock,.turnbox,#end",
      bottom: true,
    };
  if (id === "reinforcement")
    return {
      ...baseStep,
      icon: "⚐",
      title: "注意敌方增援",
      text: "第 4 回合会有第一名援军。只要敌方大本营或小营地还有一个没毁，增援就会继续；右上角会预告下一波。",
      cells: game.camps[1].cells,
      target: "#rightTeam",
      bottom: true,
    };
  return {
    ...baseStep,
    icon: "✓",
    title: "引导完成，开始攻城！",
    text: "引导中的移动仅作演示，正式开战时所有士兵会回到默认站位。让剑士挡在前面、攻城炮在后面拆营、骑兵绕后冲锋；忘记规则时随时点右下角图标，现在由你指挥四兵种攻破哨站。",
    final: true,
  };
}
function renderOpeningGuide() {
  document.querySelectorAll(".guide-focus").forEach((node) => node.classList.remove("guide-focus"));
  const el = $("#coach");
  if (!el) return;
  const step = openingStep();
  if (!step || screen !== "battle" || game.ended) {
    el.hidden = true;
    return;
  }
  el.hidden = false;
  el.dataset.step = step.id;
  el.classList.toggle("bottom", step.bottom);
  const roles = step.roles
    ? '<div class="coach-roles">' +
      openingUnits
        .map(
          (kind) =>
            '<span class="coach-role">' +
            px(kind + "0") +
            "<span><b>" +
            units[kind].name +
            "</b><small>" +
            { guard: "卡位肉盾", archer: "远程输出", gun: "拆建筑", rider: "冲锋收割" }[kind] +
            "</small></span></span>",
        )
        .join("") +
      "</div>"
    : "";
  const action = step.action
    ? '<span class="coach-wait">完成操作后<br>自动进入下一步</span>'
    : button("guideNext", step.final ? "开始攻城" : "下一步", "primary");
  el.innerHTML =
    '<div class="coach-progress"><span>开场引导 · 全程暂停计时</span><span>' +
    (openingGuide.step + 1) +
    ' / 10</span></div><div class="coach-main"><div class="coach-symbol">' +
    step.icon +
    '</div><div class="coach-copy"><h3>' +
    step.title +
    "</h3><p>" +
    step.text +
    "</p>" +
    roles +
    '</div><div class="coach-actions">' +
    action +
    '<button class="coach-skip" data-action="guideSkip">跳过引导</button></div></div>';
  if (step.target) document.querySelectorAll(step.target).forEach((node) => node.classList.add("guide-focus"));
}
function openingGuideEvent(type, unit) {
  const step = openingStep();
  if (!step) return;
  if (step.id === "select" && type === "select" && unit?.kind === "guard") openingGuide.step++;
  else if (step.id === "move" && type === "move" && unit?.kind === "guard") openingGuide.step++;
}
function resetSelection() {
  selected = null;
  skill = null;
  choices = [];
  preview = null;
  alternative = null;
  hover = -1;
  if (game) {
    game.supportKind = null;
    game.pendingSupport = null;
  }
}
function cancelAction() {
  if (!humanTurn()) return;
  if (preview) {
    preview = null;
    alternative = null;
  } else resetSelection();
  renderBattle();
}
function humanTurn() {
  const allowed = online.active
    ? online.peer && game.turn === online.seat && !online.pending
    : duel || game.turn === 0;
  return screen === "battle" && !game.ended && !dialog && !waiting && allowed;
}
function pickUnit(id) {
  if (!humanTurn()) return;
  const unit = game.pieces.get(id);
  if (!unit || unit.team !== game.turn || unit.fixed) return;
  resetSelection();
  $("#toast").classList.remove("show");
  selected = id;
  choices = options(game, unit);
  openingGuideEvent("select", unit);
  fx("tap");
  renderBattle();
}
function pickCard(index) {
  if (!humanTurn()) return;
  $("#toast").classList.remove("show");
  const card = game.hands[game.turn][index];
  resetSelection();
  if (card === "support") {
    game.pendingSupport = index;
    modal(
      "support",
      '<h2>选择支援兵种</h2><p>选择一种兵种，再点击己方半场的绿色空格部署</p><div class="support-choices">' +
        playableUnits
          .map(
            (kind) =>
              '<button class="support-choice" data-action="support:' +
              kind +
              '">' +
              px(kind + game.turn) +
              "<b>" +
              units[kind].name +
              "</b>" +
              unitRoleIcon(kind) +
              unitStats(kind) +
              "</button>",
          )
          .join("") +
        '</div><div class="actions">' +
        button("close", "取消") +
        "</div>",
      "wide",
    );
    return;
  }
  const legal = skillOptions(game, index);
  skill = index;
  choices = legal;
  renderBattle();
  if (!legal.length) notify("暂时没有可用目标，换一张牌试试");
}
function pointSelect(p) {
  if (!humanTurn() || !onBoard(p)) return;
  const there = pieceAt(game, p);
  const matches = choices.filter((a) => a.to === p || (there && a.target === there.id));
  if (preview && matches.includes(preview)) {
    perform(preview);
    return;
  }
  if (matches.length) {
    preview = matches[0];
    alternative = matches[1] || null;
    fx("tap");
    renderBattle();
    return;
  }
  if (skill !== null && game.hands[game.turn][skill] === "buff" && there && !units[there.kind].power) {
    notify("强化仅能用于拥有普攻的士兵");
    return;
  }
  if (there?.team === game.turn && !there.fixed) {
    pickUnit(there.id);
    return;
  }
  if (there || selected || skill !== null) {
    const enemy = there?.team === 1 - game.turn;
    const card = skill !== null ? game.hands[game.turn][skill] : null;
    if (card === "defect" && (there?.kind === "boss" || there?.kind === "ram"))
      notify("铁冠统帅、破城锤和建筑免疫「弃暗投明」");
    else if (card === "freeze" && enemy)
      notify(there.fixed ? "建筑免疫「冰冻」" : there.kind === "ram" ? "破城锤免疫「冰冻」" : "该敌兵已被冰冻");
    else notify(enemy ? attackReason(game, game.pieces.get(selected), there) : "请点高亮位置，右键取消");
  }
}
function redraw() {
  if (screen === "battle")
    paintMap($("#board"), game, {
      selected,
      choices,
      preview,
      hover,
      motion,
      guideCells: openingStep()?.cells || [],
    });
}
function bumpStatus(unit) {
  if (unit.frozen) return "<em>❄ 已冻结</em>";
  if (unit.bump) return "<em>已撞</em>";
  if (["gun", "ram"].includes(unit.kind) && unit.moved) return "<em>已移动</em>";
  if (game.mp === 0 && unit.team === game.turn) return "<em>无移动力</em>";
  return unit.kind === "ram" ? "可推进" : "可碰撞";
}
function renderBattle() {
  if (screen !== "battle" || game.ended) return;
  const t = game.turn,
    team = online.active ? online.seat : duel ? t : 0;
  $("#leftTeam").innerHTML = faction(0);
  $("#rightTeam").innerHTML = faction(1);
  $("#turnName").innerHTML =
    '<span class="' +
    (t ? "red" : "blue") +
    '">' +
    (online.active
      ? t === online.seat
        ? "我方"
        : "对方"
      : duel
        ? t
          ? "红方"
          : "蓝方"
        : t
          ? "王国军"
          : "我方") +
    "回合</span>";
  const moveLimit = turnMoveLimit(game);
  $("#moveCount").textContent = game.mp + " / " + moveLimit;
  $("#pips").innerHTML = Array.from(
    { length: moveLimit },
    (_, i) => '<i class="' + (i < game.mp ? "lit" : "") + '"></i>',
  ).join("");
  const squad = troops(game, team);
  $("#squad").classList.toggle("full", squad.length >= 4);
  $("#squad").classList.toggle("tutorial-five", Boolean(openingGuide) || squad.length >= 5);
  $("#squad").innerHTML =
    rule(online.active ? "我的部队" : duel ? (t ? "红方部队" : "蓝方部队") : "我的部队") +
    squad
      .map((u) => {
        const k = units[u.kind];
        return `<button class="unit-card ${u.id === selected ? "active" : ""}" data-action="unit:${u.id}">
      <span class="unit-art">${px(u.kind + u.team)}</span><div class="health">
      <div class="row"><b>${k.name}</b><span class="small">${u.hp}/${u.maxHp}${u.shield ? ` · ◆${u.shield}` : ""}</span></div>
      ${bar(u.hp, u.maxHp, u.team)}<div class="tags">${u.frozen ? "<em>❄ 已冻结 · 无法行动</em>" : (u.kind === "medic" ? (u.lastHealRound === game.round ? "已治疗" : "可治疗") : u.kind === "ram" ? "护送目标" : u.attack ? "<em>已攻</em>" : "可攻击") + "　" + bumpStatus(u)}</div></div></button>`;
      })
      .join("");
  const hand = game.hands[team];
  $("#cards").innerHTML =
    rule("技能牌" + (hand.length > 3 ? " · " + hand.length + " 张 · 滚动查看" : "")) +
    (hand.length
      ? '<div class="skill-row">' +
        hand
          .map(
            (name, i) =>
              '<button class="card ' +
              (i === skill ? "active" : "") +
              '" data-action="card:' +
              i +
              '">' +
              img(skills[name].icon) +
              skills[name].name +
              "</button>",
          )
          .join("") +
        "</div>"
      : '<div class="empty">每 30 秒出现技能盒<br>75% 技能 · 25% 陷阱</div>');
  $("#end").disabled = !humanTurn() || Boolean(openingGuide);
  $("#end").textContent = openingGuide ? "开场引导中 · 暂不计时　›" : "提前结束本回合　›";
  renderCommand();
  updateClock();
  updateHint();
  redraw();
  renderOpeningGuide();
}
function renderCommand() {
  const unit = game.pieces.get(selected);
  const el = $("#command");
  if (online.active && game.turn !== online.seat) {
    el.innerHTML = img("crown", "px big-icon") + "<h3>对方行动中</h3><p>联机棋盘会实时同步</p>";
    return;
  }
  if (!duel && game.turn === 1) {
    el.innerHTML = img("crown", "px big-icon") + "<h3>王国军行动中</h3><p>观察敌军动向</p>";
    return;
  }
  if (preview) {
    const a = preview;
    const titles = { attack: "攻击", bump: "碰撞", move: "移动", skill: skills[a.card]?.name };
    let detail = "";
    if (a.type === "bump") {
      detail = "己方 −" + a.loss + "　敌方 −" + a.damage + "<br>击退至 " + sign(a.dest) + " · 消耗 " + a.cost;
      if (game.chests.has(a.dest)) detail += "<br>75% 技能 · 25% 陷阱";
    }
    if (a.type === "attack")
      detail =
        "伤害 " +
        a.damage +
        "　不耗移动力" +
        (a.charge ? "<br>⚡ 骑兵冲锋 +" + a.charge : "") +
        (a.rage ? "<br>首领狂暴 +1" : "");
    if (a.type === "move")
      detail =
        "移动力 " +
        game.mp +
        " → " +
        (game.mp - a.cost) +
        (a.river ? "　≈ 含河流 2/格" : "") +
        (a.loss ? "　岩浆扣 " + a.loss + " 血" : "") +
        (game.chests.has(a.to) ? "<br>75% 技能 · 25% 陷阱" : "");
    if (a.type === "move" && unit?.kind === "medic" && unit.lastHealRound !== game.round) {
      const patients = healingAt(game, unit, a.to, a.loss);
      const amount = patients.reduce((sum, patient) => sum + patient.amount, 0);
      detail += amount
        ? "<br>治疗 " + patients.length + " 人 · 共 +" + amount + " 生命"
        : "<br>本次移动会消耗治疗机会";
    }
    if (a.type === "skill") detail = skills[a.card].desc;
    const switchAction = alternative
      ? '<button class="switch-action" data-action="swap">⇄　改为' + titles[alternative.type] + "</button>"
      : "";
    el.innerHTML =
      "<h3>" +
      titles[a.type] +
      "　" +
      sign(a.to) +
      "</h3><p>" +
      detail +
      "</p>" +
      switchAction +
      '<div class="flex">' +
      button("cancel", "取消") +
      button("commit", "确认", "primary") +
      "</div>";
  } else if (skill !== null) {
    const card = skills[game.hands[game.turn][skill]];
    const targetHint = choices.length
      ? card === skills.blast
        ? "移动鼠标瞄准 3×3 区域，点击落点预览"
        : "选择高亮目标"
      : "暂无目标 · 点「取消」换一张牌";
    el.innerHTML =
      rule(card.name) +
      "<p>" +
      card.desc +
      "</p><p>" +
      targetHint +
      "</p>" +
      '<div class="flex">' +
      button("cancel", "取消") +
      "</div>";
  } else if (unit) {
    const meta = units[unit.kind];
    const max = meta.max;
    const range = max === 1 ? "1" : meta.min + "–" + max;
    let actionHint = "暂无可用行动";
    if (unit.frozen) actionHint = "❄ 已冻结：无法移动、攻击或碰撞，回合结束解冻";
    else if (choices.length && unit.kind === "medic") {
      const heal = unit.lastHealRound === game.round ? "治疗已用" : "首次移动群疗 +2";
      actionHint = heal + " · " + (unit.bump ? "已碰撞" : "可碰撞");
    } else if (choices.length && unit.kind === "ram") actionHint = "护送至发光破门点 ▼";
    else if (choices.length)
      actionHint =
        '<span class="move">⬦ 移动</span>　<span class="attack">⚔ 攻击</span>　<span class="gold">◆ 碰撞</span>';
    el.innerHTML =
      rule(meta.name + " " + unitRoleIcon(unit.kind) + " · " + sign(unit.p)) +
      unitStats(unit.kind, {
        hp: unit.hp + " / " + unit.maxHp,
        damage: meta.power + unit.boost,
        range,
        building:
          unit.kind === "gun"
            ? meta.siege + unit.boost
            : ["archer", "rider"].includes(unit.kind)
              ? 1 + unit.boost
              : undefined,
      }) +
      "<p>" +
      actionHint +
      '</p><div class="flex">' +
      button("cancel", "取消选择") +
      "</div>";
  } else {
    const desc = duel
      ? "击破敌营或全歼敌军<br>超时按战绩结算"
      : currentLevel === 5
        ? "▥ 先拆两座城门，再攻破大本营"
        : currentLevel === 6
          ? "▰ 护送破城锤到 ▼，或主动破营<br>抵达后自动轰击大本营"
          : chapters[currentLevel].rounds + " 回合内攻破敌方大本营<br>回合耗尽即失败";
    el.innerHTML =
      rule("第 " + game.round + " 轮") +
      "<h3>" +
      chapters[currentLevel].name +
      "</h3><p>" +
      desc +
      '</p><p class="small">★ 击毁敌方小营地可获得「烈焰轰击」</p>';
  }
}
function updateHint() {
  if (screen !== "battle") return;
  const u = pieceAt(game, hover);
  let text = "";
  if (onBoard(hover)) {
    const v = tile(game, hover);
    text = sign(hover) + "　" + terrain[v] + "　";
    if (u)
      text +=
        teamName[u.team] +
        units[u.kind].name +
        " · 生命 " +
        u.hp +
        " / " +
        u.maxHp +
        (u.shield ? " · 护盾 " + u.shield : "");
    else if (v === "C") text += "技能盒 · 75% 获得技能牌（" + Object.keys(skills).length + " 种）· 25% 陷阱";
    else if (v === "^") text += "无法通过 · 阻挡直线射击";
    else if (v === "~") text += "每格耗 2 移动力 · 攻城炮不能进入";
    else
      text +=
        "消耗 " +
        entryCost(game, hover) +
        " 移动力" +
        (hazard(game, hover) ? " · 进入失去 " + hazard(game, hover) + " 点生命" : "");
  } else if (performance.now() < noticeTime) text = lastNotice;
  else if (preview) text = "再点目标格确认，右键取消";
  else if (skill !== null)
    text =
      game.hands[game.turn][skill] === "blast"
        ? "移动鼠标瞄准 3×3 区域 · 点击落点预览 · 右键取消"
        : "点选高亮单位预览技能效果　·　右键取消";
  else if (selected) text = "点选亮格预览路径与伤害　·　右键取消";
  else
    text = stormActive(game)
      ? (currentLevel === 4 ? "❄ 暴雪" : "≋ 风暴") + " · 双方士兵每 30 秒 −1 血 · 营地不受影响"
      : "点士兵或卡片选人 · 青色移动 · 红色攻击 · 黄色碰撞";
  $("#hint").textContent = text;
}
function updateClock() {
  if (screen !== "battle") return;
  const total = chapters[currentLevel].rounds;
  const left = roundsLeft(game);
  const guidePaused = Boolean(openingGuide);
  $("#clock").textContent = pad(left);
  $(".clock").classList.toggle("storm", stormActive(game));
  $("#turnTime").textContent = guidePaused ? "暂停" : String(Math.ceil(game.turnTime)) + "s";
  $("#turnTime").style.color = guidePaused ? "var(--gold)" : game.turnTime <= 5 ? "var(--red)" : "";
  $(".turnbox").classList.toggle("urgent", !guidePaused && game.turnTime <= 5);
  const caption = $("#turnCaption");
  if (caption) caption.textContent = guidePaused ? "开场引导中 · 暂停计时，结束后开始倒计时" : "本回合倒计时 · 归零自动结束";
  const storm = stormRounds(game);
  const roundLabel = "第 " + game.round + " / " + total + " 回合";
  const stormText = !storm
    ? roundLabel + " · 无风暴"
    : stormActive(game)
      ? roundLabel + (currentLevel === 4 ? " · ❄ " : " · ≋ ") + Math.ceil(game.stormClock) + "s"
      : roundLabel + " · 距风暴 " + (left - storm) + " 轮";
  $("#stormTime").textContent = stormText;
  $("#stormTime").title = storm
    ? "天气活跃时，双方所有士兵每 30 秒失去 1 点生命；营地与城门不受影响"
    : "本关没有风暴伤害";
}
function animateAction(a, origin) {
  motion = null;
  if (reduced) return;
  const area = $("#effects");
  const travel = a.type === "move";
  const duration = travel ? Math.min(480, (a.path.length - 1) * 135) : 245;
  const positions = travel ? a.path : [origin ?? a.to, a.to];
  if (travel || a.type === "bump") {
    const routes = new Map();
    if (a.id) routes.set(a.id, positions);
    if (a.type === "bump") routes.set(a.target, [a.to, a.dest]);
    motion = { routes, duration, start: performance.now() };
  }
  const traceNode = document.createElement("i");
  const kind = a.id ? game?.pieces.get(a.id)?.kind || "" : "";
  traceNode.className = travel ? "foot-glow" : "bolt " + kind;
  area.append(traceNode);
  const frames = positions.map((p) => ({ left: cx(p) + "px", top: cy(p) + "px" }));
  traceNode.animate(frames, { duration, easing: "ease-out" }).onfinish = () => traceNode.remove();
  if (!travel) {
    const p = a.dest ?? a.to;
    for (let i = 0; i < 11; i++) {
      const spark = document.createElement("i");
      const angle = (i * 2 * Math.PI) / 11;
      const r = 27 + Math.random() * 33;
      spark.className = "spark " + kind;
      spark.style.left = cx(p) + "px";
      spark.style.top = cy(p) + "px";
      area.append(spark);
      spark.animate(
        [
          { opacity: 1, transform: "translate(0,0)" },
          { opacity: 0, transform: "translate(" + Math.cos(angle) * r + "px," + Math.sin(angle) * r + "px)" },
        ],
        { duration: 340, delay: 100, easing: "ease-out" },
      ).onfinish = () => spark.remove();
    }
  }
}
function feedback(events) {
  for (const e of events) {
    fx(e.sound);
    if (!e.label) continue;
    const node = document.createElement("div");
    node.className = "pop";
    node.textContent = e.label;
    node.style.left = clamp(cx(e.p), 66, 743) + "px";
    node.style.top = Math.max(49, cy(e.p) - 27) + "px";
    $("#effects").append(node);
    setTimeout(() => node.remove(), 1050);
    lastNotice = e.label.startsWith("−") ? sign(e.p) + "　受到 " + e.label.slice(1) + " 点伤害" : e.label;
    noticeTime = performance.now() + 1200;
  }
}
function perform(a) {
  if (online.active && !online.host) {
    if (!online.peer || game.turn !== online.seat || online.pending) return;
    online.pending = true;
    netSend({ type: "action", action: a });
    preview = null;
    alternative = null;
    renderBattle();
    return;
  }
  const id = a.id;
  const origin = game.pieces.get(id)?.p;
  const events = commit(game, a);
  if (events.length && a.type === "move") openingGuideEvent("move", game.pieces.get(a.id));
  if (!events.length) {
    syncOnline();
    return;
  }
  if (!duel && game.turn === 1 && a.id) game.aiStages.set(a.id, (game.aiStages.get(a.id) || 0) + 1);
  syncOnline(a, events, origin);
  animateAction(a, origin);
  feedback(events);
  if (["bump", "attack"].includes(a.type)) {
    const canvas = $("#board");
    canvas.classList.remove("shake");
    void canvas.offsetWidth;
    canvas.classList.add("shake");
  }
  resetSelection();
  if (game.ended) {
    redraw();
    view.inert = true;
    visualTimer = setTimeout(finish, reduced ? 0 : 480);
    return;
  }
  if (humanTurn() && game.pieces.has(id)) {
    selected = id;
    choices = options(game, game.pieces.get(id));
  }
  renderBattle();
}
function passScreen() {
  waiting = true;
  modal(
    "pass",
    logo() +
      "<h2>请交给" +
      (game.turn ? "红方" : "蓝方") +
      "玩家</h2><p>第 " +
      game.round +
      " / " +
      chapters[currentLevel].rounds +
      " 回合　·　剩余 " +
      roundsLeft(game) +
      ' 回合</p><div class="actions">' +
      button("take", "开始回合", "primary") +
      "</div>",
  );
}
function endTurn(commander = online.active ? online.seat : game.turn) {
  if (game.ended) return;
  if (online.active && !online.host) {
    if (!online.peer || game.turn !== online.seat || online.pending) return;
    online.pending = true;
    netSend({ type: "end" });
    renderBattle();
    return;
  }
  motion = null;
  const turnEvents = flip(game) || [];
  resetSelection();
  if (turnEvents.length) feedback(turnEvents);
  syncOnline(null, turnEvents);
  if (game.ended) {
    finish();
    return;
  }
  if (duel && !online.active) passScreen();
  aiDelay = 0.45;
  lastTick = performance.now();
  renderBattle();
}
function battleScore(s, t) {
  const won = s.ended?.winner === t;
  const totalRounds = chapters[s.level].rounds;
  const remainingHealth = troops(s, t).reduce((sum, unit) => sum + unit.hp, 0);
  const maximumHealth = s.maxHealth[t];
  const roundsUsed = won ? Math.min(s.round, totalRounds) : totalRounds;
  const completion = [
    won ? 1 : 0,
    won ? roundsLeft(s) / totalRounds : 0,
    s.forts[t].hp / s.forts[t].maxHp,
    s.camps[t].hp / s.camps[t].maxHp,
    maximumHealth ? remainingHealth / maximumHealth : 0,
  ];
  const values = [
    won ? "已通关" : "未通关",
    won ? `用时 ${roundsUsed} / ${totalRounds} 回合` : `未通关 · ${totalRounds} 回合`,
    `${s.forts[t].hp} / ${s.forts[t].maxHp} 耐久`,
    `${s.camps[t].hp} / ${s.camps[t].maxHp} 耐久`,
    `${remainingHealth} / ${maximumHealth} 生命`,
  ];
  const names = ["通关", "速度", "大本营", "小营地", "兵力"];
  const items = names.map((name, index) => {
    const ratio = clamp(completion[index], 0, 1);
    const percent = Math.round(ratio * 100);
    const points = Math.round(ratio * 200) / 10;
    const missing = fmtScore(Math.round((20 - points) * 10) / 10);
    let hint = "已满";
    if (points < 20) {
      if (index === 0) hint = `还差 ${missing} 分 · 击毁敌方大本营即可达成`;
      if (index === 1)
        hint = won
          ? `还差 ${missing} 分 · 再提前 1 回合通关，约 +${Math.round(100 / totalRounds)}%`
          : `还差 ${missing} 分 · 通关后按剩余回合折算`;
      if (index === 2) hint = `还差 ${missing} 分 · 大本营少受 1 点伤害，约 +13%`;
      if (index === 3) hint = `还差 ${missing} 分 · 小营地少受 1 点伤害，约 +20%`;
      if (index === 4) hint = `还差 ${missing} 分 · 用治疗与护盾保存士兵生命`;
    }
    return { name, value: values[index], percent, points, hint };
  });
  const total = Math.round(items.reduce((sum, item) => sum + item.points, 0) * 10) / 10;
  return { total, rank: scoreGrade(total), items };
}
function finish() {
  const ratings = [battleScore(game, 0), battleScore(game, 1)];
  const won = game.ended.winner === 0;
  const record = records[currentLevel];
  const previousScore = record?.score || 0;
  const previousMachineBest = localLevelBest(currentLevel);
  const fresh = !duel && !online.active && (!record || ratings[0].total > previousScore);
  if (!duel && !online.active) {
    let changed = false;
    if (fresh) {
      records[currentLevel] = {
        score: ratings[0].total,
        rank: ratings[0].rank,
        items: ratings[0].items,
        cleared: won,
      };
      changed = true;
    } else if (won && record && !isClearedRecord(record)) {
      record.cleared = true;
      changed = true;
    }
    if (!isLocalAccount()) unlocked = playerUnlocked(records);
    if (changed) persistRecords();
  }
  const machineBest = chapters[currentLevel] ? localLevelBest(currentLevel) : null;
  const newMachineBest =
    !duel &&
    !online.active &&
    !!machineBest &&
    machineBest.score === ratings[0].total &&
    ratings[0].total > (previousMachineBest?.score ?? -1);
  const bestLabel = chapters[currentLevel]
    ? roman[currentLevel] + " " + chapters[currentLevel].name
    : "";
  const machineBestHtml = machineBest
    ? `<div class="machine-best${newMachineBest ? " is-new" : ""}"><div class="machine-best-main"><span>本机最高纪录 · 上榜玩家</span><strong>${fmtScore(machineBest.score)}<small> / 100</small></strong></div><div class="machine-best-holder"><span>${escapeText(bestLabel)} · 保持者</span><b>${escapeText(machineBest.name)}</b><span class="rank rank-${machineBest.rank}">${machineBest.rank}</span>${newMachineBest ? "<em>新纪录</em>" : ""}</div></div>`
    : `<div class="machine-best empty"><div class="machine-best-main"><span>本机最高纪录 · 上榜玩家</span><strong>—</strong></div><div class="machine-best-holder"><span>${escapeText(bestLabel)} · 尚无玩家留下成绩</span></div></div>`;
  const name = online.active
    ? game.ended.winner === online.seat
      ? "你赢得了对局"
      : game.ended.winner === -1
        ? "平局"
        : "对手获胜"
    : duel
      ? ["蓝方胜利", "红方胜利"][game.ended.winner] || "平局"
      : won
        ? currentLevel === 4
          ? "王冠陨落"
          : "破营胜利"
        : "失守";
  const summary =
    won && !duel ? chapters[currentLevel].victory + "<br><b>" + game.ended.reason + "</b>" : game.ended.reason;
  const scoreHero = duel
    ? '<div class="duel-score"><span>蓝方 <b>' +
      fmtScore(ratings[0].total) +
      "</b> · " +
      ratings[0].rank +
      "</span><span>红方 <b>" +
      fmtScore(ratings[1].total) +
      "</b> · " +
      ratings[1].rank +
      "</span></div>"
    : '<div class="score-hero"><div><span>本次得分</span><strong>' +
      fmtScore(ratings[0].total) +
      '<small> / 100</small></strong></div><div class="rank rank-' +
      ratings[0].rank +
      '">' +
      ratings[0].rank +
      "</div><div><span>历史最高</span><strong>" +
      fmtScore(Math.max(previousScore, ratings[0].total)) +
      "<small> / 100</small></strong></div></div>";
  const focus = online.active ? online.seat : 0;
  const latestFeedback = game.feedbackLog?.at(-1);
  const resultFeedback = latestFeedback
    ? `<p class="result-feedback">战场反馈 · ${escapeText(latestFeedback)}</p>`
    : "";
  const rows = ratings[focus].items
    .map(
      (item) =>
        `<div class="score-row"><div class="score-line"><b>${item.name}</b><span>${item.value}</span><strong>${item.percent}% · ${fmtScore(item.points)} / 20</strong></div><div class="score-track" aria-label="${item.name}完成度 ${item.percent}%"><i style="width:${item.percent}%"></i></div><div class="score-tip">${item.hint}</div></div>`,
    )
    .join("");
  const next =
    !duel && !online.active && won && currentLevel < chapters.length - 1
      ? button("next", "下一关", "primary")
      : "";
  showScreen("result", "");
  modal(
    "finish",
    logo() +
      "<h2>" +
      name +
      "</h2><p>" +
      summary +
      "</p>" +
      resultFeedback +
      scoreHero +
      machineBestHtml +
      '<div class="score-breakdown">' +
      rows +
      '</div><div class="score-note">五项各 20 分，合计 100 分 · S≥90 / A≥80 / B≥70 / C&lt;70</div>' +
      '<div class="actions">' +
      button("home", "主菜单") +
      (online.active
        ? button(
            "again",
            online.host ? "再战 · 重新抛硬币" : "等待房主再战",
            "primary",
            !online.host || !online.peer,
          )
        : button("again", "再战", next ? "" : "primary")) +
      next +
      "</div>",
    "outcome",
  );
  fx(won || duel ? "win" : "fail");
}

function dispatch(id) {
  const [action, arg] = id.split(":");
  const roster = rosters[editing];
  switch (action) {
    case "home":
      showHome();
      break;
    case "online":
      disconnectOnline();
      duel = true;
      online.mode = "duel";
      online.error = "";
      showOnline();
      break;
    case "leaderboard":
      showLeaderboard();
      break;
    case "rankTab":
      leaderboardTab = arg === "single" ? "single" : "total";
      showLeaderboard();
      break;
    case "rankLevel":
      leaderboardLevel = clamp(+arg, 0, chapters.length - 1);
      leaderboardTab = "single";
      showLeaderboard();
      break;
    case "switchPlayer":
      if (switchPlayer($("#playerName")?.value)) {
        notify("已切换到玩家「" + playerData.active + "」");
        showLeaderboard();
      } else notify("请输入玩家名字");
      break;
    case "players":
      if (screen !== "battle") showPlayerDialog();
      break;
    case "pickPlayer": {
      let name = arg || "";
      try {
        name = decodeURIComponent(name);
      } catch {}
      if (Object.prototype.hasOwnProperty.call(playerData.players, name) && switchPlayer(name)) {
        notify("已切换到玩家「" + name + "」");
        if (screen === "home") showHome(false);
        else if (screen === "leaderboard") showLeaderboard();
        else closeModal();
      }
      break;
    }
    case "createPlayer": {
      const raw = ($("#newPlayerName")?.value || "").trim();
      if (!raw) {
        notify("请输入玩家 ID");
        break;
      }
      const clean = raw.slice(0, 12);
      const existed = Object.prototype.hasOwnProperty.call(playerData.players, clean);
      if (!switchPlayer(clean)) {
        notify("请输入玩家 ID");
        break;
      }
      notify(existed ? "已切换到玩家「" + clean + "」" : "已创建玩家 ID「" + clean + "」");
      if (screen === "home") showHome(false);
      else if (screen === "leaderboard") showLeaderboard();
      else closeModal();
      break;
    }
    case "askDeletePlayer": {
      let name = arg || "";
      try {
        name = decodeURIComponent(name);
      } catch {}
      deleteReturn = screen === "leaderboard" ? "leaderboard" : "players";
      showDeleteDialog(name);
      break;
    }
    case "cancelDeletePlayer":
      if (deleteReturn === "leaderboard") showLeaderboard();
      else showPlayerDialog();
      break;
    case "confirmDeletePlayer": {
      let name = arg || "";
      try {
        name = decodeURIComponent(name);
      } catch {}
      if (deletePlayer(name)) {
        notify("已删除玩家「" + name + "」");
        if (deleteReturn === "leaderboard") showLeaderboard();
        else showPlayerDialog();
      } else {
        notify("无法删除该玩家");
        if (deleteReturn === "leaderboard") showLeaderboard();
        else showPlayerDialog();
      }
      break;
    }
    case "onlineLobby":
      showOnline();
      break;
    case "onlineFormation":
      if (online.active && !online.started) {
        if (online.ready[online.seat]) netSend({ type: "ready" });
        else {
          editing = online.seat;
          currentLevel = online.level;
          showFormation();
        }
      }
      break;
    case "createRoom":
      connectOnline({ type: "create", mode: "duel" });
      break;
    case "joinRoom": {
      const code = ($("#roomCode")?.value || "").trim().toUpperCase();
      if (!/^[A-Z2-9]{4}$/.test(code)) {
        online.error = "请输入四位房间码";
        showOnline();
        break;
      }
      connectOnline({ type: "join", room: code });
      break;
    }
    case "netlevel":
      if (online.active && online.host && !online.started) {
        netSend({ type: "level", level: clamp(+arg, 0, 4) });
      }
      break;
    case "flip":
      if (online.active && online.host && online.peer && online.ready.every(Boolean)) netSend({ type: "flip" });
      break;
    case "campaign":
    case "versus":
      duel = action === "versus";
      editing = 0;
      currentLevel = duel ? 0 : isLocalAccount() ? 0 : Math.min(chapters.length - 1, unlocked);
      rosters = [defaultRoster(), defaultRoster()];
      deploymentPositions = [null, null];
      showChapters();
      break;
    case "chapters":
      showChapters();
      break;
    case "help":
      help();
      break;
    case "sound":
      soundDialog();
      break;
    case "credits":
      returnDialog = "";
      credits();
      break;
    case "close":
      if (returnDialog === "pause") pause();
      else {
        const fromDialog = dialog;
        closeModal();
        if (fromDialog === "players" && screen === "home") showHome(false);
      }
      break;
    case "full":
      if (document.fullscreenElement) document.exitFullscreen();
      else if (document.documentElement.requestFullscreen)
        document.documentElement.requestFullscreen().catch(() => notify("请使用浏览器的全屏功能"));
      else notify("请使用浏览器的全屏功能");
      break;
    case "select":
      if (duel || isLocalAccount() || +arg <= unlocked) {
        currentLevel = +arg;
        showChapters();
      }
      break;
    case "formation":
    case "blueEdit":
      editing = 0;
      showFormation();
      break;
    case "reset":
      rosters[editing] = defaultRoster();
      deploymentPositions[editing] = null;
      showFormation();
      break;
    case "resetDeployment":
      deploymentPositions[editing] = null;
      showFormation();
      break;
    case "minus":
      if (roster.includes(arg)) roster.splice(roster.lastIndexOf(arg), 1);
      deploymentPositions[editing] = null;
      showFormation();
      break;
    case "plus":
      if (roster.length < 4 && rosterCost(roster) + units[arg].cost <= BUDGET) roster.push(arg);
      deploymentPositions[editing] = null;
      showFormation();
      break;
    case "deploy":
      if (!roster.length || (rosterCost(roster) > BUDGET && (duel || currentLevel !== 0))) break;
      if (online.active) {
        netSend({
          type: "formation",
          level: currentLevel,
          roster: [...roster],
          placement: deploymentPositions[editing] ? [...deploymentPositions[editing]] : null,
        });
        break;
      }
      if (duel && !editing) {
        editing = 1;
        showFormation();
        break;
      }
      nextFirst = duel ? Math.floor(Math.random() * 2) : 0;
      begin();
      break;
    case "take":
      waiting = false;
      closeModal();
      renderBattle();
      break;
    case "guideNext":
      if (openingGuide && !openingStep()?.action) {
        if (openingStep()?.final) {
          openingGuide = null;
          restoreGuideBaseline();
          notify("开场引导完成 · 已恢复默认站位，回合计时开始");
        } else openingGuide.step++;
        lastTick = performance.now();
        renderBattle();
      }
      break;
    case "guideSkip":
      if (openingGuide) {
        openingGuide = null;
        restoreGuideBaseline();
        notify("已跳过引导 · 已恢复默认站位，回合计时开始");
      }
      lastTick = performance.now();
      renderBattle();
      break;
    case "guideRestart":
      if (!duel && !online.active && currentLevel === 0 && screen === "battle" && game && !game.ended && game.turn === 0) {
        closeModal();
        if (openingGuide && guideBaseline) restoreGuideBaseline(true);
        else saveGuideBaseline();
        openingGuide = { step: 0 };
        resetSelection();
        lastTick = performance.now();
        renderBattle();
      }
      break;
    case "support": {
      if (dialog !== "support" || !units[arg] || game.pendingSupport === null) break;
      const index = game.pendingSupport;
      game.supportKind = arg;
      closeModal();
      skill = index;
      choices = skillOptions(game, index);
      renderBattle();
      notify("已选择" + units[arg].name + " · 点绿色空格部署");
      break;
    }
    case "pause":
      pause();
      break;
    case "continue":
      closeModal();
      break;
    case "unit":
      pickUnit(+arg);
      break;
    case "card":
      pickCard(+arg);
      break;
    case "commit":
      if (humanTurn() && preview) perform(preview);
      break;
    case "swap":
      [preview, alternative] = [alternative, preview];
      renderBattle();
      break;
    case "cancel":
      cancelAction();
      break;
    case "end":
      if (openingGuide) {
        notify("开场引导中不计时，请先完成或跳过引导");
        break;
      }
      if (humanTurn()) endTurn();
      break;
    case "again":
      if (online.active) {
        if (online.host && online.peer) netSend({ type: "flip" });
        break;
      }
      if (duel) nextFirst = 1 - nextFirst;
      begin();
      break;
    case "next":
      currentLevel++;
      editing = 0;
      showChapters();
      break;
  }
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("button[data-action]");
  if (!button || button.disabled) return;
  interacted = true;
  const action = button.dataset.action;
  fx(["deploy", "formation", "campaign", "versus", "next"].includes(action) ? "choose" : "tap");
  dispatch(action);
  setTrack(screen === "battle" ? "march" : "bard");
});
document.addEventListener("keydown", (e) => {
  if (e.repeat) return;
  if (e.key === "Escape") {
    if (["help", "sound", "credits", "players"].includes(dialog)) dispatch("close");
    else if (dialog === "deletePlayer") dispatch("cancelDeletePlayer");
    else if (dialog === "pause") closeModal();
    else if (!dialog && screen === "battle") {
      if (selected || skill !== null) cancelAction();
      else pause();
    } else if (!dialog && screen !== "result") showHome();
  }
  if (e.key === "Enter" && preview && humanTurn() && e.target === document.body) perform(preview);
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (!dialog && screen === "battle") pause();
    soundtrack?.pause();
  } else setTrack(screen === "battle" ? "march" : "bard");
});

const sky = $("#sky").getContext("2d");
const particles = Array.from({ length: 280 }, () => [Math.random() * 1440, Math.random() * 810, Math.random()]);
function atmosphere(t) {
  sky.clearRect(0, 0, 1440, 810);
  if (screen === "home") {
    for (const [x, y, k] of particles) {
      const u = (x + Math.sin(t * 0.0006 + k * 6) * 18) % 1440;
      const v = 820 - ((y + t * (0.012 + k * 0.018)) % 490);
      const alpha = (0.6 + 0.4 * Math.cos(k * 33 + t * 0.003)) * Math.min(1, (v - 330) / 160);
      rect(sky, u, v, k > 0.7 ? 4 : 2, 3, "rgba(255,192,92," + alpha + ")");
    }
    for (let i = 0; i < 7; i++) {
      const x = ((100 + t * 0.014 + i * 44) % 1480) - 50,
        y = 185 + 24 * Math.sin(i * 13) + 9 * Math.sin(t * 0.001 + i);
      const a = 6 * Math.sin(t * 0.005 + i);
      pathLine(
        sky,
        [
          [x - 9, y - a],
          [x, y + 3],
          [x + 9, y - a],
        ],
        "#26304c",
        3,
      );
    }
  }
  if (screen === "battle" && stormActive(game)) {
    const ctx = $("#weather").getContext("2d");
    ctx.clearRect(0, 0, 1440, 810);
    const snow = currentLevel === 4;
    for (const [x, y, k] of particles) {
      const px = ((x + t * (snow ? 0.24 + k * 0.2 : 0.09)) % 1540) - 50;
      const py = ((y + t * (snow ? 0.17 + 0.24 * k : 0.08 + 0.12 * k)) % 850) - 20;
      if (snow) {
        pathLine(
          ctx,
          [
            [px, py],
            [px - 12 - k * 18, py - 5 - k * 8],
          ],
          k > 0.6 ? "#ffffffe0" : "#d9f4ffb5",
          k > 0.72 ? 4 : 2,
        );
      } else rect(ctx, px, py, k > 0.6 ? 4 : 2, 8, "#edc78e99");
    }
    if (snow) {
      const gust = 0.045 + (Math.sin(t * 0.004) + 1) * 0.035;
      rect(ctx, 0, 0, 1440, 810, "rgba(215,239,255," + gust + ")");
      for (let i = 0; i < 12; i++) {
        const y = ((i * 79 + t * 0.11) % 850) - 20;
        const x = ((i * 163 + t * 0.38) % 1700) - 180;
        pathLine(
          ctx,
          [
            [x, y],
            [x + 135, y + 34],
            [x + 240, y + 26],
          ],
          "#e9f8ff42",
          3,
        );
      }
    }
  }
}
let drawTime = 0;
function frameTick(now) {
  const dt = Math.max(0, (now - lastTick) / 1000);
  lastTick = now;
  if (!reduced && now - drawTime > 50) {
    atmosphere(now);
    drawTime = now;
  }
  if (motion) {
    if (now - motion.start >= motion.duration) motion = null;
    redraw();
  }
  const onlineGuest = online.active && !online.host;
  const onlineSuspended = online.active && !online.peer;
  const hostMenuTick = online.active && online.host && dialog !== "coin";
  // 开场引导期间全程冻结回合计时（含“选择/移动”操作步骤），引导完成或跳过后才开始倒计时
  const openingPaused = Boolean(openingGuide);
  if (
    screen === "battle" &&
    !game.ended &&
    !onlineGuest &&
    !onlineSuspended &&
    !openingPaused &&
    (!dialog || hostMenuTick)
  ) {
    const beforeStorm = stormActive(game);
    const beforeTurn = game.turnTime;
    const events = tick(game, dt);
    if (game.ended) {
      syncOnline(null, events);
      finish();
    } else {
      if (events.length) {
        feedback(events);
        resetSelection();
        renderBattle();
        syncOnline(null, events);
        if (events.some((e) => e.label.startsWith("敌军支援")))
          notify("援军抵达 · 大本营或小营地未全毁时增援继续");
        else if (events.some((e) => e.label === "技能盒出现")) notify("新的技能盒已出现在随机空格");
      }
      if (!beforeStorm && stormActive(game)) {
        notify((currentLevel === 4 ? "❄ 暴雪" : "≋ 风暴") + " · 全军每 30 秒 −1 · 营地免疫");
        fx("warn");
      }
      if (beforeTurn > 5 && game.turnTime <= 5 && humanTurn()) {
        notify("本回合还剩 5 秒 · 归零将自动结束");
        fx("warn");
      }
      if (game.turnTime === 0) endTurn();
      else if (!duel && game.turn === 1) {
        aiDelay -= dt;
        if (aiDelay <= 0) {
          const action = decide(game);
          if (!action) endTurn();
          else {
            perform(action);
            aiDelay = 0.38;
          }
        }
      }
      if (screen === "battle") {
        updateClock();
        updateHint();
      }
      if (online.active && online.host) {
        online.syncClock -= dt;
        if (online.syncClock <= 0) {
          syncOnline();
          online.syncClock = 0.5;
        }
      }
    }
  }
  requestAnimationFrame(frameTick);
}
const restoredOnlineSession = readOnlineSession();
showHome(false);
if (restoredOnlineSession) {
  online.active = true;
  online.host = restoredOnlineSession.seat === 0;
  online.seat = restoredOnlineSession.seat;
  online.mode = "duel";
  online.room = restoredOnlineSession.room;
  online.token = restoredOnlineSession.token;
  online.error = "正在恢复房间与当前战局…";
  showOnline();
  connectOnline({ type: "reconnect", room: online.room, token: online.token }, true);
}
loadArt().then(() => {
  if (screen === "formation") showFormation();
  if (screen === "battle") redraw();
});
requestAnimationFrame(frameTick);
