#!/usr/bin/env node
/**
 * 《锈铁王冠》联机服务器（零第三方依赖）
 *
 * 职责：
 *   1. 托管 game/ 中拆分后的静态游戏文件（index.html / css / js / assets）
 *   2. 提供 WebSocket 房间服务：房间码、编队校验、服务器抛硬币、
 *      房主状态同步、掉线 120 秒重连
 *
 * 启动： node server.js            （默认 8080）
 *       PORT=9000 node server.js   （自定义端口）
 * 客户端通过 http://<本机或局域网IP>:8080 打开，不要直接双击 file:// 进入联机。
 */
"use strict";

const http = require("http");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const os = require("os");

const ROOT = path.join(__dirname, "game");
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || "0.0.0.0";
const RECONNECT_MS = 120000;
const CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const UNIT_COST = { guard: 20, archer: 30, gun: 40, rider: 40, medic: 30 };
const DEFAULT_ROSTER = ["guard", "archer", "gun"];
const GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".pdf": "application/pdf",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};

/** @type {Map<string, Room>} */
const rooms = new Map();

function lanAddresses() {
  const list = [`http://127.0.0.1:${PORT}`];
  const nets = os.networkInterfaces();
  for (const entries of Object.values(nets)) {
    for (const net of entries || []) {
      if (net.family === "IPv4" && !net.internal) list.push(`http://${net.address}:${PORT}`);
    }
  }
  return list;
}

function randomCode() {
  for (let i = 0; i < 500; i++) {
    const code = Array.from({ length: 4 }, () => CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)]).join("");
    if (!rooms.has(code)) return code;
  }
  throw new Error("无法生成空闲房间码");
}

function randomToken() {
  return crypto.randomBytes(16).toString("hex");
}

/** 编码服务器帧（不掩码；大包支持 16/64 位长度） */
function encodeFrame(text) {
  const payload = Buffer.from(String(text), "utf8");
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[0] = 0x81;
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x81;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payload]);
}

function encodeControl(opcode, payload = Buffer.alloc(0)) {
  const header = Buffer.alloc(2);
  header[0] = 0x80 | opcode;
  header[1] = payload.length;
  return Buffer.concat([header, payload]);
}

function send(ws, obj) {
  if (!ws || ws.closed || ws.socket.destroyed) return;
  try {
    ws.socket.write(encodeFrame(JSON.stringify(obj)));
  } catch {
    dropConnection(ws);
  }
}

function sendTo(room, seat, obj) {
  if (!room) return;
  const player = room.players[seat];
  if (player && player.connected) send(player.ws, obj);
}

function broadcast(room, obj, exceptSeat = -1) {
  if (!room) return;
  for (let seat = 0; seat < 2; seat++) {
    if (seat !== exceptSeat) sendTo(room, seat, obj);
  }
}

function roomSnapshot(room) {
  return {
    ready: room.players.map((p) => p.ready),
    formations: room.players.map((p) => [...p.roster]),
    placements: room.players.map((p) => (p.placement ? [...p.placement] : null)),
  };
}

function validateRoster(roster) {
  if (!Array.isArray(roster) || roster.length < 1 || roster.length > 4) return "编队必须包含 1–4 名士兵";
  let total = 0;
  for (const kind of roster) {
    if (!Object.prototype.hasOwnProperty.call(UNIT_COST, kind)) return "编队包含未知兵种";
    total += UNIT_COST[kind];
  }
  if (total > 100) return "编队总费用不能超过 100 金";
  return null;
}

function validatePlacement(placement, roster) {
  if (placement === null || placement === undefined) return null;
  if (!Array.isArray(placement) || placement.length !== roster.length) return "站位数量与编队不一致";
  const seen = new Set();
  for (const p of placement) {
    if (!Number.isInteger(p) || p < 0 || p >= 80) return "站位超出棋盘范围";
    if (seen.has(p)) return "站位不可重叠";
    seen.add(p);
  }
  return null;
}

function destroyRoom(room) {
  if (room.disconnectTimer) clearTimeout(room.disconnectTimer);
  rooms.delete(room.code);
  for (const player of room.players) {
    if (player.ws) {
      player.ws.room = null;
      player.ws.seat = null;
      if (!player.ws.closed) {
        try {
          player.ws.socket.end();
        } catch {
          /* ignore */
        }
      }
    }
  }
}

function onPlayerDisconnect(ws) {
  const room = ws.room;
  const seat = ws.seat;
  if (!room || seat === null) return;
  const player = room.players[seat];
  player.connected = false;
  player.ws = null;
  const other = 1 - seat;

  if (room.disconnectTimer) {
    clearTimeout(room.disconnectTimer);
    room.disconnectTimer = null;
  }

  if (!room.started) {
    // 大厅阶段断线：房间不再保留，通知对端
    broadcast(room, { type: "peerLeft", intentional: true }, seat);
    destroyRoom(room);
    return;
  }

  // 战局中：保留 120 秒等待重连
  sendTo(room, other, { type: "peerLeft", reconnectable: true });
  room.disconnectTimer = setTimeout(() => {
    room.disconnectTimer = null;
    if (rooms.get(room.code) !== room) return;
    if (!room.players[seat].connected) {
      sendTo(room, other, { type: "peerTimeout" });
      destroyRoom(room);
    }
  }, RECONNECT_MS);
}

