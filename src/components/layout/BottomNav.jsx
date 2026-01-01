import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Sword, BarChart3, Award, Brain } from 'lucide-react';

const BottomNav = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const tabs = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/daily-log', icon: Sword, label: 'Log' },
        { path: '/insights', icon: Brain, label: 'Insights' },
        { path: '/weekly-review', icon: BarChart3, label: 'Weekly' },
        { path: '/badges', icon: Award, label: 'Badges' },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 z-50">
            <div className="max-w-screen-md mx-auto flex items-center justify-around px-2 py-3">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = location.pathname === tab.path;

                    return (
                        <button
                            key={tab.path}
                            onClick={() => navigate(tab.path)}
                            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${isActive
                                ? 'text-primary-400 bg-primary-500/20'
                                : 'text-gray-500 hover:text-gray-300'
                                }`}
                        >
                            <Icon className={`w-6 h-6 ${isActive ? 'animate-pulse-fast' : ''}`} />
                            <span className="text-xs font-medium">{tab.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default BottomNav;
