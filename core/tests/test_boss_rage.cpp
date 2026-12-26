#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_boss_rage() {
    assert(rusted_crown::attackDamage(5, false, 0, 0, false) == 2);
    assert(rusted_crown::attackDamage(5, false, 0, 0, true) == 3);
}
