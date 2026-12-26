#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_shield() {
    int hp = 0, shield = 0, absorbed = 0, dealt = 0;
    rusted_crown::applyDamage(5, 2, 3, false, hp, shield, absorbed, dealt);
    assert(hp == 4);
    assert(shield == 0);
    assert(absorbed == 2);
    assert(dealt == 1);
}
