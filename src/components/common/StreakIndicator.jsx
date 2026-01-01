import React from 'react';
import { Flame, AlertTriangle } from 'lucide-react';
import Icon from './Icon.jsx';

const StreakIndicator = ({ streakData, name, iconName, atRisk = false }) => {
    const { current_count, highest_count, active } = streakData;
    const hasStreak = current_count > 0;

    return (
        <div className={`p-4 rounded-xl border-2 transition-all ${atRisk
            ? 'border-warning bg-warning/10 animate-pulse'
            : hasStreak && active
                ? 'border-primary-500 bg-primary-500/10'
                : 'border-gray-700 bg-gray-800/50'
            }`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Icon name={iconName} className="w-6 h-6 text-primary-400" />
                    <div>
                        <p className="text-sm font-medium text-gray-300">{name}</p>
                        <div className="flex items-center gap-2 mt-1">
                            {hasStreak && active ? (
                                <Flame className="w-4 h-4 text-orange-500 animate-pulse-fast" />
                            ) : (
                                <Flame className="w-4 h-4 text-gray-600" />
                            )}
                            <span className={`text-lg font-bold ${hasStreak ? 'text-white' : 'text-gray-500'
                                }`}>
                                {current_count} days
                            </span>
                        </div>
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-xs text-gray-500">Best</p>
                    <p className="text-sm font-semibold text-gray-400">{highest_count}</p>
                </div>
            </div>

            {atRisk && (
                <div className="mt-2 flex items-center gap-1 text-warning text-xs">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Log today to keep streak!</span>
                </div>
            )}
        </div>
    );
};

export default StreakIndicator;
