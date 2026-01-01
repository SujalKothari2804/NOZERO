import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Screen from '../components/layout/Screen.jsx';
import ExpBar from '../components/common/ExpBar.jsx';
import StreakIndicator from '../components/common/StreakIndicator.jsx';
import HexagonRadar from '../components/charts/HexagonRadar.jsx';
import { useStats } from '../hooks/useStats.js';
import { useStreaks } from '../hooks/useStreaks.js';
import { getUserData, getDailyLog } from '../services/storage.js';
import { getTodayString } from '../utils/dateHelpers.js';
import { STREAK_TYPES } from '../utils/constants.js';
import { ChevronRight, TrendingUp, Shield, AlertCircle } from 'lucide-react';

const Dashboard = () => {
    const { stats } = useStats();
    const { streaks, atRisk, isAnyStreakActive } = useStreaks();
    const [userData, setUserData] = useState(getUserData());
    const [todayLog, setTodayLog] = useState(null);

    useEffect(() => {
        const log = getDailyLog(getTodayString());
        setTodayLog(log);
        setUserData(getUserData());
    }, []);

    const todayExp = todayLog?.exp_gained || 0;
    const hasAnyRisk = Object.values(atRisk).some(risk => risk);
    const isLogged = todayLog !== null;

    return (
        <Screen>
            {/* Header Level Display - Redesigned */}
            <div className="relative mb-8 animate-slideUp">
                <div className="relative">
                    {/* Hexagonal backdrop glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-primary-500/10 to-transparent blur-2xl"></div>

                    {/* Main container */}
                    <div className="relative bg-gradient-to-br from-gray-800 via-gray-900 to-black border-2 border-primary-500/30 rounded-2xl p-6 overflow-hidden">
                        {/* Geometric background pattern */}
                        <div className="absolute inset-0 opacity-5">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 rounded-full blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-600 rounded-full blur-3xl"></div>
                        </div>

                        {/* Content */}
                        <div className="relative text-center">
                            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Current Level</p>
                            <p className="text-6xl font-bold font-stats text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-300 to-primary-500 mb-1">
                                {userData.level}
                            </p>
                            <div className="inline-flex items-center gap-2 px-4 py-1 bg-primary-500/10 border border-primary-500/30 rounded-full">
                                <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></div>
                                <p className="text-xs font-medium text-primary-300 font-stats">{userData.totalExp} EXP</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* EXP Bar */}
            <div className="mb-6 bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                <ExpBar current={todayExp} max={100} />
                {!isLogged && (
                    <Link to="/daily-log" className="block mt-3">
                        <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition-all">
                            Log Today's Activities →
                        </button>
                    </Link>
                )}
            </div>

            {/* Status Card */}
            <div className={`mb-6 p-4 rounded-xl border-2 ${hasAnyRisk
                ? 'bg-warning/10 border-warning'
                : isLogged
                    ? 'bg-success/10 border-success'
                    : 'bg-gray-800/50 border-gray-700'
                }`}>
                <div className="flex items-center gap-3">
                    {hasAnyRisk ? (
                        <>
                            <AlertCircle className="w-8 h-8 text-warning" />
                            <div>
                                <p className="font-semibold text-warning">⚠️ Streak at Risk!</p>
                                <p className="text-sm text-gray-300">Log today to maintain your progress</p>
                            </div>
                        </>
                    ) : isLogged ? (
                        <>
                            <Shield className="w-8 h-8 text-success" />
                            <div>
                                <p className="font-semibold text-success">✅ Safe & Logged</p>
                                <p className="text-sm text-gray-300">Great job today!</p>
                            </div>
                        </>
                    ) : (
                        <>
                            <TrendingUp className="w-8 h-8 text-gray-400" />
                            <div>
                                <p className="font-semibold text-gray-300">Ready to Log</p>
                                <p className="text-sm text-gray-400">Start your day right</p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Streaks Section */}
            <div className="mb-6">
                <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2 font-heading">
                    🔥 Active Streaks
                </h2>
                <div className="space-y-3">
                    {Object.entries(STREAK_TYPES).map(([key, streakType]) => (
                        <StreakIndicator
                            key={key}
                            streakData={streaks[streakType.id] || { current_count: 0, highest_count: 0, active: false }}
                            name={streakType.name}
                            iconName={streakType.icon}
                            atRisk={atRisk[streakType.id] || false}
                        />
                    ))}
                </div>
            </div>

            {/* Quick Stats Preview */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2 font-heading">
                        Performance Overview
                    </h2>
                    <Link to="/weekly-review" className="text-primary-400 text-sm font-medium flex items-center gap-1 hover:text-primary-300">
                        View Full
                        <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>
                <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-4">
                    <HexagonRadar stats={stats} />
                </div>
            </div>
        </Screen>
    );
};

export default Dashboard;
