# 锈铁王冠 · The Rusted Crown

CS101A(H) 2025 Fall final project by the eighth group (赵嘉萱、许子宸): a 10×8 turn-based strategy game with a seven-chapter campaign, local multiplayer, LAN matches, and a C++/WebAssembly balance engine.

## Play the game

- **Browser, standalone:** open [`dist/锈铁王冠.html`](dist/锈铁王冠.html), or download the [browser ZIP](https://github.com/Xzc-en/rusted-crown/releases/download/v1.0.0/Rusted-Crown-v1.0.0.zip). This one-file edition embeds its assets.
- **Browser, modular source:** run `node server.js` and open the local address it prints; the root `index.html` loads the separate CSS, JavaScript, and resource files.
- **Mobile browser:** open [`game/锈铁王冠-手机版.html`](game/锈铁王冠-手机版.html) or download it from the [mobile release](https://github.com/Xzc-en/rusted-crown/releases/tag/mobile-v1.0.0); this is a self-contained mobile web page, not an APK or iOS app.
- **Dynamic game demo:** [`dist/锈铁王冠_游戏大全_动态演示版.html`](dist/锈铁王冠_游戏大全_动态演示版.html).
- **Desktop packages:** existing Windows, macOS, and Linux ZIPs are in [GitHub Releases](https://github.com/Xzc-en/rusted-crown/releases). Those packages are versioned separately; this source refresh does not rebuild the desktop ZIPs.

The LAN server requires Node.js 18 or newer and has no third-party runtime dependencies. Start it with `node server.js`; use the computer’s LAN address on the other device. LAN play requires HTTP rather than opening the page via `file://`.

Run `npm run check` to check the server and JavaScript files.

## Repository contents

| Path | Contents |
|---|---|
| `index.html` | Modular browser-game source entry. |
| `css/style.css` | Game layout and styles. |
| `js/00_pack.js` | Resource path map and embedded font-license text. |
| `js/01_core.js` | WebAssembly engine payload and JavaScript binding. |
| `js/02_ai.js` | AI decision and action ranking. |
| `js/03_render.js` | Canvas board, sprites, and rendering. |
| `js/04_ui.js` | Menus, controls, campaign flow, and UI. |
| `assets/` | Extracted images, audio, fonts, and license texts. |
| `game/` | Self-contained mobile edition. |
| `dist/` | Standalone desktop-browser edition and dynamic demo. |
| `core/`, `bridge/`, `CMakeLists.txt` | Native C++/WebAssembly core, bridge, build definitions, and tests. The native core is maintained separately from the engine payload embedded in the current standalone edition. |
| `server.js`, `tools/` | LAN/static server and validation/build helpers. |
| `docs/` | Gameplay, build notes, self-test records, source-code map, algorithm explainer, final presentation, and speech script. |
| `poster/` | Printable A1 poster HTML and image. |
| `ASSETS.md` | File-by-file asset inventory and source/license attributions. |

## Final-project materials

- Final presentation: [`docs/presentation/8-赵嘉萱-许子宸.pptx`](docs/presentation/8-赵嘉萱-许子宸.pptx)
- Presentation speech: [`docs/presentation/锈铁王冠_期末汇报_演讲稿.docx`](docs/presentation/锈铁王冠_期末汇报_演讲稿.docx)
- A1 poster: [`poster/A1_Poster.html`](poster/A1_Poster.html) and [`poster/锈铁王冠-第八组poster.jpg`](poster/锈铁王冠-第八组poster.jpg). Print at A1 size (594 × 841 mm), 100% scale, no margins, with background graphics enabled.
- Algorithm explainer: [`docs/锈铁王冠_算法通俗详解.html`](docs/锈铁王冠_算法通俗详解.html).
- Game self-test notes: [`docs/关卡自测记录.md`](docs/关卡自测记录.md).

## Asset credits

Attributions and the complete list of bundled images, tracks, sound effects, fonts, and licenses are in [`ASSETS.md`](ASSETS.md) and the in-game “制作与素材” screen. Backgrounds are credited to CraftPix.net / OpenGameArt; the icon pack to Ravenmore; music to RandomMind and Eldritch Grim; sound effects to SubspaceAudio; fonts to the Ma Shan Zheng and Cinzel projects. License texts are retained alongside the font files.

