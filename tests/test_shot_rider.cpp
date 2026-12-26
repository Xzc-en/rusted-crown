#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_shot_rider() {
    assert(rusted_crown::isInShotLine(3, 42, 43));
    assert(!rusted_crown::isInShotLine(3, 42, 44));
}
