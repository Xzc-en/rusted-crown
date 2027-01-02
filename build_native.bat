@echo off
setlocal
set ROOT=%~dp0
where g++ >nul 2>nul
if errorlevel 1 (
  if exist "D:\msys64\ucrt64\bin\g++.exe" set "CXX=D:\msys64\ucrt64\bin\g++.exe"
)
if not defined CXX set "CXX=g++"
"%CXX%" -std=c++17 -Wall -Wextra -pedantic -I"%ROOT%core\include" ^
  "%ROOT%core\src\board.cpp" ^
  "%ROOT%core\src\combat.cpp" ^
  "%ROOT%core\tests\test_runner.cpp" ^
  "%ROOT%core\tests\test_constants.cpp" ^
  "%ROOT%core\tests\test_board_distance.cpp" ^
  "%ROOT%core\tests\test_board_bounds.cpp" ^
  "%ROOT%core\tests\test_entry_cost.cpp" ^
  "%ROOT%core\tests\test_shot_guard.cpp" ^
  "%ROOT%core\tests\test_shot_archer.cpp" ^
  "%ROOT%core\tests\test_shot_gun.cpp" ^
  "%ROOT%core\tests\test_shot_rider.cpp" ^
  "%ROOT%core\tests\test_shot_medic.cpp" ^
  "%ROOT%core\tests\test_shot_boss.cpp" ^
  "%ROOT%core\tests\test_damage_archer.cpp" ^
  "%ROOT%core\tests\test_damage_gun.cpp" ^
  "%ROOT%core\tests\test_rider_charge.cpp" ^
  "%ROOT%core\tests\test_boss_rage.cpp" ^
  "%ROOT%core\tests\test_shield.cpp" ^
  -o "%ROOT%core\tests\test_core.exe"
if errorlevel 1 exit /b 1
"%ROOT%core\tests\test_core.exe"
