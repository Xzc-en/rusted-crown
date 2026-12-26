#include "rusted_crown/board.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_entry_cost() {
    assert(rusted_crown::entryCost('.') == 1);
    assert(rusted_crown::entryCost('~') == 2);
    assert(rusted_crown::entryCost('^') == 1);
}
