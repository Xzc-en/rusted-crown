# Game assets

All loose game resources live in `game/assets/`. The desktop browser game loads them through `game/js/00_pack.js`; the single-file releases embed the resources directly. The mobile page also embeds its images, fonts, and sounds.

## Images

| Files | Use |
|---|---|
| `archer0.png`, `archer1.png` | Base archer art used by generated unit sprites |
| `castle0.png`, `castle1.png` | Castle/building art and siege-unit icon |
| `chest.png`, `cliff.png`, `coin.png`, `crown.png` | Skill box, terrain, currency, and logo/boss icon |
| `dawn.png`, `valley.png`, `winter.png` | Chapter backdrops |
| `gemRed.png`, `ice.png`, `potionRed.png`, `scroll.png`, `shield.png`, `sword.png`, `tome.png`, `helmet.png` | Skill, unit, attack, defense, and guide icons |
| `guard0.png`, `guard1.png`, `gun0.png`, `gun1.png`, `tent0.png`, `tent1.png` | Base unit and camp art |
| `hill.png`, `ice.svg` | Supplemental assets not currently referenced by the desktop game |

The `rider`, `medic`, `boss`, `ram`, and `gate` unit sprites are assembled as SVG data URLs from the base art; they do not need separate image files.

## Audio

- Music: `bard.mp3` (menu), `march.mp3` (battle).
- Effects: `bow.wav`, `cannon.wav`, `choose.wav`, `fail.wav`, `hurt.wav`, `smash.wav`, `step.wav`, `sword.wav`, `tap.wav`, `treasure.wav`, `warn.wav`, and `win.wav`.

## Fonts and licenses

- `brush.woff2` and `cinzel.ttf` are the standalone font files. The game also embeds the fonts in its CSS.
- `OFL-LICENSES.txt`, `brush-OFL.txt`, and `cinzel-OFL.txt` contain the font license texts.
