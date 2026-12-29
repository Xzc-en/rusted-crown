const engineBytes = Uint8Array.from(atob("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B0H/AXFBCm4iCEEKbGtB/wFxayIJIAlBH3UiCWogCXMgAyAIayIIIAhBH3UiCGogCHNqQQFHDQAgASAHai0AAEEARyAGciEGCyAAQX9qIgdBzwBLDQELIAIgByAHQf8BcUEKbiIIQQpsa0H/AXFrIgIgAkEfdSICaiACcyADIAhrIgMgA0EfdSIDaiADc2pBAUcNACABIAdqLQAAQQBHIAZyIQYLAkAgAEHOAEsNACAFIQAgBkEBcUUNAQsLIAZBAXENAEEAIQAMAgtBASEAIApBAWoiCkHQAEcNAAsLIAFBkANqJICAgIAAIAAPCyADQQFqIQMgAigCACEAIAJBBGohAgwACwuwGAERfyOAgICAAEGQBWsiBSSAgICAAEEAQv//////ADcD0JiAgABBAEIHNwPImICAAEEAQoCAgIBwNwPAmICAAEEAQv//////ADcDuJiAgABBAEIHNwOwmICAAEEAQoCAgIBwNwOomICAAEEAQv//////ADcDoJiAgABBAEIHNwOYmICAAEEAQoCAgIBwNwOQmICAAEEAQv//////ADcDiJiAgABBAEIHNwOAmICAAEEAQoCAgIBwNwP4l4CAAEEAQv//////ADcD8JeAgABBAEIHNwPol4CAAEEAQoCAgIBwNwPgl4CAAEEAQv//////ADcD2JeAgABBAEIHNwPQl4CAAEEAQoCAgIBwNwPIl4CAAEEAQv//////ADcDwJeAgABBAEIHNwO4l4CAAEEAQoCAgIBwNwOwl4CAAEEAQv//////ADcDqJeAgABBAEIHNwOgl4CAAEEAQoCAgIBwNwOYl4CAAEEAQv//////ADcDkJeAgABBAEIHNwOIl4CAAEEAQoCAgIBwNwOAl4CAAEEAQv//////ADcD+JaAgABBAEIHNwPwloCAAEEAQoCAgIBwNwPoloCAAEEAQv//////ADcD4JaAgABBAEIHNwPYloCAAEEAQoCAgIBwNwPQloCAAEEAQv//////ADcDyJaAgABBAEIHNwPAloCAAEEAQoCAgIBwNwO4loCAAEEAQv//////ADcDsJaAgABBAEIHNwOoloCAAEEAQoCAgIBwNwOgloCAAEEAQv//////ADcDmJaAgABBAEIHNwOQloCAAEEAQoCAgIBwNwOIloCAAEEAQv//////ADcDgJaAgABBAEIHNwP4lYCAAEEAQoCAgIBwNwPwlYCAAEEAQv//////ADcD6JWAgABBAEIHNwPglYCAAEEAQoCAgIBwNwPYlYCAAEEAQv//////ADcD0JWAgABBAEIHNwPIlYCAAEEAQoCAgIBwNwPAlYCAAEEAQv//////ADcDuJWAgABBAEIHNwOwlYCAAEEAQoCAgIBwNwOolYCAAEEAQv//////ADcDoJWAgABBAEIHNwOYlYCAAEEAQoCAgIBwNwOQlYCAAEEAQv//////ADcDiJWAgABBAEIHNwOAlYCAAEEAQoCAgIBwNwP4lICAAEEAQv//////ADcD8JSAgABBAEIHNwPolICAAEEAQoCAgIBwNwPglICAAEEAQv//////ADcD2JSAgABBAEIHNwPQlICAAEEAQoCAgIBwNwPIlICAAEEAQv//////ADcDwJSAgABBAEIHNwO4lICAAEEAQoCAgIBwNwOwlICAAEEAQv//////ADcDqJSAgABBAEIHNwOglICAAEEAQoCAgIBwNwOYlICAAEEAQv//////ADcDkJSAgABBAEIHNwOIlICAAEEAQoCAgIBwNwOAlICAAEEAQv//////ADcD+JOAgABBAEIHNwPwk4CAAEEAQoCAgIBwNwPok4CAAEEAQv//////ADcD4JOAgABBAEIHNwPYk4CAAEEAQoCAgIBwNwPQk4CAAEEAQv//////ADcDyJOAgABBAEIHNwPAk4CAAEEAQoCAgIBwNwO4k4CAAEEAQv//////ADcDsJOAgABBAEIHNwOok4CAAEEAQoCAgIBwNwOgk4CAAEEAQv//////ADcDmJOAgABBAEIHNwOQk4CAAEEAQoCAgIBwNwOIk4CAAEEAQv//////ADcDgJOAgABBAEIHNwP4koCAAEEAQoCAgIBwNwPwkoCAAEEAQv//////ADcD6JKAgABBAEIHNwPgkoCAAEEAQoCAgIBwNwPYkoCAAEEAQv//////ADcD0JKAgABBAEIHNwPIkoCAAEEAQoCAgIBwNwPAkoCAAEEAQv//////ADcDuJKAgABBAEIHNwOwkoCAAEEAQoCAgIBwNwOokoCAAEEAQv//////ADcDoJKAgABBAEIHNwOYkoCAAEEAQoCAgIBwNwOQkoCAAEEAQv//////ADcDiJKAgABBAEIHNwOAkoCAAEEAQoCAgIBwNwP4kYCAAEEAQv//////ADcD8JGAgABBAEIHNwPokYCAAEEAQoCAgIBwNwPgkYCAAEEAQv//////ADcD2JGAgABBAEIHNwPQkYCAAEEAQoCAgIBwNwPIkYCAAEEAQv//////ADcDwJGAgABBAEIHNwO4kYCAAEEAQoCAgIBwNwOwkYCAAEEAQv//////ADcDqJGAgABBAEIHNwOgkYCAAEEAQoCAgIBwNwPYmICAACABQQxsIgZBqJGAgABqQX82AgAgBkGkkYCAAGoiB0EANgIAIAZBoJGAgABqIghBADYCAAJAIAJBBkoNACAAQXtxIglBAkYgBEEAR3ENACAFQYAFakJ/NwMAIAVB+ARqQn83AwAgBUHwBGpCfzcDACAFQegEakJ/NwMAIAVB4ARqQn83AwAgBUHYBGpCfzcDACAFQdAEakJ/NwMAIAVByARqQn83AwAgBUHABGpCfzcDACAFQbgEakJ/NwMAIAVBsARqQn83AwAgBUGoBGpCfzcDACAFQaAEakJ/NwMAIAVBmARqQn83AwAgBUGQBGpCfzcDACAFQYgEakJ/NwMAIAVBgARqQn83AwAgBUH4A2pCfzcDACAFQfADakJ/NwMAIAVB6ANqQn83AwAgBUHgA2pCfzcDACAFQdgDakJ/NwMAIAVB0ANqQn83AwAgBUHIA2pCfzcDACAFQcADakJ/NwMAIAVBuANqQn83AwAgBUGwA2pCfzcDACAFQagDakJ/NwMAIAVBoANqQn83AwAgBUGYA2pCfzcDACAFQZADakJ/NwMAIAVBiANqQn83AwAgBUGAA2pCfzcDACAFQfgCakJ/NwMAIAVB8AJqQn83AwAgBUHoAmpCfzcDACAFQeACakJ/NwMAIAVB2AJqQn83AwAgBUHQAmpCfzcDACAFQn83A8gCQQAhCiAFQQA2AogFAkACQCAFQcgCaiABQQJ0aiILKAIAIgZBf0oNACAFQQE2AogFDAELIAZFDQAgCCgCACEMA0ACQCAMIAVBCGogBkF/aiIIQQF2IgpBAnRqKAIAIgRBDGwiDUGgkYCAAGooAgAiDkgNAAJAIAwgDkYNACAGIQoMAwsgBygCACANQaSRgIAAaigCAEgNACAGIQoMAgsgBUEIaiAGQQJ0aiAENgIAIAVBCGogBEECdGpBwAJqIAY2AgAgCiEGIAhBAUsNAAsLIAVBCGogCkECdGogATYCACALIAo2AgAgBSgCiAVFDQAgAEECRyEPA0ACQAJAIAVBCGoQhYCAgAAiCiABRg0AIAlBAkYNASAKQQxsIgZBkIiAgABqKAIAQcMARg0BIAZBpJGAgABqKAIAIANODQELIApBDGwiBkGkkYCAAGohECAGQaCRgIAAaiERIAogCkEKbSIOQQpsayENQYCIgIAAIQYDQAJAIAYoAgAgCmoiBEHPAEsNACANIAQgBEH/AXFBCm4iCEEKbGtB/wFxayIMIAxBH3UiDGogDHMgDiAIayIIIAhBH3UiCGogCHNqQQFHDQAgBEEMbCIIQZSIgIAAaigCAA0AIAhBkIiAgABqKAIAIgxB3gBGDQACQCAPDQAgDEH+AEYNAQsgESgCAEECQQEgDEH+AEYbaiIAIAJKDQAgECgCACAMQcwARkEBdGohEgJAIAAgCEGgkYCAAGoiDCgCACIHSA0AIAAgB0cNASASIAhBpJGAgABqKAIATg0BCyAMIAA2AgAgCEGokYCAAGogCjYCACAIQaSRgIAAaiASNgIAAkAgBUEIaiAEQQJ0akHAAmoiEygCACIIQX9KDQAgBSAFKAKIBSIIQQFqNgKIBQsCQAJAIAhBAU4NACAIIQcMAQsDQAJAIAAgBUEIaiAIQX9qIgtBAXYiB0ECdGooAgAiDEEMbCIUQaCRgIAAaigCACIVSA0AAkAgACAVRg0AIAghBwwDCyASIBRBpJGAgABqKAIASA0AIAghBwwCCyAFQQhqIAhBAnRqIAw2AgAgBUEIaiAMQQJ0akHAAmogCDYCACAHIQggC0EBSw0ACwsgBUEIaiAHQQJ0aiAENgIAIBMgBzYCAAsgBkEEaiIGQZCIgIAARw0ACwsgBSgCiAUNAAsLIAVBkAVqJICAgIAAQaCRgIAAC7UDAQt/IAAgACgCgAVBf2oiATYCgAUgACABQQJ0aigCACECIAAgACgCACIDQQJ0akHAAmpBfzYCAAJAIAAoAoAFIgRFDQBBACEBAkAgBEECSA0AIAJBDGwiAUGkkYCAAGohBSABQaCRgIAAaiEGQQAhB0EBIQhBACEJA0ACQAJAIAdBAmoiByAESA0AIAghAQwBCwJAIAAgB0ECdGooAgBBDGwiCkGgkYCAAGooAgAiASAAIAhBAnRqKAIAQQxsIgtBoJGAgABqKAIAIgRIDQACQCABIARGDQAgCCEBDAILIAghASAKQaSRgIAAaigCACALQaSRgIAAaigCAE4NAQsgByEBCwJAIAAgAUECdGooAgAiBEEMbCIKQaCRgIAAaigCACIIIAYoAgAiB0gNAAJAIAggB0YNACAJIQEMAwsgCkGkkYCAAGooAgAgBSgCAEgNACAJIQEMAgsgACAJQQJ0aiAENgIAIAAgBEECdGpBwAJqIAk2AgAgASEJIAFBAXQiB0EBciIIIAAoAoAFIgRIDQALCyAAIAFBAnRqIAI2AgAgACACQQJ0akHAAmogATYCAAsgAwtdAQJ/QQAhAQJAIABBAEgNAEEAIQFB5JiAgAAhAgNAIAIgADYCACACQQRqIQIgAUEBaiEBIABBDGxBqJGAgABqKAIAIgBBf0oNAAsLQQAgATYC4JiAgABB4JiAgAAL0wIBB39BACEEAkAgAyACRg0AIABBFGxB0I+AgABqKAIARQ0AIANBCm0iBSACQXZtaiEGIAMgBUEKbGsiByACIAJBCm0iCEEKbGsiCWshBQJAIABBAkcNAEEAIQQgBSAFbCAGIAZsaiIDQQAoAoCQgIAAIgIgAmxJDQEgA0EAKAKEkICAACICIAJsTQ8LIANBdm0hCgJAIAVFDQAgBg0BCyAJIAdrIgUgBUEfdSIFaiAFcyAKIAhqIgUgBUEfdSIFaiAFc2oiBSAAQRRsIgBB2I+AgABqKAIASA0AIAUgAEHcj4CAAGooAgBKDQACQCADIAJrIAVtIgUgAmoiACADRg0AIAVBDGwhBiAAQQxsQZCIgIAAaiECA0AgAigCAEHeAEYNAgJAIAEgAEYNACACQQRqKAIADQMLIAIgBmohAiADIAAgBWoiAEcNAAsLQQEhBAsgBAtWAQF/AkAgAEEUbEHQj4CAAGooAgAiBg0AQQAPCwJAIAFFDQAgAEEUbEHUj4CAAGooAgAhBgsgBCADaiAFaiAGIAYgBkECIAJBAUcbIAEbIABBAUcbagvXAgEEf0EAIQYCQCAAQQZGDQBBACEGIAIgA0YNACAAQQJGIAVBAEdxDQAgAkF2bSEHIAMgA0EKbSIFQQpsayIIIAJBCm9rIgIgAkEfdSIJaiAJc0EBSw0AIAUgB2oiCSAJQR91IgdqIAdzQQFLDQAgAiAIaiIHQQlLDQAgCSAFaiICQQBIDQAgAkEHSg0AQQAhBiADQQxsQZCIgIAAaigCACIDQd4ARg0AAkAgAEECRw0AIANB/gBGDQELIAJBCmwgB2oiAkEMbEGQiICAAGooAgAiAEHeAEYNAAJAIAFBAkcNACAAQf4ARg0BCyACQQxsQZSIgIAAaigCAA0AQQJBASADQf4ARhsiBSAESg0AQQAgBTYChJmAgABBACACNgKAmYCAAEEAQQNBASADQcwARhs2AoyZgIAAQQBBA0EBIABBzABGGzYCiJmAgABBgJmAgAAhBgsgBgsNAEEAQQA2ApCcgIAAC6ADAgF8A38CQCABQQFIDQAgAkEBSg0AIAG3IAJBBWxBAWq3oyEDQQAhAgJAAkBBACgCkJyAgAAiBEEBSA0AQQAhAkGYmYCAACEBAkADQCABKwMAIANmRQ0BIAFBEGohASAEIAJBAWoiAkcNAAsgBCECCyACQRhGDQIgBEEXSg0BC0EAIARBAWoiBDYCkJyAgAALAkAgBEF/aiIFIAJMDQAgBEF+aiEBAkACQCAEIAJBf3NqQQFxDQAgBSEGIAQhBQwBCyAFQQR0IgZBmJmAgABqIAFBBHQiBEGYmYCAAGopAwA3AwAgBkGQmYCAAGogBEGQmYCAAGopAwA3AwAgASEGCyABIAJGDQAgBkEEdEHwmICAAGohAQNAIAFBKGogBUEEdCIEQfiYgIAAaikDADcDACABQSBqIARB8JiAgABqKQMANwMAIAFBEGogASkDADcDACABQRhqIAFBCGopAwA3AwAgAUFgaiEBIAZBf2ohBSAGQX5qIgYgAkoNAAsLIAJBBHQiAUGYmYCAAGogAzkDACABQZCZgIAAaiAANgIACwteAQF/QQAhCQJAIAMgBE4NAAJAIABBBEcNACAIQQFIDQAgA0FybCACayAIQQ9sakEsag8LQQJBBSAAQQRGGyABbCACayADQXJsaiAFaiAGQQN0aiAHQQF0ayEJCyAJC0oAQQ5BACABG0EAIABBBkobIAJBJmxqQeQAQTAgAxtB2ABB3ABB6ABByABBwwAgAxsgAEEHRhsgAEEGRhsgAEEJRhsgAEEIRhtqCyMAIAAgAWtBDGxBAEFOIAEgAkgbakEAQSYgACADSBtqQRZqC/UCBAJ/AnwCfwJ8I4CAgIAAQcABayICJICAgIAAAkACQAJAQQAoApCcgIAAIgNBAUgNACAAt0RmZmZmZmbWP6IhBEQAAAAAAAAAACEFIAIhAEGYmYCAACEGQRghBwNAIAAgBisDACIIIAggB7dEAAAAAAAAOECjIgkgBCAJokQAAAAAAADwP6CioqIiCDkDACAFIAigIQUgBkEQaiEGIABBCGohACADIAdBf2oiB2pBGEcNAAtBASEGIANBAUgNAEEAIQACQCAFIAGiIAIrAwChIgVEAAAAAAAAAABlDQAgA0F/aiEHIAJBCHIhBkEAIQADQCAHIABGDQMgAEEBaiEAIAYrAwAhCCAGQQhqIQYgBSAIoSIFRAAAAAAAAAAAZUUNAAsgACADSCEGCyAAQQR0QZCZgIAAakGQmYCAACAGGygCACEADAILQQAoApCZgIAAQX8gAxshAAwBC0EAKAKQmYCAACEACyACQcABaiSAgICAACAAC3gAAkAgACAFoSIARAAAAAAAAAAAYg0AIAEgBqEiAEQAAAAAAAAAAGINACACIAehIgBEAAAAAAAAAABiDQAgCCADoSIARAAAAAAAAAAAYg0AIAkgBKEiAEQAAAAAAAAAAGINAEEADwtBAUF/IABEAAAAAAAAAABkGwsLFwEAQYAICxD2////AQAAAAoAAAD/////"), c => c.charCodeAt(0));
"use strict";

