import React, { useState, useEffect } from 'react';
import Screen from '../components/layout/Screen.jsx';
import HexagonRadar from '../components/charts/HexagonRadar.jsx';
import RankBadge from '../components/common/RankBadge.jsx';
import Icon from '../components/common/Icon.jsx';
import { useStats } from '../hooks/useStats.js';
import { LIFE_STATS } from '../utils/constants.js';
import { TrendingUp, TrendingDown, Minus, Trophy, TrendingUpIcon, MessageSquare, BarChart3 } from 'lucide-react';

const WeeklyReview = () => {
    const { stats, updateWeeklyStats, loading } = useStats();
    const [previousStats, setPreviousStats] = useState(null);
    const [reflection, setReflection] = useState('');

    useEffect(() => {
        // Store previous stats before update
        setPreviousStats(stats);
        // Auto-update on mount
        updateWeeklyStats();
    }, []);

    const getRankChange = (statId) => {
        if (!previousStats || !previousStats[statId]) return null;
        const oldRank = previousStats[statId].rank;
        const newRank = stats[statId]?.rank || 'F';

        const rankOrder = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
        const oldIndex = rankOrder.indexOf(oldRank);
        const newIndex = rankOrder.indexOf(newRank);

        if (newIndex > oldIndex) return 'up';
        if (newIndex < oldIndex) return 'down';
        return 'same';
    };

    const getHighestStat = () => {
        let highest = { id: 'mind', score: 0 };
        Object.entries(stats).forEach(([id, data]) => {
            if (data.score > highest.score) {
                highest = { id, score: data.score };
            }
        });
        return highest;
    };

    const getLowestStat = () => {
        let lowest = { id: 'mind', score: 100 };
        Object.entries(stats).forEach(([id, data]) => {
            if (data.score < lowest.score) {
                lowest = { id, score: data.score };
            }
        });
        return lowest;
    };

    const highest = getHighestStat();
    const lowest = getLowestStat();
    const highestStatInfo = LIFE_STATS.find(s => s.id === highest.id);
    const lowestStatInfo = LIFE_STATS.find(s => s.id === lowest.id);

    return (
        <Screen title="Weekly Review" icon={BarChart3}>
            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-gray-400">Calculating stats...</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {/* Hexagon Chart */}
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
                        <h2 className="text-xl font-bold text-white mb-4">Performance Overview</h2>
                        <HexagonRadar stats={stats} />
                    </div>

                    {/* Individual Stat Cards */}
                    <div className="grid grid-cols-2 gap-3">
                        {LIFE_STATS.map(stat => {
                            const statData = stats[stat.id] || { score: 0, rank: 'F' };
                            const change = getRankChange(stat.id);

                            return (
                                <div
                                    key={stat.id}
                                    className="bg-gray-800/50 rounded-xl border border-gray-700 p-4"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <Icon name={stat.icon} className="w-6 h-6 text-primary-400" />
                                        {change === 'up' && <TrendingUp className="w-4 h-4 text-success" />}
                                        {change === 'down' && <TrendingDown className="w-4 h-4 text-danger" />}
                                        {change === 'same' && <Minus className="w-4 h-4 text-gray-500" />}
                                    </div>
                                    <p className="text-sm font-medium text-gray-300 mb-2">{stat.name}</p>
                                    <div className="flex items-center justify-between">
                                        <RankBadge rank={statData.rank} size="sm" showGlow={statData.rank === 'S'} />
                                        <span className="text-lg font-bold text-white">{statData.score}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Insights */}
                    <div className="space-y-3">
                        <div className="bg-success/10 border-2 border-success rounded-xl p-4">
                            <p className="flex items-center gap-2 text-sm font-semibold text-success mb-1">
                                <Trophy className="w-4 h-4" />
                                Highest Stat
                            </p>
                            <p className="text-white">
                                <span className="font-bold">{highestStatInfo?.name}</span> - {highest.score} pts
                            </p>
                            <p className="text-sm text-gray-300 mt-1">Keep up the excellent work!</p>
                        </div>

                        <div className="bg-warning/10 border-2 border-warning rounded-xl p-4">
                            <p className="flex items-center gap-2 text-sm font-semibold text-warning mb-1">
                                <TrendingUpIcon className="w-4 h-4" />
                                Needs Attention
                            </p>
                            <p className="text-white">
                                <span className="font-bold">{lowestStatInfo?.name}</span> - {lowest.score} pts
                            </p>
                            <p className="text-sm text-gray-300 mt-1">Focus here to level up faster!</p>
                        </div>
                    </div>

                    {/* Reflection */}
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-4">
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                            <MessageSquare className="w-4 h-4 text-primary-400" />
                            Weekly Reflection
                        </label>
                        <textarea
                            value={reflection}
                            onChange={(e) => setReflection(e.target.value)}
                            placeholder="What went well this week? What will you improve?"
                            rows={4}
                            className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-primary-500 focus:outline-none resize-none"
                        />
                        <p className="text-xs text-gray-500 mt-2">
                            Use this space to track patterns and set intentions for next week.
                        </p>
                    </div>

                    {/* Refresh Button */}
                    <button
                        onClick={updateWeeklyStats}
                        disabled={loading}
                        className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50"
                    >
                        {loading ? 'Updating...' : 'Refresh Stats'}
                    </button>
                </div>
            )}
        </Screen>
    );
};

export default WeeklyReview;
