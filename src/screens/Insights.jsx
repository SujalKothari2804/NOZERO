import React from 'react';
import Screen from '../components/layout/Screen.jsx';
import { useInsights } from '../hooks/useInsights.js';
import { Brain, AlertTriangle, TrendingUp, RefreshCw } from 'lucide-react';

const Insights = () => {
    const { weeklyPatterns, riskAlert, correlations, suggestedAction, loading, refreshInsights } = useInsights();

    if (loading) {
        return (
            <Screen title="Insights">
                <div className="flex flex-col items-center justify-center min-h-[60vh]">
                    <Brain className="w-16 h-16 text-primary-400 animate-pulse mb-4" />
                    <p className="text-gray-400">Analyzing patterns...</p>
                </div>
            </Screen>
        );
    }

    if (weeklyPatterns?.insufficient_data) {
        return (
            <Screen title="Insights">
                <div className="text-center py-12">
                    <Brain className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                    <h2 className="text-xl font-semibold text-white mb-2">Insufficient Data</h2>
                    <p className="text-gray-400 mb-4">Log at least 14 days to unlock ML insights</p>
                </div>
            </Screen>
        );
    }

    return (
        <Screen title="Insights">
            <div className="space-y-6">
                {/* Refresh Button */}
                <button
                    onClick={refreshInsights}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-sm text-gray-300 transition-all ml-auto"
                >
                    <RefreshCw className="w-4 h-4" />
                    Refresh
                </button>

                {/* Weekly Patterns */}
                {weeklyPatterns && !weeklyPatterns.insufficient_data && (
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <TrendingUp className="w-5 h-5 text-primary-400" />
                            <h2 className="text-lg font-semibold text-white">Weekly Patterns</h2>
                        </div>

                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-gray-400 mb-1">Peak Performance Days</p>
                                <p className="text-white font-medium">{weeklyPatterns.peakDays?.join(", ") || "Analyzing..."}</p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-400 mb-1">Burnout Risk</p>
                                <div className="flex items-center gap-2">
                                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${weeklyPatterns.burnoutRisk > 0.5 ? 'bg-danger/20 text-danger' : 'bg-success/20 text-success'
                                        }`}>
                                        {weeklyPatterns.burnoutRisk > 0.5 ? 'Elevated' : 'Low'}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2 border-t border-gray-700">
                                <p className="text-xs text-gray-500">{weeklyPatterns.insight}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Risk Alert */}
                {riskAlert && (
                    <div className={`rounded-xl border-2 p-5 ${riskAlert.riskLevel === 'HIGH'
                            ? 'bg-danger/10 border-danger'
                            : 'bg-warning/10 border-warning'
                        }`}>
                        <div className="flex items-start gap-3 mb-3">
                            <AlertTriangle className={`w-6 h-6 ${riskAlert.riskLevel === 'HIGH' ? 'text-danger' : 'text-warning'
                                }`} />
                            <div className="flex-1">
                                <h2 className="text-lg font-bold text-white mb-1">
                                    Streak Risk: {riskAlert.riskLevel}
                                </h2>
                                <p className="text-sm text-gray-400">
                                    Confidence: {Math.round(riskAlert.confidence)}%
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div>
                                <p className="text-xs text-gray-500 mb-1">Detected Issue</p>
                                <p className="text-white text-sm">{riskAlert.reason}</p>
                            </div>

                            <div className="pt-2 border-t border-gray-700/50">
                                <p className="text-xs text-gray-500">System analysis complete. Data window: 7 days</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Suggested Action */}
                {suggestedAction && suggestedAction.action !== "Continue current pattern" && (
                    <div className="bg-primary-500/10 rounded-xl border-2 border-primary-500 p-5">
                        <h2 className="text-sm font-semibold text-primary-400 mb-2">SUGGESTED ACTION</h2>
                        <p className="text-lg font-medium text-white mb-3">{suggestedAction.action}</p>
                        <div className="flex items-center gap-2">
                            <div className="px-3 py-1 bg-primary-600/20 rounded-full text-xs font-medium text-primary-300">
                                Priority: {suggestedAction.priority}
                            </div>
                        </div>
                    </div>
                )}

                {/* Behavioral Correlations */}
                {correlations && correlations.length > 0 && (
                    <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <Brain className="w-5 h-5 text-primary-400" />
                            <h2 className="text-lg font-semibold text-white">Behavioral Correlations</h2>
                        </div>

                        <div className="space-y-2">
                            {correlations.slice(0, 3).map((corr, idx) => (
                                <div key={idx} className="p-3 bg-gray-900/50 rounded-lg">
                                    <p className="text-sm text-gray-300">{corr.insight}</p>
                                    <div className="mt-1">
                                        <div className="w-full bg-gray-700 h-1 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-primary-500"
                                                style={{ width: `${Math.abs(corr.strength) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <p className="text-xs text-gray-500 mt-3">
                            Correlations calculated using Pearson coefficient. Minimum 14-day data window.
                        </p>
                    </div>
                )}

                {/* No Risk State */}
                {!riskAlert && weeklyPatterns && !weeklyPatterns.insufficient_data && (
                    <div className="bg-success/10 rounded-xl border border-success p-5 text-center">
                        <h3 className="text-success font-semibold mb-1">System Status: Stable</h3>
                        <p className="text-sm text-gray-400">No immediate risks detected. Continue current pattern.</p>
                    </div>
                )}

                {/* About ML */}
                <div className="bg-gray-900/50 rounded-xl border border-gray-800 p-4">
                    <p className="text-xs text-gray-500 leading-relaxed">
                        <strong className="text-gray-400">Privacy Note:</strong> All insights are generated locally in your browser.
                        No data is uploaded to any server. ML algorithms use simple statistical analysis and rule-based scoring.
                    </p>
                </div>
            </div>
        </Screen>
    );
};

export default Insights;
