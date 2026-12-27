cmake_minimum_required(VERSION 3.20)
project(RustedCrownCore LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_library(rusted_crown_core
    game/core/src/board.cpp
    game/core/src/combat.cpp
)
target_include_directories(rusted_crown_core PUBLIC
    ${CMAKE_CURRENT_SOURCE_DIR}/game/core/include
)

enable_testing()
add_subdirectory(game/core/tests)

if(EMSCRIPTEN)
    add_executable(rusted-crown-core game/core/src/wasm_api.cpp)
    target_link_libraries(rusted-crown-core PRIVATE rusted_crown_core)
    target_link_options(rusted-crown-core PRIVATE
        "SHELL:-s WASM=1"
        "SHELL:-s MODULARIZE=1"
        "SHELL:-s EXPORT_NAME='createRustedCore'"
        "SHELL:-s EXPORTED_FUNCTIONS=['_rc_distance','_rc_on_board','_rc_entry_cost','_rc_is_in_shot_line','_rc_attack_damage','_rc_remaining_hp','_rc_remaining_shield','_rc_absorbed','_rc_dealt']"
        "SHELL:-s EXPORTED_RUNTIME_METHODS=['cwrap']"
        "SHELL:-s ENVIRONMENT=web"
    )
    set_target_properties(rusted-crown-core PROPERTIES
        OUTPUT_NAME "rusted-core"
        SUFFIX ".js"
        RUNTIME_OUTPUT_DIRECTORY "${CMAKE_CURRENT_SOURCE_DIR}/game/core"
    )
endif()
