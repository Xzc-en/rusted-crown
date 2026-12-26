#include "rusted_crown/constants.hpp"
#include "test_registry.hpp"
#include <cassert>
void test_constants() {
    assert(rusted_crown::kBoardWidth == 10);
    assert(rusted_crown::kBoardHeight == 8);
    assert(rusted_crown::kBoardSize == 80);
}
