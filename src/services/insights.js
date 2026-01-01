// ML Insights Service - On-device behavioral pattern detection
// Privacy-first: All processing happens locally in the browser

import { getAllLogs, getStreaks, getStats } from './storage.js';
import { LIFE_STATS } from '../utils/constants.js';

// ============================================
//  Module 1: Habit Cycle Detection
// ============================================

export const detectHabitCycles = (logs) => {
    if (logs.length < 14) {
        return { insufficient_data: true };
    }

    // Analyze day-of-week patterns
    const dayPerformance = {
        0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] // Sun - Sat
    };

    logs.forEach(log => {
        const date = new Date(log.date);
        const dayOfWeek = date.getDay();
        const completionScore = calculateCompletionScore(log);
        dayPerformance[dayOfWeek].push(completionScore);
    });

    // Calculate average per day
    const avgByDay = {};
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    Object.keys(dayPerformance).forEach(day => {
        const scores = dayPerformance[day];
        if (scores.length > 0) {
            avgByDay[dayNames[day]] = scores.reduce((a, b) => a + b, 0) / scores.length;
        }
    });

    // Find peak days (top 3)
    const sorted = Object.entries(avgByDay).sort((a, b) => b[1] - a[1]);
    const peakDays = sorted.slice(0, 3).map(([day]) => day);

    // Detect burnout clusters (3+ consecutive low energy days)
    const burnoutClusters = detectBurnoutClusters(logs);

    return {
        peakDays,
        avgByDay,
        burnoutRisk: burnoutClusters.length > 0 ? 0.6 : 0.2,
        burnoutClusters,
        insight: generateHabitInsight(peakDays, burnoutClusters),
    };
};

const calculateCompletionScore = (log) => {
    let score = 0;
    if (log.mind_activity?.trim()) score += 1;
    if (log.body_activity?.trim()) score += 1;
    if (log.skill_activity?.trim()) score += 1;
    if (log.wealth_activity?.trim()) score += 1;
    if (log.discipline_followed) score += 1;
    if (log.social_activity?.trim()) score += 1;
    return (score / 6) * 100;
};

const detectBurnoutClusters = (logs) => {
    const clusters = [];
    let currentCluster = [];

    logs.forEach((log, i) => {
        if (log.energy_level && log.energy_level <= 2) {
            currentCluster.push(log.date);
        } else {
            if (currentCluster.length >= 3) {
                clusters.push([...currentCluster]);
            }
            currentCluster = [];
        }
    });

    if (currentCluster.length >= 3) {
        clusters.push(currentCluster);
    }

    return clusters;
};

const generateHabitInsight = (peakDays, burnoutClusters) => {
    if (peakDays.length === 0) return "Insufficient data for pattern detection";

    let insight = `Peak performance: ${peakDays.join(", ")}`;

    if (burnoutClusters.length > 0) {
        insight += `. System detected ${burnoutClusters.length} burnout cluster(s). Risk: elevated`;
    } else {
        insight += `. Burnout risk: low`;
    }

    return insight;
};

// ============================================
//  Module 2: Streak Break Prediction
// ============================================

export const predictStreakBreak = (logs, streaks) => {
    if (logs.length < 7) {
        return { riskLevel: 'UNKNOWN', reason: 'Insufficient data' };
    }

    const recent7Days = logs.slice(-7);

    // Energy trend score (0-1, lower is worse)
    const energyTrend = calculateEnergyTrend(recent7Days);

    // Discipline gap score (0-1, higher is worse)
    const disciplineGap = calculateDisciplineGap(recent7Days);

    // Consecutive miss score (0-1, higher is worse)
    const consecutiveMiss = calculateConsecutiveMiss(recent7Days);

    // weighted risk score
    const riskScore = (
        (1 - energyTrend) * 0.3 +
        disciplineGap * 0.4 +
        consecutiveMiss * 0.3
    );

    let riskLevel = 'LOW';
    if (riskScore > 0.7) riskLevel = 'HIGH';
    else if (riskScore > 0.4) riskLevel = 'MEDIUM';

    const reason = determineRiskReason(energyTrend, disciplineGap, consecutiveMiss);
    const suggestedAction = generateCorrectiveAction(reason, riskLevel);

    return {
        riskLevel,
        confidence: Math.min(riskScore * 100, 99),
        reason,
        suggestedAction,
        riskScore,
    };
};

const calculateEnergyTrend = (logs) => {
    const energyLevels = logs.map(l => l.energy_level || 3);
    const avg = energyLevels.reduce((a, b) => a + b, 0) / energyLevels.length;
    return avg / 5; // Normalize to 0-1
};

const calculateDisciplineGap = (logs) => {
    const disciplineCount = logs.filter(l => l.discipline_followed).length;
    return 1 - (disciplineCount / logs.length);
};

