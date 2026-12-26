#include "rusted_crown/board.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_board_distance() {
    assert(rusted_crown::distance(42, 52) == 1);
    assert(rusted_crown::distance(0, 79) == 16);
}