const W = 10,
  H = 8,
  TURN_TIME = 30,
  CHEST_INTERVAL = 30,
  STORM_INTERVAL = 30,
  DEPLOY_RANGE = 4,
  GUN_RANGE = 2,
  BUDGET = 100,
  MP = 6;
const units = {
  guard: {
    name: "剑士",
    cost: 20,
    hp: 5,
    min: 1,
    max: 1,
    power: 1,
    role: "近战 · 肉盾",
    icon: "shield",
    usage: "最便宜的肉盾，5 点生命，适合卡住路口、替队友吸收伤害。",
    desc: "近战伤害 1 · 5 点生命 · 便宜的卡位肉盾",
  },
  archer: {
    name: "弓箭手",
    cost: 30,
    hp: 4,
    min: 1,
    max: 4,
    power: 3,
    role: "远程 · 输出",
    icon: "◎",
    usage: "横竖直线射击，贴身伤害 2，距离 2–4 格时对士兵伤害 3。对建筑伤害 1。",
    desc: "贴身伤害 2 · 远射伤害 3 · 建筑伤害 1",
  },
  gun: {
    name: "攻城炮",
    cost: 40,
    hp: 3,
    min: 2,
    max: 5,
    power: 2,
    siege: 3,
    rangeShape: "circle",
    role: "抛射 · 拆营",
    icon: "castle0",
    usage:
      "开局限距大本营 2 格，每回合移动 1 格。圆形 2–5 格抛射，可斜射、越障；打士兵 2 点、打建筑 3 点；不能进入河流。",
    desc: "圆形射程 2–5 · 士兵伤害 2 · 建筑伤害 3 · 不能过河",
  },
  rider: {
    name: "骑兵",
    cost: 40,
    hp: 6,
    min: 1,
    max: 1,
    power: 2,
    role: "冲锋 · 收割",
    icon: "⚡",
    usage: "先移动至少 2 格再攻击敌兵，伤害 +2（合计 4 点）；打建筑只有 1 点。",
    desc: "士兵伤害 2 · 冲锋伤害 +2 · 建筑伤害 1",
  },
  medic: {
    name: "治疗师",
    cost: 30,
    hp: 5,
    min: 0,
    max: 0,
    power: 0,
    mobile: true,
    role: "治疗 · 续航",
    icon: "potionRed",
    usage: "无普攻。每回合首次普通移动后，为自己和上下左右的友军恢复 2 点生命。可碰撞，双方各受 1 点伤害。",
    desc: "每回合首次移动后 · 自己与相邻友军 +2 生命",
  },
  boss: {
    name: "铁冠统帅",
    hp: 8,
    min: 1,
    max: 1,
    power: 2,
    role: "首领 · 狂暴",
    icon: "crown",
    usage: "生命降到一半后狂暴：获得 2 点护盾，震击周围一格敌兵，之后攻击 +1。",
    desc: "半血狂暴 · 获得护盾并震击周围敌兵",
  },
  ram: {
    name: "破城锤",
    hp: 8,
    min: 1,
    max: 1,
    power: 0,
    mobile: true,
    role: "护送 · 破门",
    icon: "gun0",
    usage: "每回合最多前进一格；抵达 ▼ 后自动轰击敌方大本营。被摧毁后仍可主动攻城。",
    desc: "护送目标 · 抵达破门点后自动轰击大本营",
  },
  castle: { name: "大本营", hp: 8 },
  tent: { name: "小营地", hp: 5 },
  gate: { name: "城门", hp: 5 },
};
const playableUnits = ["guard", "archer", "gun", "rider", "medic"];
const openingUnits = ["guard", "archer", "gun", "rider"];
const openingRoster = () => [...openingUnits];
const skills = {
  fire: { name: "火攻", desc: "对一名敌兵造成 2 点伤害", icon: "gemRed" },
  heal: { name: "治疗", desc: "恢复一名己方士兵 3 点生命", icon: "potionRed" },
  buff: { name: "强化", desc: "己方有普攻的士兵下次攻击伤害 +2", icon: "sword" },
  support: { name: "支援", desc: "任选一种兵种，部署到己方半场的空格；这是增加兵力的主要方式", icon: "shield" },
  defect: {
    name: "弃暗投明",
    desc: "将一名敌方士兵变成己方士兵（保留剩余生命）；铁冠统帅、破城锤和建筑免疫",
    icon: "helmet",
  },
  ward: { name: "护盾", desc: "一名己方士兵获得 2 点护盾，优先抵挡接下来的伤害", icon: "shield" },
  repair: { name: "战地维修", desc: "恢复我方大本营或小营地 3 点耐久", icon: "tent0" },
  freeze: {
    name: "冰冻",
    desc: "冻结一名敌兵，使其下个回合无法移动、攻击与碰撞（破城锤与建筑免疫）",
    icon: "ice",
  },
  blast: { name: "烈焰轰击", desc: "任选落点，对 3×3 范围内的敌方士兵与建筑造成 2 点伤害", icon: "gemRed" },
};
const terrain = {
  ".": "草地",
  "~": "河流 · 每格耗 2 · 攻城炮禁行",
  "^": "山壁 · 阻挡通行与直线射击",
  L: "岩浆 · 进入失去 2 点生命",
  C: "技能盒",
};
const chapters = [
  {
    name: "边境哨站 · 新手局",
    army: "轻装哨兵",
    rounds: 8,
    story: "王国夺走了村里最后一袋谷物。趁哨兵换岗，反抗军在边境升起了第一面蓝旗。",
    quote: "「熟悉移动与攻击，在 8 个回合内攻破哨站。」",
    tip: "开场引导：四种战斗兵种免费上场，跟随金色光圈学习移动、攻击与技能盒。",
    victory: "粮车驶过哨站。被截下的税单上，盖着关税总督的印章。",
    forces: ["guard", "archer"],
    waves: [{ round: 4, units: ["guard"] }],
  },
  {
    name: "锈铁关税卡",
    army: "王国正规军",
    rounds: 10,
    story: "村民被锁在关税卡外。红旗在河谷两岸展开，王国的弓手已经搭好了箭。",
    quote: "「只要河对岸的钟敲响，就开闸放人。」",
    tip: "河流进入消耗 2 点移动力；攻城炮不能过河，需要提前选位。",
    victory: "关卡的铁链落进水里。逃出的矿工带来了灰烬矿镇的名单。",
    forces: ["guard", "archer", "guard"],
    waves: [
      { round: 3, units: ["guard"] },
      { round: 6, units: ["archer"] },
    ],
  },
  {
    name: "灰烬矿镇",
    army: "重甲部队",
    rounds: 12,
    story: "强征矿役的名册还在熔炉旁。重甲部队带着火炮驶入矿镇，想把证据烧成灰。",
    quote: "「把他们引到熔沟旁，放低盾牌！」",
    tip: "攻城炮开局限距大本营 2 格，每回合移动 1 格。圆形 2–5 格抛射，打建筑 3 点；骑兵先跑 2 格再攻击，伤害 +2。",
    victory: "矿工们重新敲响了铁砧。名单最后一个名字，是王都禁卫统领。",
    forces: ["guard", "archer", "gun"],
    waves: [
      { round: 3, units: ["guard", "archer"] },
      { round: 7, units: ["rider", "medic"] },
    ],
  },
  {
    name: "王都外城",
    army: "精锐禁卫",
    rounds: 12,
    story: "外城的吊桥缓缓降下。禁卫占据了街巷，只有突破河岸防线，城里的人才能撤离。",
    quote: "「蓝旗还在，城门就不会关。」",
    tip: "最后 2 回合风暴来袭：双方士兵每 30 秒失去 1 点生命，速战速决。",
    victory: "最后一座城门敞开。王冠的主人正在风雪中召集亲卫。",
    forces: ["guard", "archer", "gun", "guard"],
    waves: [
      { round: 3, units: ["guard", "archer"] },
      { round: 6, units: ["rider", "medic"] },
      { round: 9, units: ["archer"] },
    ],
  },
  {
    name: "锈铁王座",
    army: "国王亲卫军",
    rounds: 14,
    story: "风雪掠过沉默的王城。失去民心的国王仍坐在铁座上，命亲卫发动最后的进攻。",
    quote: "「在第 14 回合结束前，让王冠落下。」",
    tip: "铁冠统帅半血后狂暴：获得护盾并震击周围敌兵；最后 4 回合还有暴雪压境。",
    victory: "王冠坠下，在石阶上裂为两半。人们推开城门，把第一面蓝旗收进了议事厅。",
    forces: ["boss", "archer", "medic", "guard"],
    waves: [
      { round: 3, units: ["rider", "archer"] },
      { round: 6, units: ["gun"] },
      { round: 9, units: ["guard", "rider"] },
      { round: 12, units: ["medic", "guard"] },
    ],
  },
  {
    name: "双层城门",
    army: "王城守军",
    rounds: 14,
    story: "王城最后的粮仓藏在双重门后。守军在门内架起火炮，城门前排满了盾墙与长弓。",
    quote: "「先破两道城门，再直取大本营；小营地不是必须目标。」",
    tip: "必须先击毁两座城门，大本营才会解除保护；击毁小营地仍会奖励「烈焰轰击」。",
    victory: "双重城门依次倒下，粮仓大门向所有人敞开。",
    forces: ["archer", "guard", "gun", "medic"],
    waves: [
      { round: 3, units: ["archer"] },
      { round: 6, units: ["rider", "archer"] },
      { round: 9, units: ["guard", "gun"] },
    ],
  },
  {
    name: "破城锤护送",
    army: "王城工程队",
    rounds: 14,
    story: "反抗军推出沉重的破城锤。穿过岩浆与河流之间的通道，把锤头送到城墙脚下，就能让最后的高墙失去意义。",
    quote: "「保护破城锤抵达发光破门点，也别放弃普通进攻。」",
    tip: "破城锤抵达 ▼ 立即轰击大本营 4 点，之后每个我方回合开始再轰 2 点；它被摧毁也不影响常规攻城。",
    victory: "破城锤撞开最后一线防御，蓝旗在城门上方升起。",
    forces: ["guard", "archer", "gun", "rider"],
    waves: [
      { round: 3, units: ["rider", "guard"] },
      { round: 6, units: ["archer", "gun"] },
      { round: 9, units: ["rider", "archer"] },
      { round: 12, units: ["medic", "guard"] },
    ],
  },
];
// Mirrored rivers slow infantry and force cannons to choose a firing bank.
const maps = [
  ["...^..L...", ".....~....", "..~..C..^.", "...~~....."],
  ["....~.....", "...^..L...", "..~..CL...", ".....~..^."],
  ["....L..^..", "....~~....", ".....C.L..", "..^.~~...."],
  ["....~.^...", "....LL....", ".....C..^.", "...~~...L."],
  [".....~....", "....^..~..", "....LC..L.", "..L.~..^.."],
  [".......L..", "...^...^..", "..~....~..", "....~....."],
  ["..^.......", "......~^..", "..~....~..", "....L....."],
];
const coord = (x, y) => y * W + x;
const col = (p) => p % W;
const row = (p) => Math.floor(p / W);
const mirror = (p) => W * H - 1 - p;
const around = (p) => [p - W, p + 1, p + W, p - 1].filter((q) => q >= 0 && q < W * H && distance(p, q) === 1);
const distance = (p, q) => Math.abs(col(p) - col(q)) + Math.abs(row(p) - row(q));
const sign = (p) => String.fromCharCode(65 + col(p)) + (row(p) + 1);
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const rosterCost = (list) => list.reduce((s, k) => s + units[k].cost, 0);
const living = (s, t) => [...s.pieces.values()].filter((u) => u.team === t && u.hp > 0);
const troops = (s, t) => living(s, t).filter((u) => !u.fixed);
const tile = (s, p) => s.board[row(p)][col(p)];
const pieceAt = (s, p) => s.pieces.get(s.spaces.get(p));
const entryCost = (s, p) => (tile(s, p) === "~" ? 2 : 1);
const onBoard = (p) => Number.isInteger(p) && p >= 0 && p < W * H;
const base = (s, t) => s.forts[t];
function deploy(s, team, kind, p) {
  const cells = kind === "castle" ? [p, p + 1, p + W, p + W + 1] : [p];
  const id = ++s.serial;
  const unit = {
    id,
    kind,
    team,
    p,
    cells,
    fixed: !units[kind].power && !units[kind].mobile,
    hp: units[kind].hp,
    attack: false,
    bump: false,
    frozen: 0,
    moved: 0,
    boost: 0,
    shield: 0,
    lastHealRound: 0,
  };
  // Campaign enemies are glass cannons: full attack power, but 2 less health so every fight is fast and readable.
  if (!s.duel && team === 1 && !unit.fixed) {
    unit.hp = Math.max(2, unit.hp - 2);
  }
  unit.maxHp = unit.hp;
  s.pieces.set(id, unit);
  cells.forEach((q) => s.spaces.set(q, id));
  return unit;
}
function turnMoveLimit() {
  return MP;
}
function turnDuration() {
  return TURN_TIME;
}
function fortProtected(s, fort) {
  return fort.kind === "castle" && (s.gates || []).some((gate) => gate.team === fort.team && gate.hp > 0);
}
// The web page embeds the same binary that the room server loads from disk.
const wasmBinary =
  typeof window === "undefined" ? require("node:fs").readFileSync(__dirname + "/engine.wasm") : engineBytes;
