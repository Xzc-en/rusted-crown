@echo off
setlocal
set "ROOT=%~dp0..\..\"
set "BUILD=%ROOT%build-native"
if not exist "%BUILD%" mkdir "%BUILD%"
where g++ >nul 2>nul
if errorlevel 1 (
  if exist "D:\msys64\ucrt64\bin\g++.exe" set "CXX=D:\msys64\ucrt64\bin\g++.exe"
)
if not defined CXX set "CXX=g++"
"%CXX%" -std=c++17 -Wall -Wextra -pedantic -I"%ROOT%game\core" "%ROOT%game\core\rusted_core.cpp" "%ROOT%game\core\test_core.cpp" -o "%BUILD%\rusted-core-tests.exe"
if errorlevel 1 exit /b 1
"%BUILD%\rusted-core-tests.exe"
