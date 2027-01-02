@echo off
setlocal
if not defined EMSDK if exist "D:\emsdk\emsdk_env.bat" set "EMSDK=D:\emsdk"
if defined EMSDK if exist "%EMSDK%\emsdk_env.bat" call "%EMSDK%\emsdk_env.bat" >nul
where emcc >nul 2>nul
if errorlevel 1 (
  echo emcc was not found. Install/configure Emscripten SDK, then rerun this script.
  exit /b 1
)
set ROOT=%~dp0
emcc -std=c++17 -O3 -I"%ROOT%core\include" ^
  "%ROOT%core\src\board.cpp" ^
  "%ROOT%core\src\combat.cpp" ^
  "%ROOT%core\src\wasm_api.cpp" ^
  -s WASM=1 ^
  -s MODULARIZE=1 ^
  -s "EXPORT_NAME='createRustedCore'" ^
  -s "EXPORTED_FUNCTIONS=['_rc_distance','_rc_on_board','_rc_entry_cost','_rc_is_in_shot_line','_rc_attack_damage','_rc_remaining_hp','_rc_remaining_shield','_rc_absorbed','_rc_dealt']" ^
  -s "EXPORTED_RUNTIME_METHODS=['cwrap']" ^
  -s ENVIRONMENT=web ^
  -o "%ROOT%core\rusted-core.js"
