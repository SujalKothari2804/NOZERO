import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/layout/Screen.jsx';
import { saveDailyLog, getDailyLog, getAllLogs, updateUserExp, getStreaks } from '../services/storage.js';
import { calculateDailyExp, updateStreaks, applyStreakBonus } from '../services/gamification.js';
import { getTodayString } from '../utils/dateHelpers.js';
import { useStreaks } from '../hooks/useStreaks.js';
import { Sparkles, Lock, Brain, Dumbbell, Sword, Coins, Target, Users, Zap } from 'lucide-react';

const DailyLog = () => {
    const navigate = useNavigate();
    const { streaks: currentStreaks, updateStreaks: updateStreaksHook } = useStreaks();
    const today = getTodayString();
    const existingLog = getDailyLog(today);
    const isLocked = existingLog !== null;

    const [formData, setFormData] = useState(existingLog || {
        energy_level: 3,
        mind_activity: '',
        body_activity: '',
        skill_activity: '',
        wealth_activity: '',
        discipline_followed: false,
        social_activity: '',
        reflection: '',
    });

    const [submitted, setSubmitted] = useState(isLocked);
    const [calculatedExp, setCalculatedExp] = useState(0);

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Calculate EXP
        const baseExp = calculateDailyExp(formData);
        const allLogs = getAllLogs();
        const lastLog = allLogs.find(log => log.date !== today);
        const lastLogDate = lastLog?.date || null;

        // Update streaks
        const updatedStreaks = updateStreaks(formData, currentStreaks, lastLogDate);
        const highestStreak = Math.max(...Object.values(updatedStreaks).map(s => s.current_count), 0);
        const finalExp = applyStreakBonus(baseExp, highestStreak);

        // Save log
        const logData = {
            ...formData,
            exp_gained: finalExp,
            streak_flags: {
                core_completed: updatedStreaks.core?.active || false,
                discipline_completed: updatedStreaks.discipline?.active || false,
                skill_completed: updatedStreaks.skill?.active || false,
            },
        };

        saveDailyLog(today, logData);
        updateStreaksHook(updatedStreaks);
        updateUserExp(finalExp);

        setCalculatedExp(finalExp);
        setSubmitted(true);

        // Show success animation
        setTimeout(() => {
            navigate('/');
        }, 2000);
    };

    if (submitted) {
        return (
            <Screen>
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-slideUp">
                    <div className="mb-6">
                        <Sparkles className="w-24 h-24 text-primary-400 mx-auto animate-pulse-fast" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">Daily Log Complete!</h2>
                    <p className="text-xl text-primary-400 mb-4">+{calculatedExp} EXP Earned</p>
                    <p className="text-gray-400">Redirecting to dashboard...</p>
                </div>
            </Screen>
        );
    }

    if (isLocked) {
        return (
            <Screen title="Daily Log" icon={Sword}>
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                    <Lock className="w-16 h-16 text-gray-500 mb-4" />
                    <h2 className="text-2xl font-bold text-white mb-2">Already Logged</h2>
                    <p className="text-gray-400">You've completed today's log!</p>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-6 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </Screen>
        );
    }

    return (
        <Screen title="⚔️ Daily Dungeon">
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Energy Level */}
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-3">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        Energy Level (1-5)
                    </label>
                    <div className="flex gap-2 justify-between">
                        {[1, 2, 3, 4, 5].map(level => (
                            <button
                                key={level}
                                type="button"
                                onClick={() => handleChange('energy_level', level)}
                                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${formData.energy_level === level
                                    ? 'bg-primary-600 text-white border-2 border-primary-400'
                                    : 'bg-gray-700 text-gray-400 border-2 border-transparent hover:border-gray-600'
                                    }`}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Mind */}
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                        <Brain className="w-4 h-4 text-purple-400" />
                        Mind Activity
                    </label>
                    <input
                        type="text"
                        value={formData.mind_activity}
                        onChange={(e) => handleChange('mind_activity', e.target.value)}
                        placeholder="e.g., Read 30 min, Meditation"
                        className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-primary-500 focus:outline-none"
                    />
                </div>

                {/* Body */}
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                        <Dumbbell className="w-4 h-4 text-red-400" />
                        Body Activity
                    </label>
                    <input
                        type="text"
                        value={formData.body_activity}
                        onChange={(e) => handleChange('body_activity', e.target.value)}
                        placeholder="e.g., Gym workout, Yoga"
                        className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-primary-500 focus:outline-none"
                    />
                </div>

                {/* Skill */}
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                        <Sword className="w-4 h-4 text-blue-400" />
                        Skill Activity
                    </label>
                    <input
                        type="text"
                        value={formData.skill_activity}
                        onChange={(e) => handleChange('skill_activity', e.target.value)}
                        placeholder="e.g., Coded for 2h, Practiced guitar"
                        className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-primary-500 focus:outline-none"
                    />
                </div>

                {/* Wealth */}
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                        <Coins className="w-4 h-4 text-yellow-400" />
                        Wealth Activity
                    </label>
                    <input
                        type="text"
                        value={formData.wealth_activity}
                        onChange={(e) => handleChange('wealth_activity', e.target.value)}
                        placeholder="e.g., Reviewed budget, Side project"
                        className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-primary-500 focus:outline-none"
                    />
                </div>

                {/* Discipline */}
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={formData.discipline_followed}
                            onChange={(e) => handleChange('discipline_followed', e.target.checked)}
                            className="w-6 h-6 rounded border-gray-700 text-primary-600 focus:ring-primary-500"
                        />
                        <Target className="w-5 h-5 text-green-400" />
                        <span className="text-sm font-semibold text-gray-300">
                            Followed my discipline rules today
                        </span>
                    </label>
                </div>

                {/* Social */}
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                        <Users className="w-4 h-4 text-pink-400" />
                        Social Activity
                    </label>
                    <input
                        type="text"
                        value={formData.social_activity}
                        onChange={(e) => handleChange('social_activity', e.target.value)}
                        placeholder="e.g., Called a friend, Team meeting"
                        className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-primary-500 focus:outline-none"
                    />
                </div>

                {/* Reflection */}
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                        💭 Daily Reflection
                    </label>
                    <textarea
                        value={formData.reflection}
                        onChange={(e) => handleChange('reflection', e.target.value)}
                        placeholder="What went well? What could improve?"
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-primary-500 focus:outline-none resize-none"
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-primary-600 to-primary-400 text-white font-bold text-lg rounded-xl hover:from-primary-700 hover:to-primary-500 transition-all transform hover:scale-105 active:scale-95"
                >
                    Complete Daily Log 🔥
                </button>
            </form>
        </Screen>
    );
};

export default DailyLog;
