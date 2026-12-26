#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_shot_medic() {
    assert(rusted_crown::isInShotLine(4, 42, 44));
    assert(!rusted_crown::isInShotLine(4, 42, 45));
}
