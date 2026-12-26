@echo off
setlocal
set ROOT=%~dp0
where g++ >nul 2>nul
if errorlevel 1 (
  if exist "D:\msys64\ucrt64\bin\g++.exe" set "CXX=D:\msys64\ucrt64\bin\g++.exe"
)
if not defined CXX set "CXX=g++"
"%CXX%" -std=c++17 -Wall -Wextra -pedantic -I"%ROOT%core" "%ROOT%core\rusted_core.cpp" "%ROOT%core\test_core.cpp" -o "%ROOT%core\test_core.exe"
if errorlevel 1 exit /b 1
"%ROOT%core\test_core.exe"
