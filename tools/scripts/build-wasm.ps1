$ErrorActionPreference = "Stop"
$root = Resolve-Path (Join-Path $PSScriptRoot "..\..")
& (Join-Path $env:EMSDK "emsdk_env.bat")
$buildDir = Join-Path $root "build-wasm"
New-Item -ItemType Directory -Force -Path $buildDir | Out-Null
Push-Location $buildDir
try {
    emcmake cmake $root -G "Ninja"
    cmake --build .
} finally {
    Pop-Location
}
