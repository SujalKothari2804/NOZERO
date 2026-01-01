import { useState, useEffect } from 'react';
import { getBadges, getScars, getActiveScars, unlockBadge as unlockBadgeStorage, addScar } from '../services/storage.js';
import { POSITIVE_BADGES, SCAR_BADGES } from '../utils/constants.js';

export const useBadges = () => {
    const [badges, setBadges] = useState(getBadges());
    const [scars, setScars] = useState(getScars());
    const [activeScars, setActiveScars] = useState(getActiveScars());

    const refreshBadges = () => {
        setBadges(getBadges());
        setScars(getScars());
        setActiveScars(getActiveScars());
    };

    const unlockBadge = (badgeId) => {
        const updated = unlockBadgeStorage(badgeId);
        setBadges(updated);
        return updated;
    };

    const addNewScar = (scarId, reason) => {
        const updated = addScar(scarId, reason);
        setScars(updated);
        setActiveScars(getActiveScars());
        return updated;
    };

    const getBadgeInfo = (badgeId) => {
        return POSITIVE_BADGES.find(b => b.id === badgeId);
    };

    const getScarInfo = (scarId) => {
        return SCAR_BADGES.find(s => s.id === scarId);
    };

    const isBadgeUnlocked = (badgeId) => {
        return badges.some(b => b.id === badgeId);
    };

    const getUnlockedCount = () => {
        return badges.length;
    };

    const getTotalBadges = () => {
        return POSITIVE_BADGES.length;
    };

    const getActiveScarCount = () => {
        return activeScars.length;
    };

    return {
        badges,
        scars,
        activeScars,
        refreshBadges,
        unlockBadge,
        addNewScar,
        getBadgeInfo,
        getScarInfo,
        isBadgeUnlocked,
        getUnlockedCount,
        getTotalBadges,
        getActiveScarCount,
    };
};
