function getXPForLevel(level) {
    if (level === 0) {
        return 100;
    }
    return Math.floor(100 * Math.pow(level, 1.5) + level * 50);
}

function getXPNeededForNextLevel(currentLevel) {
    return getXPForLevel(currentLevel + 1);
}

function getLevelFromTotalXP(totalXP) {
    let level = 0;
    let xpNeeded = 0;
    
    while (xpNeeded <= totalXP) {
        level++;
        xpNeeded += getXPForLevel(level);
    }
    
    return level - 1;
}

module.exports = {
    getXPForLevel,
    getXPNeededForNextLevel,
    getLevelFromTotalXP
};
