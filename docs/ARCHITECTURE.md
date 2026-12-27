# Architecture

The page remains a browser application. `game/index.html` owns DOM rendering, Canvas drawing, animation, audio, input, online messages, and browser storage.

The C++ core lives in `game/core/` and owns board coordinates, movement costs, shot-line rules, attack damage, shield absorption, and damage state. `game/core/include/rusted_crown` exposes module headers and `game/core/src` contains native implementations and the C export API.
