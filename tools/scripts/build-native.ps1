$ErrorActionPreference = "Stop"
$root = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$buildDir = Join-Path $root "build-native"
New-Item -ItemType Directory -Force -Path $buildDir | Out-Null
Push-Location $buildDir
try {
    cmake $root -G "NMake Makefiles"
    cmake --build .
    ctest --output-on-failure
} finally {
    Pop-Location
}
