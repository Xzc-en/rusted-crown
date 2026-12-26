#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_shot_gun() {
    assert(rusted_crown::isInShotLine(2, 42, 64));
    assert(!rusted_crown::isInShotLine(2, 42, 43));
}
