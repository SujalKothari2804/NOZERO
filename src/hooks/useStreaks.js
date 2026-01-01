import { useState, useEffect } from 'react';
import { getStreaks, saveStreaks, getAllLogs } from '../services/storage.js';
import { isStreakAtRisk } from '../services/gamification.js';
import { getTodayString } from '../utils/dateHelpers.js';

export const useStreaks = () => {
    const [streaks, setStreaks] = useState(getStreaks());
    const [atRisk, setAtRisk] = useState({});

    useEffect(() => {
        checkRiskStatus();
    }, [streaks]);

    const checkRiskStatus = () => {
        const logs = getAllLogs();
        const lastLog = logs.length > 0 ? logs[0] : null;
        const lastLogDate = lastLog?.date || null;

        const riskStatus = {};
        Object.entries(streaks).forEach(([streakId, streakData]) => {
            riskStatus[streakId] = isStreakAtRisk(streakData, lastLogDate);
        });

        setAtRisk(riskStatus);
    };

    const updateStreaks = (newStreakData) => {
        saveStreaks(newStreakData);
        setStreaks(newStreakData);
    };

    const refreshStreaks = () => {
        setStreaks(getStreaks());
    };

    const getHighestStreak = () => {
        return Math.max(...Object.values(streaks).map(s => s.current_count), 0);
    };

    const isAnyStreakActive = () => {
        return Object.values(streaks).some(s => s.active && s.current_count > 0);
    };

    return {
        streaks,
        atRisk,
        updateStreaks,
        refreshStreaks,
        getHighestStreak,
        isAnyStreakActive,
        checkRiskStatus,
    };
};