function dropConnection(ws) {
  if (ws.closed) return;
  ws.closed = true;
  onPlayerDisconnect(ws);
  try {
    ws.socket.destroy();
  } catch {
    /* ignore */
  }
}

function handleMessage(ws, msg) {
  if (!msg || typeof msg !== "object" || typeof msg.type !== "string") return;
  const room = ws.room;
  const seat = ws.seat;

  // 房间外命令
  if (!room) {
    if (msg.type === "create") {
      const code = randomCode();
      const token = randomToken();
      const fresh = {
        code,
        level: 0,
        started: false,
        first: 0,
        state: null,
        disconnectTimer: null,
        players: [
          { ws, token, connected: true, roster: [...DEFAULT_ROSTER], placement: null, ready: false },
          { ws: null, token: null, connected: false, roster: [...DEFAULT_ROSTER], placement: null, ready: false },
        ],
      };
      rooms.set(code, fresh);
      ws.room = fresh;
      ws.seat = 0;
      send(ws, {
        type: "created",
        seat: 0,
        room: code,
        token,
        level: fresh.level,
        addresses: lanAddresses(),
        ...roomSnapshot(fresh),
      });
      return;
    }
    if (msg.type === "join") {
      const code = String(msg.room || "").trim().toUpperCase();
      const target = rooms.get(code);
      if (!target || target.started || target.players[1].connected || target.players[1].token) {
        send(ws, { type: "error", message: "房间不存在、已开局或人数已满" });
        return;
      }
      const token = randomToken();
      const player = target.players[1];
      player.ws = ws;
      player.token = token;
      player.connected = true;
      ws.room = target;
      ws.seat = 1;
      send(ws, {
        type: "joined",
        seat: 1,
        room: code,
        token,
        level: target.level,
        addresses: lanAddresses(),
        ...roomSnapshot(target),
      });
      sendTo(target, 0, { type: "peerReconnected" });
      return;
    }
    if (msg.type === "reconnect") {
      const code = String(msg.room || "").trim().toUpperCase();
      const target = rooms.get(code);
      const foundSeat = target ? target.players.findIndex((p) => p.token && p.token === msg.token) : -1;
      if (foundSeat < 0) {
        send(ws, { type: "reconnectFailed", message: "房间已过期或会话无效，请重新创建或加入" });
        return;
      }
      const player = target.players[foundSeat];
      if (player.connected && player.ws && !player.ws.closed) {
        // 旧连接仍活跃，静默替换，不触发掉线广播
        const old = player.ws;
        old.closed = true;
        old.room = null;
        old.seat = null;
        try {
          old.socket.destroy();
        } catch {
          /* ignore */
        }
      }
      if (target.disconnectTimer) {
        clearTimeout(target.disconnectTimer);
        target.disconnectTimer = null;
      }
      player.ws = ws;
      player.connected = true;
      ws.room = target;
      ws.seat = foundSeat;
      send(ws, {
        type: "reconnected",
        seat: foundSeat,
        room: code,
        token: player.token,
        level: target.level,
        addresses: lanAddresses(),
        peerConnected: target.players[1 - foundSeat].connected,
        started: target.started,
        first: target.first,
        state: target.started ? target.state : null,
        ...roomSnapshot(target),
      });
      sendTo(target, 1 - foundSeat, { type: "peerReconnected" });
      return;
    }
    return;
  }

  // 房间内命令
  switch (msg.type) {
    case "formation": {
      const error = validateRoster(msg.roster) || validatePlacement(msg.placement, msg.roster);
      if (error) {
        send(ws, { type: "error", message: error });
        return;
      }
      const player = room.players[seat];
      player.roster = [...msg.roster];
      player.placement = msg.placement ? [...msg.placement] : null;
      player.ready = true;
      broadcast(room, { type: "formation", seat, roster: [...player.roster], placement: player.placement, ready: room.players.map((p) => p.ready) });
      return;
    }
    case "ready": {
      room.players[seat].ready = false;
      broadcast(room, { type: "ready", seat, ready: room.players.map((p) => p.ready) });
      return;
    }
    case "level": {
      if (seat !== 0 || room.started) return;
      const level = Number(msg.level);
      if (!Number.isInteger(level) || level < 0 || level > 4) return;
      room.level = level;
      broadcast(room, { type: "level", level });
      return;
    }
    case "flip": {
      if (seat !== 0 || !room.players[0].connected || !room.players[1].connected) return;
      if (!room.players.every((p) => p.ready)) return;
      room.first = crypto.randomInt(2);
      room.started = true;
      room.state = null;
      broadcast(room, { type: "flip", level: room.level, first: room.first, ...roomSnapshot(room) });
      return;
    }
    case "action":
    case "end": {
      if (seat === 0 || !room.started || !room.players[0].connected || !room.players[1].connected) return;
      // 所有玩家动作由房主客户端执行并广播权威 state
      sendTo(room, 0, { type: msg.type, from: seat, ...(msg.action ? { action: msg.action } : {}) });
      return;
    }
    case "state": {
      if (seat !== 0 || !room.started) return;
      room.state = msg.state;
      sendTo(room, 1, { type: "state", state: msg.state, action: msg.action, events: msg.events, origin: msg.origin });
      return;
    }
    case "leave": {
      const other = 1 - seat;
      sendTo(room, other, { type: "peerLeft", intentional: true });
      destroyRoom(room);
      return;
    }
    default:
      break;
  }
}

