#include "rusted_core.hpp"

#include <cassert>
#include <cstdlib>

int main() {
    assert(rusted_crown::distance(42, 52) == 1);
    assert(rusted_crown::distance(0, 79) == 16);
    assert(rusted_crown::entryCost('~') == 2);
    assert(rusted_crown::entryCost('.') == 1);
    assert(rusted_crown::onBoard(79));
    assert(!rusted_crown::onBoard(80));

    assert(rusted_crown::isInShotLine(1, 42, 45));
    assert(!rusted_crown::isInShotLine(1, 42, 54));
    assert(rusted_crown::isInShotLine(2, 42, 64));

    assert(rusted_crown::attackDamage(1, true, 0, 0, false) == 1);
    assert(rusted_crown::attackDamage(1, false, 0, 0, false) == 3);
    assert(rusted_crown::attackDamage(3, false, 2, 0, false) == 4);
    assert(rusted_crown::attackDamage(5, false, 0, 0, true) == 3);
    assert(rusted_crown::attackDamage(2, true, 0, 0, false) == 4);

    int hp = 0;
    int shield = 0;
    int absorbed = 0;
    int dealt = 0;
    rusted_crown::applyDamage(5, 2, 3, 0,
                              hp, shield, absorbed, dealt);
    assert(hp == 4);
    assert(shield == 0);
    assert(absorbed == 2);
    assert(dealt == 1);

    return EXIT_SUCCESS;
}
