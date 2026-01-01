import { useState, useEffect } from 'react';
import { generateInsights } from '../services/insights.js';

const CACHE_KEY = 'ascendant_insights_cache';
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

export const useInsights = () => {
    const [insights, setInsights] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadInsights();
    }, []);

    const loadInsights = () => {
        setLoading(true);

        // Check cache
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            const { data, timestamp } = JSON.parse(cached);
            if (Date.now() - timestamp < CACHE_TTL) {
                setInsights(data);
                setLoading(false);
                return;
            }
        }

        // Generate fresh insights
        setTimeout(() => {
            const freshInsights = generateInsights();
            setInsights(freshInsights);

            // Cache results
            localStorage.setItem(CACHE_KEY, JSON.stringify({
                data: freshInsights,
                timestamp: Date.now(),
            }));

            setLoading(false);
        }, 100); // Small delay to avoid blocking UI
    };

    const refreshInsights = () => {
        localStorage.removeItem(CACHE_KEY);
        loadInsights();
    };

    return {
        weeklyPatterns: insights?.weeklyPatterns || null,
        riskAlert: insights?.riskAlert || null,
        correlations: insights?.correlations || [],
        suggestedAction: insights?.suggestedAction || null,
        loading,
        refreshInsights,
    };
};
