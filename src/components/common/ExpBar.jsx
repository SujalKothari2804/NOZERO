import React from 'react';

const ExpBar = ({ current, max = 100, showLabel = true, animated = true }) => {
    const percentage = Math.min((current / max) * 100, 100);

    return (
        <div className="w-full">
            {showLabel && (
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-gray-300">Daily EXP</span>
                    <span className="text-sm font-bold text-primary-400">
                        {current}/{max}
                    </span>
                </div>
            )}

            <div className="relative w-full h-3 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                <div
                    className={`h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all ${animated ? 'duration-1000 ease-out' : ''
                        } ${percentage > 80 ? 'animate-glow' : ''}`}
                    style={{ width: `${percentage}%` }}
                >
                    {percentage > 80 && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse-fast"></div>
                    )}
                </div>
            </div>

            {percentage === 100 && (
                <div className="text-center mt-1">
                    <span className="text-xs text-yellow-400 animate-pulse">🔥 MAX EXP!</span>
                </div>
            )}
        </div>
    );
};

export default ExpBar;
