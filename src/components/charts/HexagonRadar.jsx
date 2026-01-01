import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { LIFE_STATS, RANKS } from '../../utils/constants.js';

const HexagonRadar = ({ stats }) => {
    // Transform stats data for recharts
    const data = LIFE_STATS.map(stat => ({
        subject: stat.name,
        value: stats[stat.id]?.score || 0,
        fullMark: 100,
    }));

    // Get color based on average rank
    const getRankColor = () => {
        const scores = Object.values(stats).map(s => s.score || 0);
        const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;

        for (const [rank, config] of Object.entries(RANKS)) {
            if (avgScore >= config.min && avgScore <= config.max) {
                return config.color;
            }
        }
        return RANKS.F.color;
    };

    const rankColor = getRankColor();

    return (
        <div className="w-full h-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={data}>
                    <PolarGrid stroke="#374151" />
                    <PolarAngleAxis dataKey="subject" stroke="#9CA3AF" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#4B5563" tick={{ fill: '#6B7280', fontSize: 10 }} />
                    <Radar
                        name="Stats"
                        dataKey="value"
                        stroke={rankColor}
                        strokeWidth={2}
                        fill={rankColor}
                        fillOpacity={0.7}
                        animationDuration={1000}
                        animationEasing="ease-out"
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default HexagonRadar;
