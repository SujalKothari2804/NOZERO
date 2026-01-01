// Core Life Stats (Fixed 6 stats)
export const LIFE_STATS = [
    { id: 'mind', name: 'Mind', icon: 'Brain' },
    { id: 'body', name: 'Body', icon: 'Dumbbell' },
    { id: 'skill', name: 'Skill', icon: 'Sword' },
    { id: 'wealth', name: 'Wealth', icon: 'Coins' },
    { id: 'discipline', name: 'Discipline', icon: 'Target' },
    { id: 'social', name: 'Social', icon: 'Users' },
];

// Rank System
export const RANKS = {
    S: { min: 95, max: 100, color: '#FFD700', label: 'S', glow: true }, // Gold with glow
    A: { min: 85, max: 94, color: '#00E676', label: 'A', glow: false }, // Green
    B: { min: 70, max: 84, color: '#2979FF', label: 'B', glow: false }, // Blue
    C: { min: 55, max: 69, color: '#FFC107', label: 'C', glow: false }, // Amber/Yellow
    D: { min: 40, max: 54, color: '#FF9100', label: 'D', glow: false }, // Orange
    E: { min: 20, max: 39, color: '#FF5252', label: 'E', glow: false }, // Red
    F: { min: 0, max: 19, color: '#616161', label: 'F', glow: false }, // Grey
};

// Badge Definitions
export const POSITIVE_BADGES = [
    {
        id: 'no_zero_day',
        name: 'No-Zero Day',
        description: 'Complete a daily log without missing any stat',
        icon: 'Zap',
        condition: (userData) => userData.dailyLogs?.length > 0,
    },
    {
        id: 'streak_7',
        name: '7-Day Streak',
        description: 'Maintain any streak for 7 consecutive days',
        icon: 'Flame',
        condition: (userData) => {
            const streaks = userData.streaks || {};
            return Object.values(streaks).some(s => s.current_count >= 7);
        },
    },
    {
        id: 'discipline_14',
        name: '14-Day Discipline',
        description: 'Complete discipline for 14 days straight',
        icon: 'Target',
        condition: (userData) => userData.streaks?.discipline?.current_count >= 14,
    },
    {
        id: 'core_30',
        name: '30-Day Core Streak',
        description: 'Maintain core life streak for 30 days',
        icon: 'Gem',
        condition: (userData) => userData.streaks?.core?.current_count >= 30,
    },
    {
        id: 'elite_rank',
        name: 'Elite Rank',
        description: 'Achieve S rank in any stat',
        icon: 'Crown',
        condition: (userData) => {
            const stats = userData.stats || {};
            return Object.values(stats).some(stat => stat.rank === 'S');
        },
    },
    {
        id: 'perfect_week',
        name: 'Perfect Week',
        description: 'Log every day for a full week',
        icon: 'Sparkles',
        condition: (userData) => {
            const logs = userData.dailyLogs || [];
            const lastWeek = logs.slice(-7);
            return lastWeek.length === 7;
        },
    },
];

// Scar Badge Definitions
export const SCAR_BADGES = [
    {
        id: 'broken_chain',
        name: 'Broken Chain',
        description: 'Lost a streak of 7+ days',
        icon: 'HeartCrack',
        severity: 'minor',
        duration: 30, // days
    },
    {
        id: 'burnout_week',
        name: 'Burnout Week',
        description: 'Missed 3+ days in a single week',
        icon: 'CloudOff',
        severity: 'major',
        duration: 30,
    },
    {
        id: 'relapse',
        name: 'Relapse',
        description: 'Broke a 30+ day streak',
        icon: 'AlertTriangle',
        severity: 'critical',
        duration: 30,
    },
];

// Casualty Types and Penalties
export const CASUALTY_TYPES = {
    MINOR: {
        type: 'minor',
        expLoss: 10,
        rankDrop: 0,
        entertainmentBan: false,
    },
    MAJOR: {
        type: 'major',
        expLoss: 25,
        rankDrop: 1,
        entertainmentBan: true,
    },
    CRITICAL: {
        type: 'critical',
        expLoss: 50,
        rankDrop: 2,
        entertainmentBan: true,
    },
};

// Streak Types
export const STREAK_TYPES = {
    CORE: {
        id: 'core',
        name: 'Core Life Streak',
        description: 'Log all 6 stats daily',
        icon: 'Flame',
        checkCondition: (log) => {
            return log.mind_activity && log.body_activity && log.skill_activity &&
                log.wealth_activity && log.discipline_followed && log.social_activity;
        },
    },
    DISCIPLINE: {
        id: 'discipline',
        name: 'Discipline Streak',
        description: 'Follow your discipline rules daily',
        icon: 'Target',
        checkCondition: (log) => log.discipline_followed === true,
    },
    SKILL: {
        id: 'skill',
        name: 'Skill Streak',
        description: 'Work on a skill every day',
        icon: 'Sword',
        checkCondition: (log) => log.skill_activity && log.skill_activity.trim().length > 0,
    },
};

// EXP Calculation
export const EXP_CONFIG = {
    MAX_DAILY_EXP: 100,
    BASE_EXP_PER_STAT: 10,
    DISCIPLINE_BONUS: 20,
    REFLECTION_BONUS: 10,
    STREAK_MILESTONES: {
        7: 1.1,  // 10% bonus
        14: 1.2, // 20% bonus
        30: 1.3, // 30% bonus
        60: 1.5, // 50% bonus
    },
};

// Level Calculation
export const calculateLevel = (totalExp) => {
    // Simple formula: level = floor(sqrt(totalExp / 100))
    return Math.floor(Math.sqrt(totalExp / 100)) + 1;
};

export const calculateExpForNextLevel = (currentLevel) => {
    return (currentLevel ** 2) * 100;
};
