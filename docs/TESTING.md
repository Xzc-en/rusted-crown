# Testing

Native tests use CMake/CTest and cover board coordinates, bounds, terrain costs, unit shot ranges, damage traits, rider charge, boss rage, and shield absorption.

The same C++ implementation is compiled for WebAssembly; the browser bridge verifies module availability and otherwise uses its JavaScript fallback.
