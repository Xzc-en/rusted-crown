#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_rider_charge() {
    assert(rusted_crown::attackDamage(3, false, 1, 0, false) == 2);
    assert(rusted_crown::attackDamage(3, false, 2, 0, false) == 4);
}
