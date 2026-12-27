# Build

## Native core

Use Visual Studio 2022 with C++17 or a C++17 compiler:

```bat
cmake -S . -B build-native -G "Visual Studio 17 2022"
cmake --build build-native --config Release
ctest --test-dir build-native -C Release --output-on-failure
```

PowerShell and batch build scripts are provided in `tools/scripts/`.
