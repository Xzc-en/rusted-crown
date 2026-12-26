#include "rusted_crown/export.hpp"
#include "rusted_crown/rusted_core.hpp"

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

int rc_remaining_hp(int hp, int shield, int amount, int fixed) {
    int hpOut = 0, shieldOut = 0, absorbed = 0, dealt = 0;
    rusted_crown::applyDamage(hp, shield, amount, fixed != 0,
                              hpOut, shieldOut, absorbed, dealt);
    return hpOut;
}

int rc_remaining_shield(int hp, int shield, int amount, int fixed) {
    int hpOut = 0, shieldOut = 0, absorbed = 0, dealt = 0;
    rusted_crown::applyDamage(hp, shield, amount, fixed != 0,
                              hpOut, shieldOut, absorbed, dealt);
    return shieldOut;
}

int rc_absorbed(int hp, int shield, int amount, int fixed) {
    int hpOut = 0, shieldOut = 0, absorbed = 0, dealt = 0;
    rusted_crown::applyDamage(hp, shield, amount, fixed != 0,
                              hpOut, shieldOut, absorbed, dealt);
    return absorbed;
}

int rc_dealt(int hp, int shield, int amount, int fixed) {
    int hpOut = 0, shieldOut = 0, absorbed = 0, dealt = 0;
    rusted_crown::applyDamage(hp, shield, amount, fixed != 0,
                              hpOut, shieldOut, absorbed, dealt);
    return dealt;
}

} // extern "C"
