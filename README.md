# 锈铁王冠 · The Rusted Crown

## 游戏简介

《锈铁王冠》是一款浏览器回合制策略战棋游戏。玩家部署剑士、弓箭手、攻城炮、骑兵、治疗师等兵种，在草地、河流、岩浆、山壁和技能盒组成的棋盘上移动、攻击、使用技能并争夺大本营。

## 完整交付包

仓库保留了原始的单文件网页与拆分版交付内容。完整交付资料位于 [`delivery/`](delivery/)：

- `delivery/index.html`、`css/` 和 `js/`：拆分源码版页面
- `delivery/dist/锈铁王冠.html`：可直接双击运行的单文件发行版
- `delivery/server.js`：零第三方依赖的 HTTP 静态托管与 WebSocket 局域网联机服务器
- `delivery/assets/`：图片、音频、字体、图标、背景和字体许可
- `delivery/poster/A1_Poster.html`：A1 展示海报
- `delivery/docs/`：关卡自测记录与期末汇报 PPT
- `delivery/tools/check.js`：Node.js 前端与服务器语法检查
- 根页面 `index.html` 与 `delivery/dist/锈铁王冠.html` 已更新为交付附件中的「C++ 平衡版」单文件游戏

交付包说明、联机协议、素材来源、课程知识点与验证记录见 [`delivery/README.md`](delivery/README.md)。

## 操作与目标

- 点击蓝方单位，再点击绿色移动格、红色攻击目标或技能目标。
- 战役目标是攻破敌方大本营、完成关卡回合目标或维持我方据点。
- 双人对战结算大本营、营地、军队生命和存活兵力。
- 技能卡提供火攻、治疗、强化、支援、弃暗投明、护盾、维修、冰冻和烈焰轰击。
- 右上角可查看作战指南、调整音量或退出本局。

## 游戏机制与关卡

- 7 个战役关卡，包含首领狂暴、破城锤护送、暴雪、风暴和技能盒机制。
- 河流每格移动耗费 2 点行动，攻城炮不能进入河流。
- 剑士近战肉盾，弓箭手直线远程，攻城炮圆形抛射，骑兵冲锋，治疗师移动后续航。
- 暴雪、风暴和回合计时由现有页面逻辑驱动；C++ 核心负责可复用规则计算。

## 项目结构

```text
index.html              浏览器页面、Canvas、动画、输入和游戏流程
assets/                 图片、音频、字体和其他现有资源
ASSETS.md               资源清单与用途
bridge/                 JavaScript 与 C++/WASM 核心桥接
core/                   已生成的 WASM、glue 和兼容核心实现
include/rusted_crown/    C++ 公共头文件
src/                    可编译的棋盘、战斗和 WASM 导出实现
tests/                  CMake/CTest 原生测试与测试入口
docs/                   架构、构建、玩法和模块说明
config/                 原生、WASM 和项目配置
scripts/                原生构建、WASM 构建和本地服务器脚本
delivery/               完整拆分版、发行版、联机服务器、海报和汇报资料
CMakeLists.txt          CMake 主构建入口
build_native.bat        Windows 原生测试入口
build_wasm.bat          Windows Emscripten 构建入口
```

## 编译运行环境

- 现代桌面浏览器；直接打开或通过本地 HTTP 服务运行。
- 原生核心：CMake 3.20+、C++17 编译器。
- WASM：Emscripten SDK，必须提供浏览器可加载的 `core/rusted-core.wasm`。
- Visual Studio 2022 可使用下列 CMake 工作流。

## CMake 与 Visual Studio 2022

```bat
cmake -S . -B build-native -G "Visual Studio 17 2022"
cmake --build build-native --config Release
ctest --test-dir build-native -C Release --output-on-failure
```

PowerShell：

```powershell
.\scripts\build-native.ps1
```

## 启动步骤与提示

1. 在仓库根目录运行 `python -m http.server 8000`。
2. 浏览器访问 `http://localhost:8000/`。
3. 没有预编译 WASM 时运行 `build_wasm.bat`；也可先运行原生测试验证核心。
4. 页面加载失败时会使用 JavaScript 备用规则，不删除原有网页体验。
5. 联机拆分版服务器位于 `delivery/server.js`；在该目录运行 `npm start` 后通过终端显示的地址进入。

原生测试入口：

```bat
build_native.bat
```

WASM 构建入口：

```bat
build_wasm.bat
```

详细说明见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)、[docs/BUILD.md](docs/BUILD.md)、[docs/GAMEPLAY.md](docs/GAMEPLAY.md) 和 [docs/TESTING.md](docs/TESTING.md)。
