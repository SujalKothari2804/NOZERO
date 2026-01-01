// Gamification logic and calculations

import { RANKS, EXP_CONFIG, STREAK_TYPES, CASUALTY_TYPES, POSITIVE_BADGES, SCAR_BADGES } from '../utils/constants.js';
import { getTodayString, getYesterdayString } from '../utils/dateHelpers.js';

// Calculate rank based on score
export const calculateRank = (score) => {
    for (const [rank, config] of Object.entries(RANKS)) {
        if (score >= config.min && score <= config.max) {
            return rank;
        }
    }
    return 'F';
};

// Calculate daily EXP from log data
export const calculateDailyExp = (logData) => {
    let exp = 0;

    // Base EXP per stat (10 each, max 60)
    if (logData.mind_activity?.trim()) exp += EXP_CONFIG.BASE_EXP_PER_STAT;
    if (logData.body_activity?.trim()) exp += EXP_CONFIG.BASE_EXP_PER_STAT;
    if (logData.skill_activity?.trim()) exp += EXP_CONFIG.BASE_EXP_PER_STAT;
    if (logData.wealth_activity?.trim()) exp += EXP_CONFIG.BASE_EXP_PER_STAT;
    if (logData.social_activity?.trim()) exp += EXP_CONFIG.BASE_EXP_PER_STAT;
    if (logData.discipline_followed) exp += EXP_CONFIG.BASE_EXP_PER_STAT;

    // Discipline bonus (20)
    if (logData.discipline_followed) {
        exp += EXP_CONFIG.DISCIPLINE_BONUS;
    }

    // Reflection bonus (10)
    if (logData.reflection?.trim()?.length > 10) {
        exp += EXP_CONFIG.REFLECTION_BONUS;
    }

    // Cap at max
    exp = Math.min(exp, EXP_CONFIG.MAX_DAILY_EXP);

    return exp;
};

// Apply streak multiplier
export const applyStreakBonus = (baseExp, highestStreakCount) => {
    let multiplier = 1;

    for (const [milestone, bonus] of Object.entries(EXP_CONFIG.STREAK_MILESTONES).reverse()) {
        if (highestStreakCount >= parseInt(milestone)) {
            multiplier = bonus;
            break;
        }
    }

    return Math.floor(baseExp * multiplier);
};

// Update streaks based on log data
export const updateStreaks = (logData, previousStreaks, previousLogDate) => {
    const today = getTodayString();
    const yesterday = getYesterdayString();
    const updatedStreaks = { ...previousStreaks };

    // Check if this is consecutive (yesterday's log exists)
    const isConsecutive = previousLogDate === yesterday;

    // Update each streak type
    Object.values(STREAK_TYPES).forEach(streakType => {
        const streakId = streakType.id;
        const conditionMet = streakType.checkCondition(logData);

        if (!updatedStreaks[streakId]) {
            updatedStreaks[streakId] = {
                current_count: 0,
                highest_count: 0,
                active: false,
            };
        }

        if (conditionMet) {
            if (isConsecutive || updatedStreaks[streakId].current_count === 0) {
                updatedStreaks[streakId].current_count += 1;
                updatedStreaks[streakId].active = true;
            } else {
                // Streak broken, reset
                updatedStreaks[streakId].current_count = 1;
                updatedStreaks[streakId].active = true;
            }

            // Update highest
            if (updatedStreaks[streakId].current_count > updatedStreaks[streakId].highest_count) {
                updatedStreaks[streakId].highest_count = updatedStreaks[streakId].current_count;
            }
        } else {
            // Condition not met
            updatedStreaks[streakId].active = false;
        }
    });

    return updatedStreaks;
};

// Check for streak breaks and determine casualty
export const checkStreakBreak = (oldStreaks, newStreaks) => {
    const casualties = [];

    Object.entries(oldStreaks).forEach(([streakId, oldStreak]) => {
        const newStreak = newStreaks[streakId];

        // If streak count decreased, it's broken
        if (newStreak.current_count < oldStreak.current_count && oldStreak.current_count > 0) {
            const brokenCount = oldStreak.current_count;

            let severity = 'minor';
            let scarId = 'broken_chain';

            if (brokenCount >= 30) {
                severity = 'critical';
                scarId = 'relapse';
            } else if (brokenCount >= 7) {
                severity = 'major';
                scarId = 'broken_chain';
            }

            casualties.push({
                streakId,
                brokenCount,
                severity,
                scarId,
                reason: `Lost ${brokenCount}-day ${streakId} streak`,
            });
        }
    });

    return casualties;
};

// Calculate casualty penalty
export const calculateCasualtyPenalty = (severity) => {
    return CASUALTY_TYPES[severity.toUpperCase()] || CASUALTY_TYPES.MINOR;
};

// Calculate weekly score for a stat
export const calculateWeeklyScore = (weeklyLogs, statId) => {
    if (weeklyLogs.length === 0) return 0;

    let totalScore = 0;
    let validDays = 0;

    weeklyLogs.forEach(log => {
        let dayScore = 0;

        switch (statId) {
            case 'mind':
                if (log.mind_activity?.trim()) dayScore = log.energy_level * 20 || 50;
                break;
            case 'body':
                if (log.body_activity?.trim()) dayScore = log.energy_level * 20 || 50;
                break;
            case 'skill':
                if (log.skill_activity?.trim()) dayScore = log.energy_level * 20 || 50;
                break;
            case 'wealth':
                if (log.wealth_activity?.trim()) dayScore = log.energy_level * 20 || 50;
                break;
            case 'discipline':
                if (log.discipline_followed) dayScore = 100;
                break;
            case 'social':
                if (log.social_activity?.trim()) dayScore = log.energy_level * 20 || 50;
                break;
        }

        if (dayScore > 0) {
            totalScore += dayScore;
            validDays++;
        }
    });

    return validDays > 0 ? Math.min(Math.round(totalScore / validDays), 100) : 0;
};

// Check badge unlock conditions
export const checkBadgeUnlock = (userData, dailyLogs, stats, streaks) => {
    const unlockedBadges = [];
    const existingBadgeIds = (userData.badges || []).map(b => b.id);

    const context = {
        dailyLogs,
        stats,
        streaks,
        userData,
    };

    POSITIVE_BADGES.forEach(badge => {
        if (!existingBadgeIds.includes(badge.id) && badge.condition(context)) {
            unlockedBadges.push(badge.id);
        }
    });

    return unlockedBadges;
};

// Check if streak is at risk
export const isStreakAtRisk = (streakData, lastLogDate) => {
    const today = getTodayString();
    const yesterday = getYesterdayString();

    // If no log today and streak is active, it's at risk
    if (lastLogDate !== today && streakData.active && streakData.current_count > 0) {
        return true;
    }

    return false;
};
