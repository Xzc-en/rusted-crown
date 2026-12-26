$ErrorActionPreference = "Stop"
$buildDir = Join-Path $PSScriptRoot "..\build-native"
New-Item -ItemType Directory -Force -Path $buildDir | Out-Null
Push-Location $buildDir
try {
    cmake .. -G "NMake Makefiles"
    cmake --build .
    ctest --output-on-failure
} finally {
    Pop-Location
}
