#include "rusted_crown/board.hpp"
#include "rusted_crown/constants.hpp"

#include <cstdlib>

namespace rusted_crown {

int distance(int from, int to) {
    if (!onBoard(from) || !onBoard(to)) return kBoardSize + 1;
    const int dx = std::abs((from % kBoardWidth) - (to % kBoardWidth));
    const int dy = std::abs((from / kBoardWidth) - (to / kBoardWidth));
    return dx + dy;
}

bool onBoard(int position) {
    return position >= 0 && position < kBoardSize;
}

int entryCost(char terrain) {
    return terrain == '~' ? 2 : 1;
}

} // namespace rusted_crown
