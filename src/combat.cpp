#include "rusted_crown/combat.hpp"
#include "rusted_crown/board.hpp"

#include <algorithm>
#include <cmath>

namespace rusted_crown {

bool isInShotLine(int kind, int from, int to) {
    if (!onBoard(from) || !onBoard(to)) return false;
    const int dist = kind == 2
        ? static_cast<int>(std::hypot((from % 10) - (to % 10),
                                      (from / 10) - (to / 10)))
        : distance(from, to);
    if (kind == 2) return dist >= 2 && dist <= 5;
    if (from % 10 != to % 10 && from / 10 != to / 10) return false;
    if (dist < 1) return false;
    if (kind == 0) return dist <= 1;
    if (kind == 1) return dist <= 4;
    if (kind == 3) return dist <= 1;
    if (kind == 4) return dist <= 2;
    if (kind == 5) return dist <= 1;
    return dist <= 1;
}

int attackDamage(int kind, bool fixedTarget, int moved, int boost, bool enraged) {
    int base = 0;
    switch (kind) {
        case 0: base = 1; break;
        case 1: base = fixedTarget ? 1 : 3; break;
        case 2: base = fixedTarget ? 4 : 2; break;
        case 3: base = fixedTarget ? 1 : 2; break;
        case 4: base = 1; break;
        case 5: base = 2; break;
        default: base = 0; break;
    }
    const int charge = kind == 3 && !fixedTarget && moved >= 2 ? 2 : 0;
    const int rage = kind == 5 && enraged ? 1 : 0;
    return std::max(1, base + boost + charge + rage);
}

void applyDamage(int hp, int shield, int amount, bool fixed,
                 int& remainingHp, int& remainingShield, int& absorbed, int& dealt) {
    absorbed = std::min(std::max(0, shield), std::max(0, amount));
    dealt = std::max(0, amount - absorbed);
    remainingShield = fixed ? std::max(0, shield) : std::max(0, shield - absorbed);
    remainingHp = std::max(0, hp - dealt);
}

} // namespace rusted_crown
