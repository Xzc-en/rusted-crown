# Build

## Native core

Use Visual Studio 2022 with C++17 or a C++17 compiler:

```bat
cmake -S . -B build-native -G "Visual Studio 17 2022"
cmake --build build-native --config Release
ctest --test-dir build-native -C Release --output-on-failure
```

Windows scripts are also provided in `build_native.bat` and `build_wasm.bat`. PowerShell equivalents are in `tools/scripts/`.