const calculateConsecutiveMiss = (logs) => {
    let maxMiss = 0;
    let currentMiss = 0;

    logs.forEach(log => {
        const completed = calculateCompletionScore(log) > 50;
        if (!completed) {
            currentMiss++;
            maxMiss = Math.max(maxMiss, currentMiss);
        } else {
            currentMiss = 0;
        }
    });

    return Math.min(maxMiss / 3, 1); // Cap at 3 days
};

const determineRiskReason = (energyTrend, disciplineGap, consecutiveMiss) => {
    if (disciplineGap > 0.5) return "Discipline gap detected";
    if (energyTrend < 0.5) return "Low energy trend";
    if (consecutiveMiss > 0.6) return "Consecutive incomplete days";
    return "Multiple factors";
};

// ============================================
//  Module 3: Stat Correlation Engine
// ============================================

export const analyzeStatCorrelations = (logs) => {
    if (logs.length < 14) {
        return { correlations: [], insufficient_data: true };
    }

    const correlations = [];

    // Pairwise correlation analysis
    LIFE_STATS.forEach((stat1, i) => {
        LIFE_STATS.forEach((stat2, j) => {
            if (i >= j) return; // Avoid duplicates

            const correlation = calculateCorrelation(logs, stat1.id, stat2.id);

            if (Math.abs(correlation) > 0.5) {
                correlations.push({
                    stat1: stat1.name,
                    stat2: stat2.name,
                    strength: correlation,
                    insight: `${stat1.name} and ${stat2.name}: ${correlation > 0 ? 'positive' : 'negative'} correlation`,
                });
            }
        });
    });

    return { correlations };
};

const calculateCorrelation = (logs, stat1Id, stat2Id) => {
    const values1 = logs.map(l => getStatValue(l, stat1Id));
    const values2 = logs.map(l => getStatValue(l, stat2Id));

    // Simple Pearson correlation
    const mean1 = values1.reduce((a, b) => a + b, 0) / values1.length;
    const mean2 = values2.reduce((a, b) => a + b, 0) / values2.length;

    let numerator = 0;
    let denom1 = 0;
    let denom2 = 0;

    for (let i = 0; i < values1.length; i++) {
        const diff1 = values1[i] - mean1;
        const diff2 = values2[i] - mean2;
        numerator += diff1 * diff2;
        denom1 += diff1 * diff1;
        denom2 += diff2 * diff2;
    }

    if (denom1 === 0 || denom2 === 0) return 0;
    return numerator / Math.sqrt(denom1 * denom2);
};

const getStatValue = (log, statId) => {
    switch (statId) {
        case 'mind': return log.mind_activity?.length || 0;
        case 'body': return log.body_activity?.length || 0;
        case 'skill': return log.skill_activity?.length || 0;
        case 'wealth': return log.wealth_activity?.length || 0;
        case 'discipline': return log.discipline_followed ? 100 : 0;
        case 'social': return log.social_activity?.length || 0;
        default: return 0;
    }
};

// ============================================
//  Module 4: Minimal Corrective Action Generator
// ============================================

export const generateCorrectiveAction = (reason, riskLevel) => {
    if (riskLevel === 'LOW') {
        return { action: "Continue current pattern", priority: "none" };
    }

    // ONE action only based on highest risk factor
    const actions = {
        "Discipline gap detected": {
            action: "Tomorrow: Follow discipline rules only",
            priority: "discipline"
        },
        "Low energy trend": {
            action: "Tomorrow: Early sleep + 30min walk",
            priority: "body"
        },
        "Consecutive incomplete days": {
            action: "Tomorrow: Log mind + skill activities minimum",
            priority: "skill"
        },
        "Multiple factors": {
            action: "Tomorrow: Single focus - complete discipline checkpoint",
            priority: "discipline"
        },
    };

    return actions[reason] || { action: "Resume core routine", priority: "core" };
};

// ============================================
//  Main Insights Generator
// ============================================

export const generateInsights = () => {
    const logs = getAllLogs().slice(-30); // Last 30 days
    const streaks = getStreaks();

    if (logs.length === 0) {
        return {
            error: 'No data available',
            weeklyPatterns: null,
            riskAlert: null,
            correlations: [],
            suggestedAction: null,
        };
    }

    const habitCycles = detectHabitCycles(logs);
    const streakPrediction = predictStreakBreak(logs, streaks);
    const statCorrelations = analyzeStatCorrelations(logs);

    return {
        weeklyPatterns: habitCycles,
        riskAlert: streakPrediction.riskLevel !== 'LOW' ? streakPrediction : null,
        correlations: statCorrelations.correlations || [],
        suggestedAction: streakPrediction.suggestedAction,
        lastUpdated: new Date().toISOString(),
    };
};
