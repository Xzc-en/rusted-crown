# Game assets and attributions

The current desktop source uses the 42 embedded resources extracted into `assets/`; the same resources are mapped by `js/00_pack.js`. The standalone browser and mobile editions embed their resources for offline use. Attribution is stated in the game credits and the final slide of the presentation.

## Images (26 files)

`archer0.png`, `archer1.png`, `castle0.png`, `castle1.png`, `chest.png`, `cliff.png`, `coin.png`, `crown.png`, `dawn.png`, `gemRed.png`, `guard0.png`, `guard1.png`, `gun0.png`, `gun1.png`, `helmet.png`, `hill.png`, `ice.png` (SVG data is stored as `ice.svg` in the modular source), `potionRed.png`, `scroll.png`, `shield.png`, `sword.png`, `tent0.png`, `tent1.png`, `tome.png`, `valley.png`, `winter.png`.

- **Landscapes:** CraftPix.net, [Nature Landscape Pixel Background](https://opengameart.org/content/nature-landscape-pixel-background) and [Snowy Summits](https://opengameart.org/content/snowy-summits-pixel-art-winter-background), under [OGA-BY 3.0](https://opengameart.org/content/oga-by-30-faq). Used for chapter backgrounds; recolored, cropped, and recomposited. The project attribution is by asset pack, not a per-file provenance map.
- **Icons and unit/building art:** Ravenmore, [Fantasy Icon Pack](https://opengameart.org/content/fantasy-icon-pack-by-ravenmore-0), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Used for game pieces, terrain, skills, and UI icons; displayed at proportional sizes.

The `rider`, `medic`, `boss`, `ram`, and `gate` variants are composed from base art by the game code; they are not separately downloaded image files.

## Music (2 files)

- `bard.mp3` — RandomMind, [The Bard’s Tale](https://opengameart.org/content/medieval-the-bards-tale).
- `march.mp3` — Eldritch Grim, [Epic March Loop](https://opengameart.org/content/epic-march-loop).

Both tracks are attributed as [CC0](https://creativecommons.org/publicdomain/zero/1.0/) in the project credits and were converted to the included audio format.

## Sound effects (12 files)

`bow.wav`, `cannon.wav`, `choose.wav`, `fail.wav`, `hurt.wav`, `smash.wav`, `step.wav`, `sword.wav`, `tap.wav`, `treasure.wav`, `warn.wav`, `win.wav`.

Source: SubspaceAudio, [512 Sound Effects](https://opengameart.org/content/512-sound-effects-8-bit-style), attributed as [CC0](https://creativecommons.org/publicdomain/zero/1.0/); converted to the included audio format.

## Fonts and license texts

- `brush.woff2` — Ma Shan Zheng; [project source](https://github.com/googlefonts/mashanzheng).
- `cinzel.ttf` — Cinzel; [project source](https://github.com/NDISCOVER/Cinzel).
- Both fonts are distributed under [SIL Open Font License 1.1](https://openfontlicense.org/). License texts are included in `OFL-LICENSES.txt`, `brush-OFL.txt`, and `cinzel-OFL.txt`.

## Additional retained files

`icon.png`, `landscape.png`, and the prior `ice.png` are retained from an earlier asset bundle; the current modular source maps the packed freeze icon to `assets/ice.svg`. `ice.svg` is included in the current 42-resource source set.
