#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_shot_boss() {
    assert(rusted_crown::isInShotLine(5, 42, 43));
    assert(!rusted_crown::isInShotLine(5, 42, 44));
}