function attachSocket(socket) {
  const ws = { socket, room: null, seat: null, closed: false, buffer: Buffer.alloc(0), fragments: [], lastSeen: Date.now() };
  socket.on("data", (chunk) => {
    ws.lastSeen = Date.now();
    ws.buffer = Buffer.concat([ws.buffer, chunk]);
    while (!ws.closed && ws.buffer.length >= 2) {
      const b0 = ws.buffer[0];
      const b1 = ws.buffer[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f;
      let offset = 2;
      if (len === 126) {
        if (ws.buffer.length < offset + 2) return;
        len = ws.buffer.readUInt16BE(offset);
        offset += 2;
      } else if (len === 127) {
        if (ws.buffer.length < offset + 8) return;
        const big = ws.buffer.readBigUInt64BE(offset);
        if (big > 8n * 1024n * 1024n) {
          dropConnection(ws);
          return;
        }
        len = Number(big);
        offset += 8;
      }
      const maskOffset = offset;
      if (masked) offset += 4;
      if (ws.buffer.length < offset + len) return;
      let payload = ws.buffer.subarray(offset, offset + len);
      if (masked) {
        const mask = ws.buffer.subarray(maskOffset, maskOffset + 4);
        payload = Buffer.from(payload);
        for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
      }
      ws.buffer = ws.buffer.subarray(offset + len);

      if (opcode === 0x8) {
        try {
          socket.write(encodeControl(0x8));
        } catch {
          /* ignore */
        }
        dropConnection(ws);
        return;
      }
      if (opcode === 0x9) {
        try {
          socket.write(encodeControl(0xa, payload));
        } catch {
          /* ignore */
        }
        continue;
      }
      if (opcode === 0xa) continue;
      if (opcode === 0x1 || opcode === 0x2 || opcode === 0x0) {
        ws.fragments.push(payload);
        if (fin) {
          const text = Buffer.concat(ws.fragments).toString("utf8");
          ws.fragments = [];
          try {
            handleMessage(ws, JSON.parse(text));
          } catch (err) {
            console.warn("[ws] 消息解析失败:", err.message);
          }
        }
      }
    }
  });
  socket.on("end", () => dropConnection(ws));
  socket.on("close", () => dropConnection(ws));
  socket.on("error", () => dropConnection(ws));
}

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end("Bad Request");
    return;
  }
  if (pathname === "/") pathname = "/index.html";
  const safe = path.normalize(pathname).replace(/^([/\\])+/, "");
  if (safe.startsWith("..") || path.isAbsolute(safe)) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  const file = path.join(ROOT, safe);
  if (!file.startsWith(ROOT + path.sep) && file !== ROOT) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404 Not Found");
      return;
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Content-Length": st.size,
      "Cache-Control": "no-cache",
    });
    fs.createReadStream(file).pipe(res);
  });
});

server.on("upgrade", (req, socket) => {
  const key = req.headers["sec-websocket-key"];
  if (!key || String(req.headers["upgrade"] || "").toLowerCase() !== "websocket") {
    socket.write("HTTP/1.1 400 Bad Request\r\n\r\n");
    socket.destroy();
    return;
  }
  const accept = crypto.createHash("sha1").update(key + GUID).digest("base64");
  socket.write(
    "HTTP/1.1 101 Switching Protocols\r\n" +
      "Upgrade: websocket\r\n" +
      "Connection: Upgrade\r\n" +
      `Sec-WebSocket-Accept: ${accept}\r\n\r\n`,
  );
  socket.setNoDelay(true);
  attachSocket(socket);
});

// 心跳：清理僵死连接
setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()) {
    for (const p of room.players) {
      if (p.ws && !p.ws.closed) {
        if (now - p.ws.lastSeen > 60000) dropConnection(p.ws);
        else {
          try {
            p.ws.socket.write(encodeControl(0x9));
          } catch {
            dropConnection(p.ws);
          }
        }
      }
    }
  }
}, 30000).unref();

server.listen(PORT, HOST, () => {
  console.log("《锈铁王冠》服务器已启动");
  for (const addr of lanAddresses()) console.log("  " + addr);
  console.log("浏览器打开上述地址即可游玩；联机输入四位房间码。按 Ctrl+C 停止。");
});
