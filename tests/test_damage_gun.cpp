#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_damage_gun() {
    assert(rusted_crown::attackDamage(2, false, 0, 0, false) == 2);
    assert(rusted_crown::attackDamage(2, true, 0, 0, false) == 4);
}
