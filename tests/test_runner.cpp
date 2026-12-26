#include "test_registry.hpp"

int main() {
    test_constants();
    test_board_distance();
    test_board_bounds();
    test_entry_cost();
    test_shot_guard();
    test_shot_archer();
    test_shot_gun();
    test_shot_rider();
    test_shot_medic();
    test_shot_boss();
    test_damage_archer();
    test_damage_gun();
    test_rider_charge();
    test_boss_rage();
    test_shield();
    return 0;
}
