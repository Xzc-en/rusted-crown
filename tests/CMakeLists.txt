add_executable(rusted_crown_tests
    test_runner.cpp
    test_constants.cpp
    test_board_distance.cpp
    test_board_bounds.cpp
    test_entry_cost.cpp
    test_shot_guard.cpp
    test_shot_archer.cpp
    test_shot_gun.cpp
    test_shot_rider.cpp
    test_shot_medic.cpp
    test_shot_boss.cpp
    test_damage_archer.cpp
    test_damage_gun.cpp
    test_rider_charge.cpp
    test_boss_rage.cpp
    test_shield.cpp
)
target_include_directories(rusted_crown_tests PRIVATE
    ${CMAKE_CURRENT_SOURCE_DIR}
    ${CMAKE_CURRENT_SOURCE_DIR}/../include
)
target_link_libraries(rusted_crown_tests PRIVATE rusted_crown_core)
add_test(NAME rusted_crown_tests COMMAND rusted_crown_tests)
