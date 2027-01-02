# 锈铁王冠

《锈铁王冠》是第八组的回合制策略游戏。游戏采用 **10×8 格棋盘**，包含七章单人战役、双人对战、局域网联机，以及独立的桌面浏览器版和手机版网页。

## 下载与游玩

- **桌面安装包：**前往 [GitHub Releases 发布页](https://github.com/Xzc-en/rusted-crown/releases)，下载对应 Windows、macOS 或 Linux 的桌面 ZIP。当前桌面版为 Latest。
- **单文件桌面浏览器版：**下载[桌面浏览器 ZIP](https://github.com/Xzc-en/rusted-crown/releases/download/v1.0.0/Rusted-Crown-v1.0.0.zip)，解压后打开其中的 `Rusted-Crown.html`。也可以直接打开 [`dist/锈铁王冠.html`](dist/锈铁王冠.html)。此版本是可离线打开的网页游戏，不是原生桌面安装程序。
- **手机版：**打开 [`game/锈铁王冠-手机版.html`](game/锈铁王冠-手机版.html)，或从[手机版发布页](https://github.com/Xzc-en/rusted-crown/releases/tag/mobile-v1.0.0)下载。它是适配手机浏览器的单文件网页，不是 Android APK 或 iOS 应用。
- **模块化源码版：**在项目根目录运行 `node server.js`，然后用浏览器打开终端显示的本地地址。
- **动态演示：**打开 [`dist/锈铁王冠_游戏大全_动态演示版.html`](dist/锈铁王冠_游戏大全_动态演示版.html)。

### 局域网联机

需要安装 **Node.js 18 或更高版本**。在项目根目录运行 `node server.js`，让另一台设备通过主机显示的局域网地址访问游戏。局域网联机需要通过 HTTP 访问；不能用 `file://` 方式连接。服务器不需要额外的运行时依赖。

## 主要玩法规则

1. **棋盘与回合：**战场为 10 列、8 行的方格地图。双方轮流行动，每回合有 30 秒行动时间；开场引导阅读期间会暂停倒计时。
2. **移动与攻击：**选择己方单位后，按照界面提示选择可移动格、攻击目标或技能目标。单位属性、地形和射程会影响行动结果；行动结束后由对方继续。
3. **兵种与编队：**主要兵种包括剑士、弓箭手、攻城炮、骑兵和治疗师。联机编队须选择 1–4 名单位，费用总计不超过 100 金：剑士 20 金、弓箭手 30 金、攻城炮 40 金、骑兵 40 金、治疗师 30 金。不同兵种在射程、伤害、攻城或支援能力上各有特点。
4. **地形：**河流格移动需要 2 点移动力；进入岩浆格会受到额外伤害；悬崖会阻挡移动和直线射击。注意规划路线并利用地形。
5. **胜负目标：**单人战役有七章，具体目标随关卡变化，需要攻击或防守指定目标；对战模式根据存活部队和据点评分。请以当前关卡的目标提示和结算结果为准。
6. **技能与技能盒：**战场中的技能盒可提供战斗技能；技能效果包括攻击、治疗、增益、防护、修复、冻结等，使用前确认目标与效果。
7. **联机规则：**联机房间会校验编队费用、单位数量和站位。房主选择关卡并开始对局，服务器转发动作并同步权威战局状态；掉线后可在规定时间内重连恢复。

## 项目文件

| 路径 | 内容 |
|---|---|
| `index.html` | 模块化浏览器游戏入口。 |
| `css/style.css` | 页面样式与布局。 |
| `js/00_pack.js` | 游戏资源映射与字体许可文本。 |
| `js/01_core.js` | 游戏规则引擎、WebAssembly 数据及 JavaScript 接口。 |
| `js/02_ai.js` | 电脑对手的行动评分与选择。 |
| `js/03_render.js` | 棋盘、角色和画面绘制。 |
| `js/04_ui.js` | 菜单、操作输入、战役流程和界面事件。 |
| `assets/` | 游戏图片、音频、字体和许可文件。 |
| `game/` | 手机版单文件游戏。 |
| `dist/` | 桌面浏览器单文件版与动态演示。 |
| `core/`、`bridge/` | 独立维护的 C++/WebAssembly 核心、桥接代码和测试。该原生核心与浏览器单文件版内嵌的 WebAssembly 数据并非同一个可直接重建的版本。 |
| `server.js`、`tools/` | 局域网/静态服务器和检查工具。 |
| `docs/` | 玩法、架构、构建、自测记录、源码说明、算法讲解、汇报演示文稿和演讲稿。 |
| `poster/` | A1 展示海报网页及图片。 |
| `ASSETS.md` | 素材清单、来源及许可说明。 |

## 本地检查

运行 `npm run check`，检查服务器与前端 JavaScript 文件的语法。运行 `npm run test:core` 可编译并执行原生 C++ 核心测试。

## 构建与运行环境

- 浏览器版本：使用支持现代 JavaScript、Canvas 2D 和 WebSocket 的桌面或移动浏览器。
- 本地服务器：Node.js 18 或更高版本；服务器无第三方运行时依赖。
- 原生 C++：C++17 编译器和 CMake 3.20 或更高版本。
- WebAssembly：配置 Emscripten SDK；浏览器模块不需要额外运行时库。

### 原生 C++ 与测试

Visual Studio 2022 的 CMake 工作流：

```bat
cmake -S . -B build-native -G "Visual Studio 17 2022"
cmake --build build-native --config Release
ctest --test-dir build-native -C Release --output-on-failure
```

项目内已提供 Windows 原生入口：

```bat
build_native.bat
```

### WebAssembly

先安装并激活 Emscripten SDK，再运行：

```bat
build_wasm.bat
```

产物为 `core/rusted-core.js` 和 `core/rusted-core.wasm`。若未生成或加载失败，页面会回退到桥接中的 JavaScript 规则实现。

PowerShell 工作流位于 `tools/scripts/build-native.ps1`、`tools/scripts/build-wasm.ps1` 和 `tools/scripts/serve.ps1`。

## 使用提示

- 首次试玩可选择「本机账号」，直接开放全部七章，无需依次解锁。
- 第一章可跟随金色引导或随时跳过；引导阅读时回合计时暂停。
- 优先留意河流、岩浆、山壁与技能盒对移动和射界的影响。
- 单人战役可使用悔棋；联机或同屏对战不以撤销保证权威局面为准。
- 联机演示应在局域网内启动 `node server.js`，双方通过主机地址进入，不建议直接双击 HTML 建立联机。

## 汇报与展示材料

- 期末汇报：[演示文稿](docs/presentation/8-赵嘉萱-许子宸.pptx)和[演讲稿](docs/presentation/锈铁王冠_期末汇报_演讲稿.docx)
- A1 海报：[`poster/A1_Poster.html`](poster/A1_Poster.html) 和 [`poster/锈铁王冠-第八组poster.jpg`](poster/锈铁王冠-第八组poster.jpg)。打印时选择 A1 纸张、100% 缩放、无边距，并启用背景图形。
- 算法通俗讲解：[`docs/锈铁王冠_算法通俗详解.html`](docs/锈铁王冠_算法通俗详解.html)
- 关卡自测记录：[`docs/关卡自测记录.md`](docs/关卡自测记录.md)

## 素材来源与许可

素材来源、授权和文件清单见 [`ASSETS.md`](ASSETS.md) 及游戏内“制作与素材”页面。随字体保留相应许可文件。请在转载或二次分发时遵循各素材原有许可。