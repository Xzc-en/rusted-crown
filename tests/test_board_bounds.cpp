#include "rusted_crown/board.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_board_bounds() {
    assert(rusted_crown::onBoard(0));
    assert(rusted_crown::onBoard(79));
    assert(!rusted_crown::onBoard(-1));
    assert(!rusted_crown::onBoard(80));
}
