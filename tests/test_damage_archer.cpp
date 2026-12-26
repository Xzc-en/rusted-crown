#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_damage_archer() {
    assert(rusted_crown::attackDamage(1, false, 0, 0, false) == 3);
    assert(rusted_crown::attackDamage(1, true, 0, 0, false) == 1);
}
