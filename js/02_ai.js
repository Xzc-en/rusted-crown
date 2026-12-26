
"use strict";

function rankActions(s) {
  const best = [];
  function consider(action, score) {
    if (score <= 0) return;
    if (action.id && !s.duel && s.turn === 1) score /= 1 + (s.aiStages.get(action.id) || 0) * 5;
    let i = 0;
    while (i < best.length && best[i].score >= score) i++;
    if (i < 24) {
      best.splice(i, 0, { action, score });
      if (best.length > 24) best.pop();
    }
  }
  for (let i = 0; i < s.hands[s.turn].length; i++) {
    if (s.hands[s.turn][i] === "support") s.supportKind = playableUnits[Math.floor(Math.random() * playableUnits.length)];
    for (const a of skillOptions(s, i)) {
      const v = s.pieces.get(a.target);
      let value;
      if (a.card === "blast") {
        const hits = areaTargets(s, a.to).filter((target) => target.team !== s.turn);
        value = hits.length
          ? 20 + hits.reduce((sum, target) => sum + (target.fixed ? 24 : 20) + (target.hp + (target.shield || 0) <= 2 ? 20 : 0), 0)
          : 0;
      } else if (a.card === "defect") {
        value = 76 + v.maxHp * 3;
      } else if (a.card === "freeze") {
        value = v.kind === "boss" ? 78 : v.hp >= 4 ? 64 : 46;
      } else {
        value =
          a.card === "support"
            ? 70
            : a.card === "fire"
              ? v.hp + (v.shield || 0) <= 2
                ? 94
                : 59
              : a.card === "heal"
                ? 38 + (v.maxHp - v.hp) * 3
                : a.card === "ward"
                  ? 43 + (v.hp <= 2 ? 18 : 0)
                  : a.card === "repair"
                    ? (v.kind === "castle" ? 66 : 40) + (v.maxHp - v.hp) * 3
                    : 32;
      }
      consider(a, value);
    }
  }
  const enemies = living(s, 1 - s.turn);
  const fort = s.forts[1 - s.turn];
  const camp = s.camps[1 - s.turn];
  const gates = (s.gates || []).filter((gate) => gate.team !== s.turn && gate.hp > 0);
  const ramThreat = !s.duel && s.turn === 1 && s.ram?.hp > 0 ? [s.ram.p] : null;
  // Final chapter: the enemy commander is a sore loser. It marches on the player's camp, fort and troops
  // so the player's final score (speed, fort, camp, troops) takes as much damage as possible.
  const soreLoser = !s.duel && s.turn === 1 && s.level === chapters.length - 1;
  const homeTargets = [...(fort.hp && !fortProtected(s, fort) ? fort.cells : []), ...(camp.hp > 0 ? camp.cells : [])];
  const target = soreLoser
    ? [...homeTargets, ...enemies.flatMap((v) => v.cells)]
    : ramThreat || (fort.hp && !fortProtected(s, fort) ? fort.cells : gates.length ? gates.flatMap((gate) => gate.cells) : enemies.flatMap((v) => v.cells));
  if (!target.length) return best;
  const closest = (p) => Math.min(...target.map((q) => distance(p, q)));
  for (const u of troops(s, s.turn)) {
    const before = closest(u.p);
    for (const a of options(s, u)) {
      const v = s.pieces.get(a.target);
      if (a.type === "attack") {
        const value = v.kind === "castle" ? 104 : v.kind === "ram" ? 92 : v.kind === "gate" ? 88 : v.kind === "tent" ? (soreLoser ? 100 : 48) : v.fixed ? 48 : soreLoser ? 72 : 67;
        const combo = v.fixed && u.kind === "gun" ? 14 : 0;
        consider(a, value + combo + (v.hp + (v.shield || 0) <= a.damage ? 38 : 0));
      } else if (a.type === "bump") {
        const bonus = a.damage >= v.hp + (v.shield || 0) ? 38 : 0;
        consider(a, 22 + 12 * (a.damage - a.loss) + bonus - (a.loss >= u.hp + (u.shield || 0) ? 50 : 0));
      } else {
        const waitingUnits = troops(s, s.turn).filter((ally) => !(s.aiStages.get(ally.id) || 0));
        if (!s.duel && s.turn === 1 && waitingUnits.length > 1 && a.cost > 1) continue;
        const dist = closest(a.to);
        const shoot = enemies.filter((e) => attackOption(s, u, e, a.to));
        const homeShots = soreLoser ? [fort, camp].filter((b) => b.hp > 0 && attackOption(s, u, b, a.to)) : [];
        const fire = homeShots.some((v) => v.kind === "castle") ? 70 : homeShots.some((v) => v.kind === "tent") ? 62 : shoot.some((v) => v.kind === "castle") ? 70 : shoot.length ? 40 : 0;
        const prize = s.chests.has(a.to) ? 8 : 0;
        const risk = a.loss * 14;
        const river = tile(s, a.to) === "~" ? 2 : 0;
        const score = (before - dist) * 5 + fire + prize - river - risk - a.cost;
        if (a.loss < u.hp + (u.shield || 0)) consider(a, score);
      }
    }
  }
  return best;
}
function decide(s) {
  const best = rankActions(s).filter(
    ({ action: a }) => a.type === "skill" || (s.aiStages.get(a.id) || 0) < 2,
  );
  if (!best.length) return null;
  const pool = best.map(({ action }) => action);
  const weights = best.map(({ score }, i) => Math.pow(24 - i, 0.7 + s.level * 0.16) * score * score);
  let roll = Math.random() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < pool.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return pool[i];
  }
  return pool[0];
}

