import React from 'react';
import { RANKS } from '../../utils/constants.js';

const RankBadge = ({ rank, size = 'md', showGlow = false }) => {
    const config = RANKS[rank] || RANKS.F;
    const isSRank = rank === 'S';

    const sizeClasses = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-12 h-12 text-lg',
        lg: 'w-16 h-16 text-2xl',
    };

    // S-rank gets special gold glow
    const glowStyle = showGlow && isSRank ? {
        boxShadow: `0 0 20px rgba(255, 215, 0, 0.6), 0 0 40px rgba(255, 215, 0, 0.3)`,
        animation: 'pulse 2s ease-in-out infinite'
    } : {};

    return (
        <div
            className={`${sizeClasses[size]} rounded-lg font-bold flex items-center justify-center border-2 transition-all`}
            style={{
                backgroundColor: config.color + '20',
                borderColor: config.color,
                color: config.color,
                ...glowStyle
            }}
        >
            {rank}
        </div>
    );
};

export default RankBadge;
