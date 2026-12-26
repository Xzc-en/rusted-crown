# Asset manifest

The supplied `assets.zip` has been extracted to `assets/`. All 42 filenames embedded in `index.html` as `window.PACK` entries have matching files in that directory. The archive also included `ice.svg`, which is preserved but is not referenced by the current page.

## PNG files

| File | Use |
|---|---|
| `assets/archer0.png`, `assets/archer1.png` | Base archer art used by the generated unit sprites |
| `assets/castle0.png`, `assets/castle1.png` | Castle/building art and the siege-unit icon |
| `assets/chest.png` | Skill-box art |
| `assets/cliff.png` | Cliff/terrain art |
| `assets/coin.png` | Currency icon |
| `assets/crown.png` | Crown/logo and boss icon |
| `assets/dawn.png` | Chapter backdrop |
| `assets/gemRed.png` | Skill icon |
| `assets/guard0.png`, `assets/guard1.png` | Base guard art; also used as the base for several generated unit sprites |
| `assets/gun0.png`, `assets/gun1.png` | Base siege-gun art |
| `assets/helmet.png` | Unit/UI icon |
| `assets/hill.png` | Included in the embedded pack; not referenced elsewhere in the current HTML |
| `assets/ice.png` | Freeze-skill icon |
| `assets/potionRed.png` | Healing icon |
| `assets/scroll.png` | Guide icon |
| `assets/shield.png` | Guard/defense icon |
| `assets/sword.png` | Attack icon |
| `assets/tent0.png`, `assets/tent1.png` | Camp art |
| `assets/tome.png` | Guide icon |
| `assets/valley.png` | Chapter backdrop |
| `assets/winter.png` | Winter chapter backdrop |

### Generated unit sprites

`guard`, `archer`, `gun`, `rider`, `medic`, `boss`, `ram`, and `gate` variants are assembled as SVG data URLs by the HTML. They are not separate PNG filenames to provide; the generated SVGs refer to the base art listed above.

## Required audio files

### Music

- `assets/bard.mp3` — menu/overworld track
- `assets/march.mp3` — battle track

### Sound effects

- `assets/bow.wav`
- `assets/cannon.wav`
- `assets/choose.wav`
- `assets/fail.wav`
- `assets/hurt.wav`
- `assets/smash.wav`
- `assets/step.wav`
- `assets/sword.wav`
- `assets/tap.wav`
- `assets/treasure.wav`
- `assets/warn.wav`
- `assets/win.wav`

The audio loader builds these paths from the track/effect keys referenced in the source.

## Other supplied files

- `assets/brush.woff2` and `assets/cinzel.ttf` — standalone font files; the page also embeds these fonts directly in its CSS.
- `assets/ice.svg` — supplemental vector asset included in the archive; the current HTML does not reference it.
