#include "rusted_crown/combat.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_shot_guard() {
    assert(rusted_crown::isInShotLine(0, 42, 43));
    assert(!rusted_crown::isInShotLine(0, 42, 44));
}
