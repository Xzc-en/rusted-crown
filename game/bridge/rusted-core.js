"use strict";

(() => {
  const fallback = {
    distance: (from, to) => {
      const dx = Math.abs((from % 10) - (to % 10));
      const dy = Math.abs(Math.floor(from / 10) - Math.floor(to / 10));
      return dx + dy;
    },
    onBoard: (position) => Number.isInteger(position) && position >= 0 && position < 80,
    entryCost: (terrain) => terrain === "~" ? 2 : 1,
    isInShotLine: (kind, from, to) => {
      if (from < 0 || to < 0 || from >= 80 || to >= 80) return false;
      if (kind === 2) {
        const dx = (from % 10) - (to % 10);
        const dy = Math.floor(from / 10) - Math.floor(to / 10);
        const dist = Math.hypot(dx, dy);
        return dist >= 2 && dist <= 5;
      }
      const dist = fallback.distance(from, to);
      if (from % 10 !== to % 10 && Math.floor(from / 10) !== Math.floor(to / 10)) return false;
      if (dist < 1) return false;
      const max = kind === 0 || kind === 3 || kind === 5 ? 1 : kind === 1 ? 4 : kind === 4 ? 2 : 1;
      return dist <= max;
    },
    attackDamage: (kind, fixedTarget, moved, boost, enraged) => {
      const kindName = ["guard", "archer", "gun", "rider", "medic", "boss"][kind];
      const base = kindName === "archer" ? fixedTarget ? 1 : 3
        : kindName === "gun" ? fixedTarget ? 4 : 2
          : kindName === "rider" ? fixedTarget ? 1 : 2
            : kindName === "boss" ? 2
              : kindName === "guard" ? 1
                : kindName === "medic" ? 1 : 0;
      const charge = kindName === "rider" && !fixedTarget && moved >= 2 ? 2 : 0;
      const rage = kindName === "boss" && enraged ? 1 : 0;
      return Math.max(1, base + boost + charge + rage);
    },
    applyDamage: (hp, shield, amount, fixed) => {
      const absorbed = Math.min(Math.max(0, shield), Math.max(0, amount));
      const dealt = Math.max(0, amount - absorbed);
      return {
        hp: Math.max(0, hp - dealt),
        shield: fixed ? Math.max(0, shield) : Math.max(0, shield - absorbed),
        absorbed,
        dealt,
      };
    },
  };

  let wasm = null;
  const kinds = { guard: 0, archer: 1, gun: 2, rider: 3, medic: 4, boss: 5 };

  const api = {
    mode: "javascript",
    ready: false,
    distance: (...args) => wasm ? wasm.distance(...args) : fallback.distance(...args),
    onBoard: (...args) => wasm ? wasm.onBoard(...args) : fallback.onBoard(...args),
    entryCost: (...args) => wasm ? wasm.entryCost(...args) : fallback.entryCost(...args),
    isInShotLine: (...args) => wasm ? wasm.isInShotLine(...args) : fallback.isInShotLine(...args),
    attackDamage: (...args) => wasm ? wasm.attackDamage(...args) : fallback.attackDamage(...args),
    applyDamage: (...args) => wasm ? wasm.applyDamage(...args) : fallback.applyDamage(...args),
  };

  async function init() {
    if (!window.createRustedCore) {
      await new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "core/rusted-core.js";
        script.onload = resolve;
        script.onerror = resolve;
        document.head.appendChild(script);
      });
    }
    if (typeof window.createRustedCore !== "function") return api;
    try {
      const module = await window.createRustedCore();
      const wrap = (name, returnType, args) => module.cwrap(name, returnType, args);
      wasm = {
        distance: (from, to) => wrap("rc_distance", "number", ["number", "number"])(from, to),
        onBoard: (position) => !!wrap("rc_on_board", "number", ["number"])(position),
        entryCost: (terrain) => wrap("rc_entry_cost", "number", ["number"])(terrain === "~" ? 126 : 46),
        isInShotLine: (kind, from, to) => !!wrap("rc_is_in_shot_line", "number", ["number", "number", "number"])(kinds[kind] ?? 0, from, to),
        attackDamage: (kind, fixedTarget, moved, boost, enraged) =>
          wrap("rc_attack_damage", "number", ["number", "number", "number", "number", "number"])(
            kinds[kind] ?? 0, fixedTarget ? 1 : 0, moved, boost, enraged ? 1 : 0),
        applyDamage: (hp, shield, amount, fixed) =>
          (() => {
            const args = [hp, shield, amount, fixed ? 1 : 0];
            const remainingHp = wrap("rc_remaining_hp", "number", ["number", "number", "number", "number"])(...args);
            const remainingShield = wrap("rc_remaining_shield", "number", ["number", "number", "number", "number"])(...args);
            const absorbed = wrap("rc_absorbed", "number", ["number", "number", "number", "number"])(...args);
            const dealt = wrap("rc_dealt", "number", ["number", "number", "number", "number"])(...args);
            return {
              hp: remainingHp,
              shield: remainingShield,
              absorbed,
              dealt,
            };
          })(),
      };
      api.mode = "wasm";
      api.ready = true;
    } catch (error) {
      console.warn("Rusted Crown: WASM core unavailable, using JavaScript fallback.", error);
    }
    return api;
  }

  window.RustedCore = api;
  api.init = init;
  void init();
})();
