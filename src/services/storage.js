// LocalStorage service for data persistence

const STORAGE_KEYS = {
    DAILY_LOGS: 'nozero_daily_logs',
    STATS: 'nozero_stats',
    STREAKS: 'nozero_streaks',
    BADGES: 'nozero_badges',
    SCARS: 'nozero_scars',
    CASUALTIES: 'nozero_casualties',
    USER_DATA: 'nozero_user_data',
};

// Daily Log Operations
export const saveDailyLog = (date, logData) => {
    const logs = getDailyLogs();
    logs[date] = {
        ...logData,
        date,
        timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.DAILY_LOGS, JSON.stringify(logs));
    return logs[date];
};

export const getDailyLog = (date) => {
    const logs = getDailyLogs();
    return logs[date] || null;
};

export const getDailyLogs = () => {
    const logs = localStorage.getItem(STORAGE_KEYS.DAILY_LOGS);
    return logs ? JSON.parse(logs) : {};
};

export const getWeeklyLogs = () => {
    const logs = getDailyLogs();
    const weekDates = getLastNDays(7);
    return weekDates.map(date => logs[date]).filter(Boolean);
};

export const getAllLogs = () => {
    return Object.values(getDailyLogs()).sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    );
};

// Stats Operations
export const saveStats = (statsData) => {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(statsData));
    return statsData;
};

export const getStats = () => {
    const stats = localStorage.getItem(STORAGE_KEYS.STATS);
    return stats ? JSON.parse(stats) : initializeStats();
};

const initializeStats = () => {
    const initialStats = {
        mind: { score: 0, rank: 'F' },
        body: { score: 0, rank: 'F' },
        skill: { score: 0, rank: 'F' },
        wealth: { score: 0, rank: 'F' },
        discipline: { score: 0, rank: 'F' },
        social: { score: 0, rank: 'F' },
    };
    saveStats(initialStats);
    return initialStats;
};

// Streak Operations
export const saveStreaks = (streakData) => {
    localStorage.setItem(STORAGE_KEYS.STREAKS, JSON.stringify(streakData));
    return streakData;
};

export const getStreaks = () => {
    const streaks = localStorage.getItem(STORAGE_KEYS.STREAKS);
    return streaks ? JSON.parse(streaks) : initializeStreaks();
};

const initializeStreaks = () => {
    const initialStreaks = {
        core: { current_count: 0, highest_count: 0, active: false },
        discipline: { current_count: 0, highest_count: 0, active: false },
        skill: { current_count: 0, highest_count: 0, active: false },
    };
    saveStreaks(initialStreaks);
    return initialStreaks;
};

// Badge Operations
export const saveBadges = (badgeData) => {
    localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badgeData));
    return badgeData;
};

export const getBadges = () => {
    const badges = localStorage.getItem(STORAGE_KEYS.BADGES);
    return badges ? JSON.parse(badges) : [];
};

export const unlockBadge = (badgeId) => {
    const badges = getBadges();
    const existing = badges.find(b => b.id === badgeId);
    if (!existing) {
        badges.push({
            id: badgeId,
            unlocked_date: new Date().toISOString(),
            type: 'positive',
        });
        saveBadges(badges);
    }
    return badges;
};

// Scar Operations
export const saveScars = (scarData) => {
    localStorage.setItem(STORAGE_KEYS.SCARS, JSON.stringify(scarData));
    return scarData;
};

export const getScars = () => {
    const scars = localStorage.getItem(STORAGE_KEYS.SCARS);
    return scars ? JSON.parse(scars) : [];
};

export const addScar = (scarId, reason) => {
    const scars = getScars();
    const unlockDate = new Date();
    const activeUntil = new Date(unlockDate);
    activeUntil.setDate(activeUntil.getDate() + 30); // 30 days

    scars.push({
        id: scarId,
        unlocked_date: unlockDate.toISOString(),
        active_until: activeUntil.toISOString(),
        reason,
        type: 'scar',
    });
    saveScars(scars);
    return scars;
};

export const getActiveScars = () => {
    const scars = getScars();
    const now = new Date();
    return scars.filter(scar => new Date(scar.active_until) > now);
};

// Casualty Operations
export const saveCasualty = (casualtyData) => {
    const casualties = getCasualties();
    casualties.push({
        ...casualtyData,
        date: new Date().toISOString(),
    });
    localStorage.setItem(STORAGE_KEYS.CASUALTIES, JSON.stringify(casualties));
    return casualties;
};

export const getCasualties = () => {
    const casualties = localStorage.getItem(STORAGE_KEYS.CASUALTIES);
    return casualties ? JSON.parse(casualties) : [];
};

// User Data (consolidated)
export const getUserData = () => {
    const data = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : {
        totalExp: 0,
        level: 1,
        createdAt: new Date().toISOString(),
    };
};

export const saveUserData = (userData) => {
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
    return userData;
};

export const updateUserExp = (expGained) => {
    const userData = getUserData();
    userData.totalExp = (userData.totalExp || 0) + expGained;
    userData.level = Math.floor(Math.sqrt(userData.totalExp / 100)) + 1;
    return saveUserData(userData);
};

// Export/Import
export const exportData = () => {
    return {
        dailyLogs: getDailyLogs(),
        stats: getStats(),
        streaks: getStreaks(),
        badges: getBadges(),
        scars: getScars(),
        casualties: getCasualties(),
        userData: getUserData(),
        exportDate: new Date().toISOString(),
    };
};

export const importData = (data) => {
    if (data.dailyLogs) localStorage.setItem(STORAGE_KEYS.DAILY_LOGS, JSON.stringify(data.dailyLogs));
    if (data.stats) localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(data.stats));
    if (data.streaks) localStorage.setItem(STORAGE_KEYS.STREAKS, JSON.stringify(data.streaks));
    if (data.badges) localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(data.badges));
    if (data.scars) localStorage.setItem(STORAGE_KEYS.SCARS, JSON.stringify(data.scars));
    if (data.casualties) localStorage.setItem(STORAGE_KEYS.CASUALTIES, JSON.stringify(data.casualties));
    if (data.userData) localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(data.userData));
    return true;
};

export const clearAllData = () => {
    Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
    });
    return true;
};

// Helper function
const getLastNDays = (n) => {
    const dates = [];
    for (let i = n - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
};
