#pragma once

extern "C" {
int rc_distance(int from, int to);
int rc_on_board(int position);
int rc_entry_cost(int terrain);
int rc_is_in_shot_line(int kind, int from, int to);
int rc_attack_damage(int kind, int fixedTarget, int moved, int boost, int enraged);
int rc_remaining_hp(int hp, int shield, int amount, int fixed);
int rc_remaining_shield(int hp, int shield, int amount, int fixed);
int rc_absorbed(int hp, int shield, int amount, int fixed);
int rc_dealt(int hp, int shield, int amount, int fixed);
}
