"use strict";

const sprites = {};
const X0 = 29,
  Y0 = 10,
  TW = 75,
  TH = 73;
function loadArt() {
  const keys = [
    "castle0",
    "castle1",
    "guard0",
    "guard1",
    "archer0",
    "archer1",
    "gun0",
    "gun1",
    "rider0",
    "rider1",
    "medic0",
    "medic1",
    "boss0",
    "boss1",
    "ram0",
    "gate0",
    "gate1",
    "tent0",
    "tent1",
    "cliff",
    "chest",
  ];
  return Promise.all(
    keys.map(
      (key) =>
        new Promise((resolve) => {
          const img = new Image();
          sprites[key] = img;
          img.onload = resolve;
          img.onerror = resolve;
          img.src = resource(key + ".png");
        }),
    ),
  );
}
const cx = (p) => X0 + col(p) * TW + TW / 2;
const cy = (p) => Y0 + row(p) * TH + TH / 2;
function pointOnBoard(e) {
  const r = e.currentTarget.getBoundingClientRect();
  const x = Math.floor((((e.clientX - r.left) * 808) / r.width - X0) / TW);
  const y = Math.floor((((e.clientY - r.top) * 630) / r.height - Y0) / TH);
  return x >= 0 && x < W && y >= 0 && y < H ? coord(x, y) : -1;
}
function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
function stroke(ctx, x, y, w, h, color, thickness = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = thickness;
  ctx.strokeRect(Math.round(x), Math.round(y), w, h);
}
function pathLine(ctx, points, color, width) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}
function drawPiece(ctx, key, x, y, w, h = w) {
  let img = sprites[key];
  if (!img) {
    // Converted units can change team mid-battle; load any missing sprite on demand.
    img = sprites[key] = new Image();
    img.src = resource(key + ".png");
  }
  if (img.naturalWidth) ctx.drawImage(img, Math.round(x), Math.round(y), w, h);
}
function cellArt(ctx, s, p, x, y) {
  const v = tile(s, p);
  let seed = p * 143 + 101 + s.level;
  const random = (n) => {
    seed = (seed * 16807) % 2147483647;
    return seed % n;
  };
  const winter = s.level === 4;
  const colors = winter
    ? ["#d6e7ed", "#afccdf", "#a5bed0", "#ebf5f1"]
    : s.level === 2
      ? ["#b7aa72", "#a19862", "#827d4d", "#d1c384"]
      : ["#9cb96d", "#86ad60", "#689056", "#c3d884"];
  const ground = colors;
  const wet = v === "~" || v === "L";
  const water = v === "~" ? ["#287fb5", "#48b6d0", "#c0f4f1"] : ["#9e3522", "#e65624", "#ffb333"];
  const fill = wet ? water[1] : ground[(col(p) + row(p)) % 2];
  rect(ctx, x, y, TW, TH, "#2e493b");
  rect(ctx, x + 1, y + 1, TW - 2, TH - 2, fill);
  rect(ctx, x + 1, y + 1, TW - 2, 3, wet ? water[0] : ground[3]);
  rect(ctx, x + 1, y + TH - 6, TW - 2, 5, wet ? water[0] : ground[2]);
  rect(ctx, x + 1, y + 1, 2, TH - 7, "#ffffff21");
  rect(ctx, x + TW - 4, y + 4, 3, TH - 9, "#161c3618");
  for (let j = 0; j < 13; j++) {
    const tx = x + 5 + random(57),
      ty = y + 7 + random(54);
    if (wet) {
      rect(ctx, tx, ty, 6 + random(9), 3, water[random(3)]);
      if (v === "~" && j % 3 === 0) {
        rect(ctx, tx - 2, ty + 3, 17, 2, "#d2fbff99");
        rect(ctx, tx + 4, ty - 2, 12, 2, "#176b9c88");
      }
    } else {
      rect(ctx, tx, ty, 3 + random(5), 2 + random(2), j % 2 ? "#26334419" : "#fff9b21e");
      if (j % 6 === 0) {
        rect(ctx, tx, ty - 4, 2, 4, ground[2]);
        rect(ctx, tx + 3, ty - 6, 2, 6, ground[2]);
        if (j === 0 && p % 3 === 0) rect(ctx, tx + 3, ty - 7, 3, 3, "#ffeb95");
      }
    }
  }
  if (v === "^") drawPiece(ctx, "cliff", x + 1, y - 8, 72);
  if (v === "C") {
    drawPiece(ctx, "chest", x + 8, y - 1, 58);
    label(ctx, "?", x + TW / 2, y + 58, "#ffde7e", 16);
  }
}
function label(ctx, msg, x, y, color, size = 16) {
  ctx.font = "bold " + size + "px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#102033";
  ctx.strokeText(msg, x, y);
  ctx.fillStyle = color;
  ctx.fillText(msg, x, y);
}
// Animate between tile centres, while the rules already use the final positions.
function travelPoint(route, progress) {
  const step = progress * (route.length - 1);
  const i = Math.min(route.length - 2, Math.floor(step));
  const start = route[i],
    end = route[i + 1];
  const t = step - i;
  return {
    x: cx(start) + (cx(end) - cx(start)) * t,
    y: cy(start) + (cy(end) - cy(start)) * t,
    lift: Math.sin(Math.PI * t) * 7,
  };
}
function paintMap(canvas, s, state = {}) {
  if (!canvas || !s) return;
  const ctx = canvas.getContext("2d");
  const scale = canvas.width / 808;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, 808, 630);
  const frameW = W * TW,
    frameH = H * TH;
  rect(ctx, X0 - 10, Y0 + 9, frameW + 20, frameH + 21, "#070f20");
  rect(ctx, X0 - 7, Y0 + 10, frameW + 14, frameH + 16, "#4c302d");
  for (let j = 0; j < W; j++) {
    rect(ctx, X0 + j * TW, Y0 + frameH + 4, TW - 3, 16, "#955734");
    rect(ctx, X0 + j * TW + 2, Y0 + frameH + 4, TW - 8, 5, "#cf8b49");
  }
  rect(ctx, X0 - 10, Y0 - 10, frameW + 20, frameH + 20, "#101828");
  stroke(ctx, X0 - 7, Y0 - 7, frameW + 14, frameH + 14, "#af7946", 4);
  stroke(ctx, X0 - 4, Y0 - 4, frameW + 8, frameH + 8, "#f2cf83", 2);
  for (let p = 0; p < W * H; p++) cellArt(ctx, s, p, X0 + col(p) * TW, Y0 + row(p) * TH);
  for (const x of [X0 - 7, X0 + frameW + 7])
    for (const y of [Y0 - 7, Y0 + frameH + 7]) {
      rect(ctx, x - 7, y - 5, 14, 14, "#553727");
      rect(ctx, x - 5, y - 4, 10, 10, "#ffde89");
      rect(ctx, x - 3, y - 2, 6, 6, "#b5743d");
    }
  const { selected, choices = [], preview, hover = -1, motion, deploymentZone = [], guideCells = [] } = state;
  if (canvas.id === "board") {
    const focus = preview?.to ?? hover;
    const coordinateColor = (active) => (active ? "#fff8c7" : "#e2c39c");
    for (let x = 0; x < W; x++) {
      label(ctx, String.fromCharCode(65 + x), cx(x), Y0 + frameH + 16, coordinateColor(x === col(focus)), 13);
    }
    for (let y = 0; y < H; y++) {
      label(ctx, y + 1, 9, cy(y * W), coordinateColor(y === row(focus)), 14);
    }
  }
  for (const p of deploymentZone) {
    const x = X0 + col(p) * TW, y = Y0 + row(p) * TH;
    rect(ctx, x + 4, y + 4, TW - 8, TH - 8, "#35d9a02c");
    stroke(ctx, x + 5, y + 5, TW - 10, TH - 10, "#71e4b9b8", 3);
  }
  const highlighted = new Map();
  for (const a of choices) {
    const target = s.pieces.get(a.target);
    const cells = target?.fixed ? target.cells : [a.to];
    for (const p of cells) {
      if (highlighted.has(p) && a.type === "bump") continue;
      highlighted.set(p, a);
      if (a.card === "blast") continue;
      const move = a.type === "move";
      const friendly = a.type === "deploy" || a.type === "skill" && ["heal", "buff", "support", "ward", "repair"].includes(a.card);
      const freezing = a.card === "freeze";
      const damage = move && a.loss;
      const color = damage
        ? "#ffc75b"
        : move
          ? "#88f6e1"
          : friendly
            ? "#7dfdb6"
            : freezing
              ? "#9feaff"
              : a.type === "bump"
                ? "#ffcc66"
                : "#ff725c";
      const x = X0 + col(p) * TW,
        y = Y0 + row(p) * TH;
      rect(
        ctx,
        x + 1,
        y + 1,
        TW - 2,
        TH - 2,
        damage ? "#b254233d" : move ? "#258baa70" : friendly ? "#24a76972" : freezing ? "#3faedb66" : "#cb32264d",
      );
      stroke(ctx, x + 2, y + 2, TW - 4, TH - 4, color, move ? 2 : 4);
      if (move) {
        rect(ctx, x + TW - 22, y + TH - 22, 20, 20, "#103747e6");
        label(ctx, a.cost, x + TW - 12, y + TH - 11, color, 14);
      }
      if (a.type === "deploy") label(ctx, "＋", x + TW - 15, y + 16, "#baffdf", 18);
    }
  }
  const focus = preview || highlighted.get(hover);
  if (focus?.path) {
    const steps = focus.path.map((p) => [cx(p), cy(p)]);
    ctx.lineJoin = "round";
    pathLine(ctx, steps, "#173648", 9);
    pathLine(ctx, steps, "#ffeab2", 4);
    for (const [x, y] of steps.slice(1)) rect(ctx, x - 4, y - 4, 8, 8, "#ffe794");
  }
  if (s.level === 6 && s.ramGoal !== null) {
    const p = s.ramGoal, x = X0 + col(p) * TW, y = Y0 + row(p) * TH;
    stroke(ctx, x + 5, y + 5, TW - 10, TH - 10, "#ffe07d", 4);
    label(ctx, "▼", cx(p), cy(p) - 17, "#fff1a8", 24);
  }
  const progress = motion ? clamp((performance.now() - motion.start) / motion.duration, 0, 1) : 1;
  for (const u of s.pieces.values()) {
    const castle = u.kind === "castle";
    const route = motion?.routes.get(u.id);
    const walking = route && travelPoint(route, progress);
    const x = walking?.x ?? cx(u.p) + (castle ? TW / 2 : 0),
      y = walking?.y ?? cy(u.p) + (castle ? TH / 2 : 0);
    const selectedHere = u.id === selected;
    const w = castle ? 138 : u.kind === "gate" ? 76 : u.kind === "boss" ? 78 : u.kind === "rider" || u.kind === "ram" ? 70 : 64;
    const color = u.team ? "#ff786b" : "#65caff";
    const raise = (selectedHere ? 5 : 0) + (walking?.lift ?? 0);
    ctx.fillStyle = "#18203461";
    ctx.beginPath();
    ctx.ellipse(x, y + w * 0.29, w * 0.44, w * 0.105, 0, 0, Math.PI * 2);
    ctx.fill();
    if (selectedHere) {
      rect(ctx, x - TW / 2 + 1, y - TH / 2 + 1, TW - 2, TH - 2, "#ffe2884d");
      stroke(ctx, x - TW / 2 + 2, y - TH / 2 + 2, TW - 4, TH - 4, "#fff2a9", 4);
    }
    drawPiece(ctx, u.kind + u.team, x - w / 2, y - w * 0.58 - raise, w);
    if (u.frozen) {
      rect(ctx, x - w / 2 + 3, y - w * 0.58 - raise + 3, w - 6, w - 6, "#7fdcff55");
      stroke(ctx, x - w / 2 + 3, y - w * 0.58 - raise + 3, w - 6, w - 6, "#c5f4ff", 2);
      label(ctx, "❄", x + w / 2 - 13, y - w * 0.58 - raise + 21, "#f2fdff", 20);
    }
    const hpWidth = castle ? 107 : 51;
    const top = y + w * 0.39;
    rect(ctx, x - hpWidth / 2 - 2, top - 2, hpWidth + 4, 9, "#0a192a");
    for (let k = 0; k < u.hp; k++)
      rect(ctx, x - hpWidth / 2 + (k * hpWidth) / u.maxHp, top, hpWidth / u.maxHp - 1, 5, color);
    if (!u.fixed) {
      if (u.shield) label(ctx, "◆" + u.shield, x - 25, y - 27, "#8ef4ff", 15);
      if (u.boost) label(ctx, "+" + u.boost, x + 23, y - 24, "#ffe380", 14);
      if (u.kind === "boss") label(ctx, u.enraged ? "II" : "I", x + 27, y - 31, "#ffd86e", 15);
      if (u.attack && u.team === s.turn) label(ctx, "✓", x - 24, y - 10, "#fff8d2", 16);
    }
  }
  if (canvas.id === "board") {
    ctx.setLineDash([8, 4]);
    for (const p of guideCells) {
      const x = X0 + col(p) * TW, y = Y0 + row(p) * TH;
      stroke(ctx, x + 5, y + 5, TW - 10, TH - 10, "#ffe48b", 4);
      label(ctx, "▼", cx(p), y + 13, "#fff1a8", 22);
    }
    ctx.setLineDash([]);
  }
  if (focus?.type === "bump") {
    const p = focus.dest;
    stroke(ctx, cx(p) - TW / 2 + 4, cy(p) - TH / 2 + 4, TW - 8, TH - 8, "#ffdf89", 4);
    const x = cx(p),
      y = cy(p),
      dx = col(p) - col(focus.to),
      dy = row(p) - row(focus.to);
    const points = [
      [x - dx * 51, y - dy * 51],
      [x, y],
      [x - dx * 13 + dy * 11, y - dy * 13 + dx * 11],
      [x, y],
      [x - dx * 13 - dy * 11, y - dy * 13 - dx * 11],
    ];
    pathLine(ctx, points, "#311f25", 9);
    pathLine(ctx, points, "#ffdf86", 5);
  }
  if (focus?.type === "attack") {
    const from = s.pieces.get(focus.id)?.p;
    if (from !== undefined) {
      ctx.setLineDash([8, 5]);
      pathLine(
        ctx,
        [
          [cx(from), cy(from)],
          [cx(focus.to), cy(focus.to)],
        ],
        "#ffe6c9",
        4,
      );
      ctx.setLineDash([]);
    }
  }
  if (focus?.card === "freeze") {
    const p = focus.to,
      x = X0 + col(p) * TW,
      y = Y0 + row(p) * TH;
    rect(ctx, x + 4, y + 4, TW - 8, TH - 8, "#63d5ff38");
    stroke(ctx, x + 5, y + 5, TW - 10, TH - 10, "#bdf4ff", 4);
    label(ctx, "❄", cx(p), cy(p) - 22, "#eafcff", 22);
  }
  if (focus?.card === "blast") {
    for (let p = 0; p < W * H; p++) {
      if (Math.abs(col(p) - col(focus.to)) > 1 || Math.abs(row(p) - row(focus.to)) > 1) continue;
      const x = X0 + col(p) * TW,
        y = Y0 + row(p) * TH;
      rect(ctx, x + 5, y + 5, TW - 10, TH - 10, "#ff5b3240");
      stroke(ctx, x + 5, y + 5, TW - 10, TH - 10, "#ffbc62", 3);
    }
    label(ctx, "3×3", cx(focus.to), cy(focus.to), "#fff0b0", 20);
  }
  for (const p of new Set([hover, preview?.to])) {
    if (!onBoard(p)) continue;
    const x = X0 + col(p) * TW,
      y = Y0 + row(p) * TH;
    stroke(ctx, x + 3, y + 3, TW - 6, TH - 6, p === hover ? "#fff5d6" : "#ffdd7a", 3);
  }
}
