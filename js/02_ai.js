"use strict";

// All targets come from the same legal moves used for the preview and execution.
// C++ scores and ranks them; JS keeps the original commands for the chosen index.
function decide(s) {
  const candidates = [];
  engine.resetRanking();
  function add(action, value, stage = 0) {
    engine.consider(candidates.length, value, stage);
    candidates.push(action);
  }
  for (let i = 0; i < s.hands[s.turn].length; i++) {
    if (s.hands[s.turn][i] === "support")
      s.supportKind = playableUnits[Math.floor(Math.random() * playableUnits.length)];
    for (const a of skillOptions(s, i)) {
      const v = s.pieces.get(a.target);
      const health = v && v.hp + v.shield;
      switch (a.card) {
        case "blast": {
          const targets = areaTargets(s, a.to).filter((t) => t.team !== s.turn && !fortProtected(s, t));
          const score = targets.reduce((sum, t) => sum + (t.fixed ? 24 : 20) + (t.hp + t.shield <= 2 ? 20 : 0), 0);
          if (score) add(a, score + 20);
          break;
        }
        case "support":
          add(a, 70);
          break;
        case "defect":
          add(a, 76 + v.maxHp * 3);
          break;
        case "freeze":
          add(a, v.kind === "boss" ? 78 : v.hp >= 4 ? 64 : 46);
          break;
        case "fire":
          add(a, health <= 2 ? 94 : 59);
          break;
        case "heal":
          add(a, 38 + (v.maxHp - v.hp) * 3);
          break;
        case "ward":
          add(a, 43 + (v.hp <= 2 ? 18 : 0));
          break;
        case "repair":
          add(a, (v.kind === "castle" ? 66 : 40) + (v.maxHp - v.hp) * 3);
          break;
        case "buff":
          add(a, 32);
          break;
      }
    }
  }
  const enemies = living(s, 1 - s.turn);
  const allies = troops(s, s.turn);
  const fort = s.forts[1 - s.turn];
  const gates = s.gates.filter((g) => g.team !== s.turn && g.hp);
  const finale = !s.duel && s.turn === 1 && s.level === chapters.length - 1;
  const targets = finale ? enemies.flatMap((v) => v.cells) : gates.length ? gates.map((g) => g.p) : fort.cells;
  const closest = (p) => Math.min(...targets.map((q) => distance(p, q)));
  const waiting = allies.filter((v) => !v.frozen && !s.aiStages.get(v.id)).length;
  for (const u of allies) {
    const stage = s.aiStages.get(u.id) || 0;
    if (stage >= 2) continue;
    const health = u.hp + u.shield;
    const before = closest(u.p);
    for (const a of options(s, u)) {
      const v = s.pieces.get(a.target);
      if (a.type === "attack") {
        add(a, engine.scoreAttack(typeId[v.kind], u.kind === "gun", a.damage >= v.hp + v.shield, finale), stage);
      } else if (a.type === "bump") {
        add(a, engine.scorePush(a.damage, a.loss, health, v.hp + v.shield), stage);
      } else {
        const healed = healingAt(s, u, a.to, a.loss).reduce((sum, patient) => sum + patient.amount, 0);
        if (!s.duel && s.turn === 1 && waiting > 1 && a.cost > 1 && !healed) continue;
        const hits = enemies.filter((e) => attackOption(s, u, e, a.to));
        const fire = hits.includes(fort) ? 70 : hits.length ? 40 : 0;
        const score = engine.scoreMove(
          typeId[u.kind],
          before - closest(a.to),
          a.cost,
          a.loss,
          health,
          fire,
          s.chests.has(a.to),
          tile(s, a.to) === "~",
          healed,
        );
        add(a, score, stage);
      }
    }
  }
  return candidates[engine.choose(s.level, Math.random())] ?? null;
}
