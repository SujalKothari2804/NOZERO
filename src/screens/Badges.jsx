import React, { useState } from 'react';
import Screen from '../components/layout/Screen.jsx';
import Icon from '../components/common/Icon.jsx';
import { useBadges } from '../hooks/useBadges.js';
import { POSITIVE_BADGES, SCAR_BADGES } from '../utils/constants.js';
import { Lock, Award, AlertTriangle } from 'lucide-react';

const Badges = () => {
    const { badges, activeScars, isBadgeUnlocked, getUnlockedCount, getTotalBadges } = useBadges();
    const [selectedBadge, setSelectedBadge] = useState(null);
    const [selectedScar, setSelectedScar] = useState(null);

    const unlockedCount = getUnlockedCount();
    const totalBadges = getTotalBadges();

    const getScarDaysRemaining = (scar) => {
        const now = new Date();
        const activeUntil = new Date(scar.active_until);
        const diff = Math.ceil((activeUntil - now) / (1000 * 60 * 60 * 24));
        return diff;
    };

    return (
        <Screen title="Badges & Scars" icon={Award}>
            <div className="space-y-8">
                {/* Progress */}
                <div className="bg-gradient-to-r from-primary-600 to-primary-400 rounded-xl p-4 text-white text-center">
                    <p className="text-sm font-medium opacity-90">Badge Progress</p>
                    <p className="text-3xl font-bold">{unlockedCount} / {totalBadges}</p>
                    <div className="mt-2 w-full bg-white/20 rounded-full h-2">
                        <div
                            className="bg-white h-2 rounded-full transition-all duration-500"
                            style={{ width: `${(unlockedCount / totalBadges) * 100}%` }}
                        ></div>
                    </div>
                </div>

                {/* Positive Badges */}
                <div>
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Award className="w-6 h-6 text-primary-400" />
                        Achievements
                    </h2>
                    <div className="grid grid-cols-2 gap-3">
                        {POSITIVE_BADGES.map(badge => {
                            const unlocked = isBadgeUnlocked(badge.id);

                            return (
                                <button
                                    key={badge.id}
                                    onClick={() => setSelectedBadge(unlocked ? badge : null)}
                                    className={`p-4 rounded-xl border-2 transition-all ${unlocked
                                        ? 'bg-primary-500/20 border-primary-500 hover:bg-primary-500/30'
                                        : 'bg-gray-800/30 border-gray-700 opacity-50'
                                        }`}
                                >
                                    <div className="mb-2">
                                        <Icon name={badge.icon} className="w-10 h-10 mx-auto text-primary-400" />
                                    </div>
                                    <p className="text-sm font-semibold text-white">{badge.name}</p>
                                    {!unlocked && (
                                        <div className="mt-2">
                                            <Lock className="w-4 h-4 text-gray-500 mx-auto" />
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Scar Badges */}
                {activeScars.length > 0 && (
                    <div>
                        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <AlertTriangle className="w-6 h-6 text-danger" />
                            Scars ({activeScars.length})
                        </h2>
                        <div className="space-y-3">
                            {activeScars.map(scarData => {
                                const scarInfo = SCAR_BADGES.find(s => s.id === scarData.id);
                                if (!scarInfo) return null;

                                const daysRemaining = getScarDaysRemaining(scarData);

                                return (
                                    <button
                                        key={scarData.id + scarData.unlocked_date}
                                        onClick={() => setSelectedScar({ ...scarInfo, ...scarData })}
                                        className="w-full p-4 rounded-xl border-2 border-danger bg-danger/10 hover:bg-danger/20 transition-all text-left"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Icon name={scarInfo.icon} className="w-8 h-8 text-danger" />
                                                <div>
                                                    <p className="text-sm font-semibold text-white">{scarInfo.name}</p>
                                                    <p className="text-xs text-gray-400">{scarData.reason}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs text-gray-400">Expires in</p>
                                                <p className="text-sm font-bold text-danger">{daysRemaining}d</p>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                        <p className="text-xs text-gray-500 mt-2 text-center">
                            Scars serve as reminders to stay disciplined. They will disappear after 30 days.
                        </p>
                    </div>
                )}

                {/* Badge Detail Modal */}
                {selectedBadge && (
                    <div
                        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedBadge(null)}
                    >
                        <div className="bg-gray-900 rounded-xl border-2 border-primary-500 p-6 max-w-sm w-full animate-slideUp">
                            <div className="text-center">
                                <div className="mb-4">
                                    <Icon name={selectedBadge.icon} className="w-16 h-16 mx-auto text-primary-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">{selectedBadge.name}</h3>
                                <p className="text-gray-300 text-sm mb-4">{selectedBadge.description}</p>
                                <div className="inline-block px-4 py-2 bg-success/20 border border-success rounded-lg">
                                    <p className="text-xs text-success font-semibold">✓ UNLOCKED</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Scar Detail Modal */}
                {selectedScar && (
                    <div
                        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedScar(null)}
                    >
                        <div className="bg-gray-900 rounded-xl border-2 border-danger p-6 max-w-sm w-full animate-slideUp">
                            <div className="text-center">
                                <div className="mb-4">
                                    <Icon name={selectedScar.icon} className="w-16 h-16 mx-auto text-danger" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">{selectedScar.name}</h3>
                                <p className="text-gray-300 text-sm mb-2">{selectedScar.description}</p>
                                <p className="text-xs text-gray-400 mb-4">Reason: {selectedScar.reason}</p>
                                <div className="inline-block px-4 py-2 bg-danger/20 border border-danger rounded-lg">
                                    <p className="text-xs text-danger font-semibold">
                                        Active for {getScarDaysRemaining(selectedScar)} more days
                                    </p>
                                </div>
                                <p className="text-xs text-gray-500 mt-4">
                                    Learn from this and come back stronger.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Screen>
    );
};

export default Badges;
