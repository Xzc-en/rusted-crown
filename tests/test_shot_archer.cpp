#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_shot_archer() {
    assert(rusted_crown::isInShotLine(1, 42, 46));
    assert(!rusted_crown::isInShotLine(1, 42, 47));
}
