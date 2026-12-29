# Game source code

The root `index.html` is the modular source edition generated from the supplied C++-balance desktop game. The self-contained editions are kept separately at `dist/锈铁王冠.html` and `game/锈铁王冠-手机版.html`.

| File | Contents |
|---|---|
| `index.html` | Game page structure and module loading order. |
| `css/style.css` | Extracted presentation and layout styles. |
| `js/00_pack.js` | Maps resource names to `assets/` and carries the embedded font-license text. |
| `js/01_core.js` | WebAssembly engine payload and JavaScript interface used by the game. |
| `js/02_ai.js` | AI action ranking and selection. |
| `js/03_render.js` | Board, sprites, and rendering. |
| `js/04_ui.js` | Menus, game flow, input, and interface event handling. |
| `assets/` | The 42 resource files used by the modular source, plus retained license/legacy files. |
| `core/` and `bridge/` | Separate native C++/WASM core project and bridge already present in the repository; these native sources are not claimed to be an exact rebuild of the WebAssembly payload embedded in `js/01_core.js`. |

Run `node server.js` from the repository root and open the printed local URL. `npm run check` checks JavaScript syntax. The files under `dist/` and the mobile HTML are self-contained and can also be opened directly.
