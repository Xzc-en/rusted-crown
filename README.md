# 锈铁王冠 · The Rusted Crown

CS101A(H) 2025Fall Final Project —— 一款基于原生 HTML / CSS / JavaScript 的 **10×8 回合制战棋游戏**，附带 C++ 平衡版、零依赖 WebSocket 局域网联机服务器与完整交付资料。

> 第八组 · 赵嘉萱、许子宸

## 1. 快速开始

### 单机游玩（双击即玩）

直接双击 `dist/锈铁王冠.html`（单文件发行版，全部素材与字体已内嵌），无需安装任何依赖。

也可以从源码目录运行：打开 `server.js` 提供的本地地址（见下文），或直接以浏览器打开 `index.html`（此时联机按钮会提示需要启动服务器）。

### 桌面便携版（Windows / macOS / Linux）

从 [GitHub Releases](https://github.com/Xzc-en/rusted-crown/releases/tag/desktop-v1.0.0) 下载对应系统的 `Rusted-Crown-*.zip`，解压后直接启动程序，无需打开浏览器或运行安装向导。包内包含桌面运行时；界面沿用现有游戏，游戏本身无需联网。首次运行时，系统可能提示该应用尚未签名。

桌面包提供 Windows x64、macOS Universal 和 Linux x64；局域网联机仍需单独启动项目中的 `server.js`，该服务器不包含在便携包内。

### 手机版（手机浏览器）

打开仓库根目录的 `锈铁王冠-手机版.html`，这是针对触屏与手机屏幕优化的版本，字体、图片、音效均内嵌在 HTML 中。手机访问时，在电脑上启动 `node server.js`，并用手机浏览器打开启动信息中显示的电脑局域网地址，再访问 `/锈铁王冠-手机版.html`。手机端支持单人战役和同屏对战，不提供局域网联机入口；这是一份手机网页，不是 APK 或 iOS 安装包。

### 联机对战（局域网两人）

需要 Node.js >= 18，**无需 `npm install`**（服务器零第三方依赖）：

```bash
node server.js
# 或自定义端口
PORT=9000 node server.js
```

终端会打印可访问地址，例如：

```
《锈铁王冠》服务器已启动
  http://127.0.0.1:8080
  http://192.168.1.23:8080
```

1. 房主启动服务器，用浏览器打开上述任一地址，点击「联机对战 → 创建对战房间」，获得四位房间码。
2. 另一台电脑连入同一局域网，打开房主的局域网地址，输入房间码加入。
3. 双方分别编队、布阵并准备；房主选择战场并「抛硬币」决定先手。
4. 房主客户端执行动作并广播权威棋盘状态；掉线或刷新后 120 秒内可凭会话令牌恢复战局。

> 注意：联机必须经 `http://` 访问，不能用 `file://` 直接打开 HTML（浏览器禁止 `file:` 页面建立 WebSocket 连接）。

### 校验脚本

```bash
npm run check     # 或 node tools/check.js，检查 server.js 与全部 js/*.js 语法
```

## 2. 目录结构

```
项目根目录/
├─ index.html                # C++ 平衡版单文件游戏入口
├─ css/style.css             # 全部界面样式（字体与背景图引用 assets/）
├─ js/
│  ├─ 00_pack.js             # window.PACK 资源路径映射 + window.OFL 字体授权全文
│  ├─ 01_core.js             # 常量、七章关卡数据、局面状态机、Dijkstra/BFS、commit 结算
│  ├─ 02_ai.js               # Top-24 有界插入排序 + 加权随机 AI 决策
│  ├─ 03_render.js           # Canvas 棋盘、单位/地形绘制、路径与动画插值
│  └─ 04_ui.js               # 菜单、编队布阵、开场引导、排行榜、联机客户端、音效与主控循环
├─ assets/                   # 游戏资源、字体、背景、icon 与 OFL 授权文本
├─ server.js                 # 零依赖 HTTP 静态托管 + WebSocket 房间服务器
├─ tools/check.js            # 跨平台语法检查脚本
├─ package.json              # npm start / npm run check
├─ dist/锈铁王冠.html         # C++ 平衡版单文件发行版（双击可玩）
├─ poster/A1_Poster.html     # A1 竖版展示海报（浏览器打印为 A1 PDF）
├─ core/                     # C++ 核心、WASM、构建配置与核心测试
├─ docs/                     # 关卡自测记录、汇报与说明材料
└─ CMakeLists.txt             # 原生 C++ 测试与模块构建入口
```

## 3. 玩法概要

- **模式**：单人七章战役（剧情解锁）、同屏双人轮流对战、局域网 WebSocket 联机、本地多账号排行榜。
- **胜负**：在限定回合内击毁敌方大本营或全歼敌军获胜；回合耗尽按战绩结算。
- **兵种**：剑士（肉盾）、弓箭手（直线远程）、攻城炮（圆形抛射、拆建筑、禁入河流）、骑兵（冲锋加伤）、治疗师（移动后治疗），另有关卡首领「铁冠统帅」与护送目标「破城锤」。
- **技能牌**：火攻、治疗、强化、支援、弃暗投明、护盾、战地维修、冰冻、烈焰轰击，共 9 种，通过开局手牌与地图技能盒获得。
- **地形**：草地、河流（耗 2 移动力、炮禁行）、山壁（阻挡通行与直线射击）、岩浆（进入损失 2 生命）、技能盒。
- **关卡特色**：镜像对称地图、周期性增援波次、随机宝箱、末段回合风暴、Boss 半血狂暴、双层城门保护、破城锤护送。
- **容错与引导**：第一章 10 步金色光圈开场引导（阅读时暂停计时，可跳过或重看）、单人战役最多 20 步悔棋（工具栏「↶」/ 暂停菜单 / `Ctrl+Z`）、「帮助」面板、进度与成绩本地存档；「本机账号」下全部七关直接开放，不计入排行榜，便于展示与试玩。

## 4. 与数据结构 H 课程知识的对应

| 知识点 | 游戏内实现 |
|---|---|
| 哈希表 / 双索引 | `s.pieces`（id → 棋子）与 `s.spaces`（格号 → id）互补维护，O(1) 查询占位与 2×2 大本营多格映射 |
| 图与加权最短路 | 80 格隐式 4-邻域图，河流边权 2；`MinHeap` + Dijkstra（`reachable`）计算可达域与移动路径 |
| 二叉堆 / 优先队列 | `class MinHeap` 原地 hole 下沉/上浮，O(log V) 取最小代价格 |
| 栈与路径回溯 | `trace(paths, p)` 用 push + reverse 还原路径，供移动预览与动画插值 |
| 插入排序 | `rankActions.consider` 维护有界 Top-24 动作表，O(24) 插入并剪枝 |
| 算法分析 | 固定 |V|=80、每方 ≤4 初始单位，有界候选集保证每帧与 0.38 秒 AI 决策延迟可控 |
| 有限状态机 / 不变式 | 全部操作经 `options()` / `skillOptions()` 枚举后由 `commit()` 统一校验结算，UI 与 AI 共用入口 |
| 键值存储 / 序列化 | `localStorage` 分玩家存档与成绩迁移；联机 `packGame` / `unpackGame` 序列化同步局面 |

## 5. 联机协议（server.js）

服务器只做房间管理与权威转发，不解析棋局规则：

| 客户端 → 服务器 | 服务器处理 |
|---|---|
| `create` / `join` / `reconnect` | 分配四位房间码与会话令牌、校验房间状态、恢复 120 秒内战局 |
| `formation` / `ready` | 校验 1–4 兵种、总价 ≤100、站位不重叠；广播准备状态 |
| `level` / `flip` | 房主选关（0–4）；双方在线且准备后服务器 `crypto.randomInt(2)` 抛硬币 |
| `action` / `end` | 客端动作转发给房主客户端执行，附 `from` 座位号 |
| `state` | 房主广播权威局面快照给客端，并缓存最新状态供重连恢复 |
| `leave` | 主动离开，通知对端并销毁房间 |

服务器 → 客户端：`created` / `joined` / `reconnected` / `formation` / `ready` / `level` / `flip` / `action` / `end` / `state` / `peerReconnected` / `peerLeft` / `peerTimeout` / `reconnectFailed` / `error`。
心跳每 30 秒发送 WebSocket Ping，60 秒无响应视为掉线并开始 120 秒重连倒计时。

## 6. 素材来源与许可

| 类别 | 来源 | 许可 | 处理 |
|---|---|---|---|
| 远景 | CraftPix.net：Nature Landscape Pixel Background / Snowy Summits（OpenGameArt） | OGA-BY 3.0 | 调色、裁剪与重新合成 |
| 图标 | Ravenmore：Fantasy Icon Pack（ravenmore.itch.io / OpenGameArt） | CC BY 3.0 | 按比例缩放 |
| 配乐 | RandomMind "The Bard's Tale"；Eldritch Grim "Epic March Loop"（OpenGameArt） | CC0 | 转换音频格式 |
| 音效 | SubspaceAudio：512 Sound Effects（OpenGameArt） | CC0 | 转换音频格式 |
| 字体 | Ma Shan Zheng（中文子集）、Cinzel | SIL OFL 1.1 | 内嵌子集并附授权全文（`assets/OFL-LICENSES.txt`、`brush-OFL.txt`、`cinzel-OFL.txt`） |
| 代码 | 原生 HTML/CSS/JS，MinHeap、Dijkstra、BFS 与 AI 依课程教材自行实现 | 小组原创 | 无第三方前端运行库；联机服务器亦为零依赖 |

完整来源链接见游戏内「制作与素材」页及汇报 PPT 末页。

## 7. AI 使用说明

开发与汇报阶段使用 WorkBuddy（腾讯混元）辅助：搭建界面样板、补齐事件绑定、排查语法与边界错误、整理联机服务器与工程文档、核对素材许可与生成汇报材料。数据结构选型（双索引 Map、MinHeap + Dijkstra、有界 Top-24 评分表）、规则闭环（`commit()` 统一结算）、联机同步与来源合规均由组员逐段审阅、实机试玩并人工把关。

## 8. 验证记录

- `npm run check`：server.js 与 5 个前端脚本语法检查通过；拼接后无跨文件重复顶层声明。
- 联机协议端到端测试：静态托管、创建/加入房间、编队校验与准备、选关与随机先手、动作转发与权威状态同步、掉线可重连通知、120 秒内恢复战局与状态、主动离开——全部通过。
- 关卡连通性、数值一致性与现场试玩清单见 `docs/关卡自测记录.md`。
- A1 展示海报：`poster/A1_Poster.html`（594×841 mm 竖版）。用浏览器打开后「打印 → 纸张 A1、缩放 100%、边距无、勾选背景图形」即可输出 A1 PDF 或直接打印。
