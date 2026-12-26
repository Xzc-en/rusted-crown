#pragma once

#include <cstdint>

namespace rusted_crown {

constexpr int kWidth = 10;
constexpr int kHeight = 8;
constexpr int kCellCount = kWidth * kHeight;

int distance(int from, int to);
bool onBoard(int position);
int entryCost(char terrain);
bool isInShotLine(int kind, int from, int to);
int attackDamage(int kind, bool fixedTarget, int moved, int boost, bool enraged);
void applyDamage(int hp, int shield, int amount, int fixed,
                 int& remainingHp, int& remainingShield, int& absorbed, int& dealt);

} // namespace rusted_crown
