#pragma once

namespace rusted_crown {

bool isInShotLine(int kind, int from, int to);
int attackDamage(int kind, bool fixedTarget, int moved, int boost, bool enraged);
void applyDamage(int hp, int shield, int amount, bool fixed,
                 int& remainingHp, int& remainingShield, int& absorbed, int& dealt);

} // namespace rusted_crown
