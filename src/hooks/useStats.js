import { useState, useEffect } from 'react';
import { getStats, saveStats, getWeeklyLogs } from '../services/storage.js';
import { calculateRank, calculateWeeklyScore } from '../services/gamification.js';
import { LIFE_STATS } from '../utils/constants.js';

export const useStats = () => {
    const [stats, setStats] = useState(getStats());
    const [loading, setLoading] = useState(false);

    const updateWeeklyStats = async () => {
        setLoading(true);
        try {
            const weeklyLogs = getWeeklyLogs();
            const updatedStats = {};

            LIFE_STATS.forEach(stat => {
                const score = calculateWeeklyScore(weeklyLogs, stat.id);
                const rank = calculateRank(score);
                updatedStats[stat.id] = { score, rank };
            });

            saveStats(updatedStats);
            setStats(updatedStats);
        } catch (error) {
            console.error('Error updating weekly stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatRank = (statId) => {
        return stats[statId]?.rank || 'F';
    };

    const getStatScore = (statId) => {
        return stats[statId]?.score || 0;
    };

    const refreshStats = () => {
        setStats(getStats());
    };

    return {
        stats,
        loading,
        updateWeeklyStats,
        getStatRank,
        getStatScore,
        refreshStats,
    };
};
