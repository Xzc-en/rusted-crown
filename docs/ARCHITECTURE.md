# Architecture

The page remains a browser application. `index.html` owns DOM rendering, Canvas drawing, animation, audio, input, online messages, and browser storage.

The C++ core owns board coordinates, movement costs, shot-line rules, attack damage, shield absorption, and damage state. `core/include/rusted_crown` exposes module headers, `core/src` contains native implementations and the C export API, and `core/tests` contains the native test suite.