const engine = new WebAssembly.Instance(new WebAssembly.Module(wasmBinary)).exports;
const kinds = ["guard", "archer", "gun", "rider", "medic", "boss", "ram", "castle", "tent", "gate"];
const typeId = Object.fromEntries(kinds.map((name, i) => [name, i]));
const deployRadius = (kind) => (kind === "gun" ? GUN_RANGE : DEPLOY_RANGE);
const typeData = new Int32Array(engine.memory.buffer, engine.config(), kinds.length * 5);
for (const kind of kinds) {
  const cfg = units[kind];
  const siege = ["archer", "rider"].includes(kind) ? 1 : (cfg.siege ?? cfg.power);
  typeData.set([cfg.power, siege, cfg.min, cfg.max, deployRadius(kind)], typeId[kind] * 5);
}
const cells = new Int32Array(engine.memory.buffer, engine.cells(), W * H * 3);
function snapshot(s, ignoreId = null) {
  for (let p = 0; p < W * H; p++) {
    const unit = pieceAt(s, p);
    cells[3 * p] = tile(s, p).charCodeAt(0);
    cells[3 * p + 1] = unit && unit.id !== ignoreId ? unit.id : 0;
    cells[3 * p + 2] = unit?.fixed ? 1 : 0;
  }
}
const DEPLOY_STARTS = [42, 52, 62, 51];
function deploymentCells(s, team, unit = null) {
  const kind = unit?.kind || "guard";
  const home = base(s, team);
  if (!home) return [];
  snapshot(s, unit?.id);
  return Array.from({ length: W * H }, (_, p) => p).filter(
    (p) =>
      !(s.level === 5 && [26, 27].includes(p)) &&
      !(s.level === 6 && p === 54) &&
      engine.canDeploy(typeId[kind], p, home.p),
  );
}
function startingPosition(team, index, requested, legal) {
  if (legal.includes(requested)) return requested;
  const preferred = [DEPLOY_STARTS[index], 62, 51, 72, 50, 63, 41, 40, 73];
  for (const cell of preferred) {
    const p = team ? mirror(cell) : cell;
    if (legal.includes(p)) return p;
  }
  return legal[0];
}
function makeGame(level, duel, lineups, lead = 0, placements = null) {
  const left = maps[level];
  const board = [
    ...left,
    ...left
      .slice()
      .reverse()
      .map((r) => [...r].reverse().join("")),
  ].map((r) => [...r]);
  for (const p of [42, 52, 62, 51, 68]) {
    board[row(p)][col(p)] = ".";
    board[row(mirror(p))][col(mirror(p))] = ".";
  }
  const s = {
    level,
    duel,
    board,
    pieces: new Map(),
    spaces: new Map(),
    chests: new Map(),
    serial: 0,
    forts: [],
    camps: [],
    gates: [],
    ram: null,
    ramGoal: level === 6 ? 29 : null,
    lastRamRound: 0,
    hands: [[], []],
    maxHealth: [0, 0],
    turn: lead,
    first: lead,
    round: 1,
    mp: MP,
    turnTime: TURN_TIME,
    chestClock: CHEST_INTERVAL,
    opened: 0,
    supportKind: null,
    pendingSupport: null,
    aiStages: new Map(),
    stormClock: STORM_INTERVAL,
    lastWaveRound: 0,
    campLooted: [false, false],
    feedbackLog: [],
    ended: null,
  };
  for (let p = 0; p < W * H; p++) {
    if (tile(s, p) === "C") s.chests.set(p, { p });
  }
  for (let team = 0; team < 2; team++) {
    s.forts.push(deploy(s, team, "castle", team ? 8 : 60));
    s.camps.push(deploy(s, team, "tent", team ? mirror(68) : 68));
    const enemyArmy = team === 1 && !duel;
    const roster = enemyArmy ? chapters[level].forces : lineups[team];
    roster.forEach((kind, i) => {
      const owner = team;
      const formationIndex = i;
      const requested = !enemyArmy ? placements?.[owner]?.[formationIndex] : null;
      const legal = deploymentCells(s, team, { kind });
      const p = startingPosition(team, i, requested, legal);
      if (p === undefined) throw new Error("大本营附近没有足够布阵空间");
      const unit = deploy(s, team, kind, p);
      unit.formationOwner = owner;
      unit.formationIndex = formationIndex;
      s.maxHealth[team] += unit.maxHp;
    });
  }
  if (level === 5) {
    s.gates.push(deploy(s, 1, "gate", 26), deploy(s, 1, "gate", 27));
  }
  if (level === 6) {
    s.ram = deploy(s, 0, "ram", 54);
    s.maxHealth[0] += s.ram.maxHp;
    board[row(s.ramGoal)][col(s.ramGoal)] = ".";
  }
  if (level >= 5) {
    for (const chest of [...s.chests.values()]) board[row(chest.p)][col(chest.p)] = chest.under || ".";
    s.chests.clear();
    spawnChest(s, []);
    spawnChest(s, []);
  }
  s.mp = turnMoveLimit(s);
  return s;
}

