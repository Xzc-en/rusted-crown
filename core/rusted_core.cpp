#include "rusted_core.hpp"

#include <algorithm>
#include <cmath>

namespace rusted_crown {

int distance(int from, int to) {
    if (!onBoard(from) || !onBoard(to)) return kCellCount + 1;
    const int dx = std::abs((from % kWidth) - (to % kWidth));
    const int dy = std::abs((from / kWidth) - (to / kWidth));
    return dx + dy;
}

bool onBoard(int position) {
    return position >= 0 && position < kCellCount;
}

int entryCost(char terrain) {
    return terrain == '~' ? 2 : 1;
}

bool isInShotLine(int kind, int from, int to) {
    if (!onBoard(from) || !onBoard(to)) return false;
    const int dist = kind == 2
        ? static_cast<int>(std::hypot((from % kWidth) - (to % kWidth),
                                      (from / kWidth) - (to / kWidth)))
        : distance(from, to);
    if (kind == 2) return dist >= 2 && dist <= 5;
    if (from % kWidth != to % kWidth && from / kWidth != to / kWidth) return false;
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
        case 0: base = 1; break; // guard
        case 1: base = fixedTarget ? 1 : 3; break; // archer
        case 2: base = fixedTarget ? 4 : 2; break; // gun
        case 3: base = fixedTarget ? 1 : 2; break; // rider
        case 4: base = 1; break; // medic
        case 5: base = 2; break; // boss
        default: base = 0; break;
    }
    const int charge = kind == 3 && !fixedTarget && moved >= 2 ? 2 : 0;
    const int rage = kind == 5 && enraged ? 1 : 0;
    return std::max(1, base + boost + charge + rage);
}

void applyDamage(int hp, int shield, int amount, int fixed,
                 int& remainingHp, int& remainingShield, int& absorbed, int& dealt) {
    absorbed = std::min(std::max(0, shield), std::max(0, amount));
    dealt = std::max(0, amount - absorbed);
    remainingShield = fixed ? std::max(0, shield) : std::max(0, shield - absorbed);
    remainingHp = std::max(0, hp - dealt);
}

} // namespace rusted_crown

extern "C" {

int rc_distance(int from, int to) {
    return rusted_crown::distance(from, to);
}

int rc_on_board(int position) {
    return rusted_crown::onBoard(position) ? 1 : 0;
}

int rc_entry_cost(int terrain) {
    return rusted_crown::entryCost(static_cast<char>(terrain));
}

int rc_is_in_shot_line(int kind, int from, int to) {
    return rusted_crown::isInShotLine(kind, from, to) ? 1 : 0;
}

int rc_attack_damage(int kind, int fixedTarget, int moved, int boost, int enraged) {
    return rusted_crown::attackDamage(kind, fixedTarget != 0, moved, boost, enraged != 0);
}

int rc_apply_damage(int hp, int shield, int amount, int fixed, int result[4]) {
    int remainingHp = 0;
    int remainingShield = 0;
    int absorbed = 0;
    int dealt = 0;
    rusted_crown::applyDamage(hp, shield, amount, fixed,
                              remainingHp, remainingShield, absorbed, dealt);
    if (result) {
        result[0] = remainingHp;
        result[1] = remainingShield;
        result[2] = absorbed;
        result[3] = dealt;
    }
    return dealt;
}

int rc_remaining_hp(int hp, int shield, int amount, int fixed) {
    int remainingHp = 0, remainingShield = 0, absorbed = 0, dealt = 0;
    rusted_crown::applyDamage(hp, shield, amount, fixed,
                              remainingHp, remainingShield, absorbed, dealt);
    return remainingHp;
}

int rc_remaining_shield(int hp, int shield, int amount, int fixed) {
    int remainingHp = 0, remainingShield = 0, absorbed = 0, dealt = 0;
    rusted_crown::applyDamage(hp, shield, amount, fixed,
                              remainingHp, remainingShield, absorbed, dealt);
    return remainingShield;
}

int rc_absorbed(int hp, int shield, int amount, int fixed) {
    int remainingHp = 0, remainingShield = 0, absorbed = 0, dealt = 0;
    rusted_crown::applyDamage(hp, shield, amount, fixed,
                              remainingHp, remainingShield, absorbed, dealt);
    return absorbed;
}

int rc_dealt(int hp, int shield, int amount, int fixed) {
    int remainingHp = 0, remainingShield = 0, absorbed = 0, dealt = 0;
    rusted_crown::applyDamage(hp, shield, amount, fixed,
                              remainingHp, remainingShield, absorbed, dealt);
    return dealt;
}

} // extern "C"