function hazard(s, p) {
  return tile(s, p) === "L" ? 2 : 0;
}
function connected(s) {
  snapshot(s);
  return Boolean(engine.connected(42));
}
function shotDistance(u, p, q) {
  return u.kind === "gun" ? Math.hypot(col(p) - col(q), row(p) - row(q)) : distance(p, q);
}
// Call with a snapshot of the same state. options() and the AI share this read-only board.
function attackOption(s, u, v, from = u.p) {
  if (u.attack || u.frozen || u.fixed || !units[u.kind].power || v.team === u.team || !v.hp || fortProtected(s, v))
    return null;
  const kind = typeId[u.kind];
  const q = v.cells.find((q) => engine.shot(kind, u.p, from, q));
  if (q === undefined) return null;
  const charge = u.kind === "rider" && !v.fixed && u.moved >= 2 ? 2 : 0;
  const rage = u.kind === "boss" && u.enraged ? 1 : 0;
  const damage = engine.damage(kind, v.fixed, distance(from, q), charge, rage, u.boost);
  return { type: "attack", id: u.id, to: q, target: v.id, damage, charge, rage, cost: 0 };
}
function attackReason(s, u, v) {
  if (!u) return "先选择一名己方兵种，再点红色目标攻击";
  if (u.frozen) return "该士兵被冰冻，本回合无法行动";
  if (u.attack) return units[u.kind].name + "本回合已经攻击过了";
  if (u.kind === "medic") return "治疗师没有普攻。相邻敌兵身后有空位时，可点黄框碰撞";
  if (!units[u.kind].power) return "破城锤不能普通攻击，请护送它抵达发光破门点 ▼";
  if (fortProtected(s, v)) return "大本营受城门保护：先击毁两座城门";
  const cfg = units[u.kind];
  const targets = v.cells || [v.p];
  const dist = Math.min(...targets.map((q) => shotDistance(u, u.p, q)));
  const max = cfg.max;
  if (dist < cfg.min)
    return u.kind === "gun" ? "目标进入炮击盲区：至少相隔 2 格" : "目标太近：最小射程为 " + cfg.min + " 格";
  if (dist > max)
    return "目标超出" + (u.kind === "gun" ? "圆形" : "") + "射程：当前可攻击 " + cfg.min + "–" + max + " 格";
  if (u.kind === "gun") return "攻城炮可向圆形范围内抛射，无需直线射界";
  if (!targets.some((q) => col(u.p) === col(q) || row(u.p) === row(q)))
    return units[u.kind].name + "只能沿横向或纵向直线攻击";
  return "射线被山壁、单位或建筑遮挡，请换位寻找射界";
}
function bumpOption(s, u, v) {
  if (u.bump || u.frozen || u.fixed || v.fixed || u.team === v.team) return null;
  const ptr = engine.bump(typeId[u.kind], typeId[v.kind], u.p, v.p, s.mp, u.moved);
  if (!ptr) return null;
  const [dest, cost, damage, loss] = new Int32Array(engine.memory.buffer, ptr, 4);
  return { type: "bump", id: u.id, to: v.p, target: v.id, dest, cost, damage, loss };
}
function options(s, u) {
  const choices = [];
  if (!u || u.fixed || u.frozen || u.team !== s.turn || !u.hp || s.ended) return choices;
  snapshot(s);
  const ptr = engine.paths(typeId[u.kind], u.p, s.mp, u.hp + (u.shield || 0), u.moved);
  const routes = new Int32Array(engine.memory.buffer, ptr, W * H * 3);
  for (let to = 0; to < W * H; ++to) {
    const cost = routes[3 * to],
      loss = routes[3 * to + 1];
    if (to === u.p || cost > s.mp || routes[3 * to + 2] < 0) continue;
    const route = new Int32Array(engine.memory.buffer, engine.pathTo(to), MP + 2);
    const path = Array.from(route.subarray(1, route[0] + 1)).reverse();
    choices.push({ type: "move", id: u.id, to, cost, path, river: path.some((p) => tile(s, p) === "~"), loss });
  }
  for (const v of living(s, 1 - u.team)) {
    const a = attackOption(s, u, v),
      b = bumpOption(s, u, v);
    if (a) choices.push(a);
    if (b) choices.push(b);
  }
  return choices;
}
function skillOptions(s, index) {
  const card = s.hands[s.turn][index];
  if (!card || !skills[card]) return [];
  if (card === "support") {
    if (!s.supportKind) return [];
    return Array.from({ length: W * H }, (_, p) => p)
      .filter(
        (p) =>
          (s.turn === 0 ? row(p) >= H / 2 : row(p) < H / 2) &&
          tile(s, p) === "." &&
          !s.spaces.has(p) &&
          !s.chests.has(p),
      )
      .map((p) => ({ type: "skill", card, index, kind: s.supportKind, to: p, cost: 0, damage: 0 }));
  }
  if (card === "blast") {
    return Array.from({ length: W * H }, (_, p) => p).map((p) => ({
      type: "skill",
      card,
      index,
      to: p,
      cost: 0,
      damage: 2,
    }));
  }
  if (card === "defect") {
    return troops(s, 1 - s.turn)
      .filter((v) => !["boss", "ram"].includes(v.kind))
      .map((v) => ({ type: "skill", card, index, to: v.p, target: v.id, cost: 0, damage: 0 }));
  }
  if (card === "repair") {
    return [s.forts[s.turn], s.camps[s.turn]]
      .filter((v) => v.hp > 0 && v.hp < v.maxHp)
      .map((v) => ({ type: "skill", card, index, to: v.p, target: v.id, cost: 0, damage: 0 }));
  }
  if (card === "freeze") {
    return troops(s, 1 - s.turn)
      .filter((v) => v.kind !== "ram" && !v.frozen)
      .map((v) => ({ type: "skill", card, index, to: v.p, target: v.id, cost: 0, damage: 0 }));
  }
  return troops(s, card === "fire" ? 1 - s.turn : s.turn)
    .filter((v) => {
      if (card === "fire") return true;
      if (card === "heal") return v.hp < v.maxHp;
      if (card === "ward") return !v.shield;
      return units[v.kind].power > 0 && !v.boost;
    })
    .map((v) => ({
      type: "skill",
      card,
      index,
      to: v.p,
      target: v.id,
      cost: 0,
      damage: card === "fire" ? 2 : 0,
    }));
}
function areaTargets(s, center) {
  return [...s.pieces.values()].filter((u) =>
    u.cells.some((p) => Math.abs(col(p) - col(center)) <= 1 && Math.abs(row(p) - row(center)) <= 1),
  );
}
// A push is a separate action. Only a normal move spends the healing pulse.
function healingAt(s, u, to, loss = 0) {
  if (u.kind !== "medic" || u.lastHealRound === s.round || loss >= u.hp + u.shield) return [];
  const patients = [];
  for (const ally of troops(s, u.team)) {
    if (ally !== u && distance(ally.p, to) !== 1) continue;
    const damage = ally === u ? Math.max(0, loss - u.shield) : 0;
    const amount = Math.min(2, ally.maxHp - ally.hp + damage);
    if (amount > 0) patients.push({ ally, amount });
  }
  return patients;
}
function setPosition(s, u, p) {
  u.p = p;
  u.cells = [p];
  s.spaces.set(p, u.id);
}
function hurt(s, u, amount) {
  const absorbed = Math.min(u.shield || 0, amount);
  const dealt = Math.max(0, amount - absorbed);
  if (!u.fixed) u.shield = Math.max(0, (u.shield || 0) - absorbed);
  u.hp = Math.max(0, u.hp - dealt);
  if (u.hp === 0) {
    for (const p of u.cells) s.spaces.delete(p);
    s.pieces.delete(u.id);
  }
  return { absorbed, dealt };
}
function hitLabel(hit, prefix = "") {
  if (hit.absorbed) return "护盾 −" + hit.absorbed + (hit.dealt ? " · 生命 −" + hit.dealt : "");
  return prefix + "−" + hit.dealt;
}
function openChest(s, u, events) {
  if (!u.hp || !s.chests.has(u.p)) return;
  const under = s.chests.get(u.p).under || ".";
  s.chests.delete(u.p);
  s.board[row(u.p)][col(u.p)] = under;
  if (!s.duel && u.team === 1) {
    events.push({ p: u.p, label: "敌方清除技能盒", sound: "smash" });
    return;
  }
  const firstTutorial = s.level === 0 && !s.duel && s.opened === 0;
  s.opened++;
  if (firstTutorial || Math.random() < 0.75) {
    const names = Object.keys(skills);
    const card = firstTutorial ? "support" : names[Math.floor(Math.random() * names.length)];
    s.hands[u.team].push(card);
    events.push({ p: u.p, label: "获得「" + skills[card].name + "」", sound: "treasure" });
  } else {
    const hit = hurt(s, u, 2);
    events.push({ p: u.p, label: hitLabel(hit, "陷阱 "), sound: "hurt" });
  }
}
function spawnChest(s, events) {
  const candidates = Array.from({ length: W * H }, (_, p) => p).filter(
    (p) => tile(s, p) === "." && !s.spaces.has(p) && !s.chests.has(p),
  );
  if (!candidates.length) return false;
  const p = candidates[Math.floor(Math.random() * candidates.length)];
  s.chests.set(p, { p, under: tile(s, p) });
  s.board[row(p)][col(p)] = "C";
  events.push({ p, label: "技能盒出现", sound: "treasure" });
  return true;
}
function nextEnemyWave(s) {
  if (s.duel) return null;
  return chapters[s.level].waves.find((wave) => wave.round > s.lastWaveRound && wave.round >= s.round) || null;
}
function spawnEnemyWave(s, wave, events) {
  const camp = s.camps[1];
  const source = camp.hp > 0 ? camp : s.forts[1];
  if (source.hp <= 0) return;
  const candidates = Array.from({ length: W * H }, (_, p) => p)
    .filter((p) => tile(s, p) === "." && !s.spaces.has(p) && !s.chests.has(p))
    .sort((a, b) => distance(a, source.p) - distance(b, source.p) || a - b);
  wave.units.slice(0, candidates.length).forEach((kind, i) => {
    const unit = deploy(s, 1, kind, candidates[i]);
    s.maxHealth[1] += unit.maxHp;
    events.push({ p: unit.p, label: "敌军支援 · " + units[kind].name, sound: "choose" });
  });
}
function updateBossPhase(s, events) {
  const boss = troops(s, 1).find((unit) => unit.kind === "boss");
  if (!boss || boss.enraged || boss.hp > boss.maxHp / 2) return;
  boss.enraged = true;
  boss.shield = Math.max(2, boss.shield || 0);
  events.push({ p: boss.p, label: "首领阶段 II · 狂暴护盾 +2", sound: "warn" });
  for (const target of areaTargets(s, boss.p).filter((unit) => !unit.fixed && unit.team === 0)) {
    const hit = hurt(s, target, 1);
    events.push({ p: target.p, label: hitLabel(hit, "王冠震击 "), sound: "smash" });
  }
}
function updateRam(s, events, arrived = false) {
  if (s.level !== 6 || s.ended) return;
  const ram = s.ram?.hp > 0 ? s.pieces.get(s.ram.id) : null;
  if (!ram || ram.p !== s.ramGoal || s.lastRamRound === s.round) return;
  s.lastRamRound = s.round;
  const hit = hurt(s, s.forts[1], arrived ? 4 : 2);
  events.push({ p: s.forts[1].p, label: "破城锤轰击 −" + hit.dealt, sound: "cannon" });
}
function recordFeedback(s, events) {
  if (!Array.isArray(s.feedbackLog)) s.feedbackLog = [];
  for (const event of events) if (event.label) s.feedbackLog.push(event.label);
  s.feedbackLog = s.feedbackLog.slice(-12);
}
// UI and AI both commit only actions that are still legal in the current turn.
function commit(s, input) {
  if (s.ended || !input) return [];
  const u = s.pieces.get(input.id);
  const valid = input.type === "skill" ? skillOptions(s, input.index) : options(s, u);
  const a = valid.find((x) => x.type === input.type && x.to === input.to && x.card === input.card);
  if (!a) return [];
  const v = s.pieces.get(a.target),
    events = [];
  // The commander is permanently immune, including forged or replayed actions.
  if (a.card === "defect" && (!v || v.team === s.turn || ["boss", "ram"].includes(v.kind))) return [];
  s.mp -= a.cost;
  if (a.type === "skill") {
    s.hands[s.turn].splice(a.index, 1);
    if (a.card === "support") {
      const reinforcement = deploy(s, s.turn, a.kind, a.to);
      s.maxHealth[s.turn] += reinforcement.maxHp;
      s.aiStages.set(reinforcement.id, 1);
      events.push({ p: a.to, label: units[a.kind].name + "支援抵达", sound: "treasure" });
    } else if (a.card === "defect") {
      const previousTeam = v.team;
      v.team = s.turn;
      s.maxHealth[previousTeam] = Math.max(0, s.maxHealth[previousTeam] - v.maxHp);
      s.maxHealth[s.turn] += v.maxHp;
      s.aiStages.delete(v.id);
      v.frozen = 0;
      events.push({ p: v.p, label: "弃暗投明 · " + units[v.kind].name + "加入己方", sound: "treasure" });
    } else if (a.card === "freeze") {
      v.frozen = 1;
      events.push({ p: v.p, label: "冰冻 · 下回合无法行动", sound: "warn" });
    } else if (a.card === "blast") {
      const targets = areaTargets(s, a.to).filter((target) => target.team !== s.turn && !fortProtected(s, target));
      events.push({ p: a.to, label: "烈焰轰击 · 3×3", sound: "cannon" });
      for (const target of targets) {
        const hit = hurt(s, target, 2);
        events.push({ p: target.p, label: hitLabel(hit, target.fixed ? "建筑 " : "范围 "), sound: "" });
      }
    } else {
      const beforeHp = v.hp;
      let fireHit = null;
      if (a.card === "fire") fireHit = hurt(s, v, 2);
      if (a.card === "heal") v.hp = Math.min(v.maxHp, v.hp + 3);
      if (a.card === "buff") v.boost = 2;
      if (a.card === "ward") v.shield = 2;
      if (a.card === "repair") v.hp = Math.min(v.maxHp, v.hp + 3);
      events.push({
        p: a.to,
        label:
          a.card === "fire"
            ? hitLabel(fireHit, "火攻 ")
            : a.card === "heal"
              ? "治疗 +" + (v.hp - beforeHp)
              : a.card === "repair"
                ? "维修 +" + (v.hp - beforeHp)
                : { buff: "攻击 +2", ward: "护盾 +2" }[a.card],
        sound: a.card === "fire" ? "cannon" : "treasure",
      });
    }
    s.supportKind = null;
  } else if (a.type === "move") {
    s.spaces.delete(u.p);
    setPosition(s, u, a.to);
    u.moved += a.path.length - 1;
    const hit = hurt(s, u, a.loss);
    events.push({ p: a.to, label: a.loss ? hitLabel(hit, "岩浆 ") : "", sound: "step" });
    if (u.kind === "medic" && u.hp && u.lastHealRound !== s.round) {
      for (const { ally, amount } of healingAt(s, u, u.p)) {
        ally.hp += amount;
        events.push({ p: ally.p, label: "随行治疗 +" + amount, sound: "treasure" });
      }
      u.lastHealRound = s.round;
    }
    openChest(s, u, events);
    if (u.kind === "ram" && u.p === s.ramGoal) updateRam(s, events, true);
  } else if (a.type === "bump") {
    s.spaces.delete(u.p);
    s.spaces.delete(v.p);
    setPosition(s, u, a.to);
    setPosition(s, v, a.dest);
    u.bump = true;
    u.moved++;
    const selfHit = hurt(s, u, a.loss);
    const targetHit = hurt(s, v, a.damage);
    events.push(
      { p: u.p, label: hitLabel(selfHit), sound: "smash" },
      { p: v.p, label: hitLabel(targetHit, "击退 ") },
    );
    openChest(s, v, events);
  } else {
    u.attack = true;
    u.boost = 0;
    const hit = hurt(s, v, a.damage);
    const traits = [a.charge ? "⚡ 冲锋" : "", a.rage ? "狂暴" : ""].filter(Boolean);
    events.push({
      p: a.to,
      label: hitLabel(hit) + (traits.length ? "（" + traits.join(" · ") + "）" : ""),
      sound: { guard: "sword", archer: "bow", gun: "cannon", rider: "smash", boss: "smash" }[u.kind] || "sword",
    });
  }
  updateBossPhase(s, events);
  const enemy = 1 - s.turn;
  if (s.camps[enemy].hp <= 0 && !s.campLooted[enemy]) {
    s.campLooted[enemy] = true;
    if (s.duel || s.turn === 0) {
      s.hands[s.turn].push("blast");
      events.push({ p: s.camps[enemy].p, label: "营地战利品 · 烈焰轰击", sound: "treasure" });
    } else {
      events.push({ p: s.camps[enemy].p, label: "我方小营地被毁", sound: "warn" });
    }
  }
  if (s.level === 5 && !fortProtected(s, s.forts[1]) && !s.gatesOpened) {
    s.gatesOpened = true;
    events.push({ p: s.forts[1].p, label: "双重城门已破 · 大本营解除保护", sound: "cannon" });
  }
  recordFeedback(s, events);
  conclude(s);
  return events;
}
function stats(s, t) {
  const health = (team) => {
    const maximum = s.maxHealth[team];
    return maximum ? troops(s, team).reduce((sum, v) => sum + v.hp, 0) / maximum : 0;
  };
  return [base(s, t).hp / 8, s.camps[t].hp / 5, health(t), troops(s, 1 - t).length, health(1 - t)];
}
function compareScores(a, b) {
  return engine.compare(...a, ...b);
}
function roundsLeft(s) {
  return Math.max(0, chapters[s.level].rounds - s.round + 1);
}
function stormRounds(s) {
  return s.level === 0 ? 0 : s.level === 4 ? 4 : 2;
}
function stormActive(s) {
  return roundsLeft(s) > 0 && roundsLeft(s) <= stormRounds(s);
}
function conclude(s) {
  if (s.ended) return;
  const blue = s.forts[0].hp,
    red = s.forts[1].hp;
  if (!s.duel) {
    if (!blue) s.ended = { winner: 1, reason: "我方大本营被毁" };
    else if (!troops(s, 0).some((u) => u.kind !== "ram")) s.ended = { winner: 1, reason: "反抗军全军覆没" };
    else if (!red) s.ended = { winner: 0, reason: "攻破敌方大本营" };
    else if (s.round > chapters[s.level].rounds) s.ended = { winner: 1, reason: "攻城失败 · 回合耗尽" };
    return;
  }
  const blueAlive = troops(s, 0).length > 0,
    redAlive = troops(s, 1).length > 0;
  const blueLost = !blue || !blueAlive,
    redLost = !red || !redAlive;
  if (blueLost || redLost || s.round > chapters[s.level].rounds) {
    const diff = blueLost !== redLost ? (blueLost ? -1 : 1) : compareScores(stats(s, 0), stats(s, 1));
    let reason = "回合耗尽 · 战绩结算";
    if (blueLost && redLost) reason = "双方同时失守 · 战绩结算";
    else if (!blue || !red) reason = "攻破大本营";
    else if (!blueAlive || !redAlive) reason = "全歼敌军";
    s.ended = { winner: diff === 0 ? -1 : diff > 0 ? 0 : 1, reason };
  }
}
function flip(s) {
  if (s.ended) return;
  conclude(s);
  if (s.ended) return;
  s.turn = 1 - s.turn;
  if (s.turn === s.first) s.round++;
  conclude(s);
  if (s.ended) return;
  s.aiStages.clear();
  for (const u of troops(s, 1 - s.turn)) u.frozen = 0;
  for (const u of troops(s, s.turn)) {
    u.attack = false;
    u.bump = false;
    u.moved = 0;
  }
  s.mp = turnMoveLimit(s);
  s.turnTime = turnDuration(s);
  return [];
}
function tick(s, dt) {
  if (s.ended) return [];
  s.turnTime = Math.max(0, s.turnTime - dt);
  s.chestClock -= dt;
  const events = [];
  while (s.chestClock <= 0) {
    spawnChest(s, events);
    s.chestClock += CHEST_INTERVAL;
  }
  const wave = !s.duel && s.turn === 1 ? nextEnemyWave(s) : null;
  if (wave && wave.round === s.round && s.lastWaveRound !== s.round) {
    s.lastWaveRound = s.round;
    if (s.camps[1].hp > 0 || s.forts[1].hp > 0) spawnEnemyWave(s, wave, events);
  }
  updateBossPhase(s, events);
  if (s.turn === 0) updateRam(s, events);
  if (stormActive(s)) {
    s.stormClock -= dt;
    while (s.stormClock <= 0 && !s.ended) {
      s.stormClock += STORM_INTERVAL;
      for (const u of troops(s, 0).concat(troops(s, 1))) hurt(s, u, 1);
      events.push({
        p: s.forts[0].p,
        label: (s.level === 4 ? "❄ 暴雪" : "≋ 风暴") + " · 全军 −1 · 营地免疫",
        sound: "warn",
      });
      conclude(s);
    }
  } else {
    s.stormClock = STORM_INTERVAL;
  }
  recordFeedback(s, events);
  conclude(s);
  return events;
}

// Shared with the LAN server, including default formations and terrain checks.
function validateFormation(level, seat, roster, placement) {
  if (
    !Array.isArray(roster) ||
    !roster.length ||
    roster.length > 4 ||
    !roster.every((kind) => playableUnits.includes(kind)) ||
    rosterCost(roster) > BUDGET
  )
    return null;
  const lineups = [[], []];
  const positions = [null, null];
  lineups[seat] = roster;
  positions[seat] = placement;
  const preview = makeGame(level, true, lineups, 0, positions);
  const resolved = troops(preview, seat).map((u) => u.p);
  if (
    placement !== null &&
    (!Array.isArray(placement) ||
      placement.length !== resolved.length ||
      resolved.some((p, i) => p !== placement[i]))
  )
    return null;
  return resolved;
}
if (typeof module !== "undefined") module.exports = { validateFormation, GUN_RANGE, DEPLOY_RANGE };
