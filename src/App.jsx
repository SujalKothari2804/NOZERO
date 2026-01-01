import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BottomNav from './components/layout/BottomNav.jsx';
import Dashboard from './screens/Dashboard.jsx';
import DailyLog from './screens/DailyLog.jsx';
import WeeklyReview from './screens/WeeklyReview.jsx';
import Badges from './screens/Badges.jsx';
import Insights from './screens/Insights.jsx';
import { registerServiceWorker } from './utils/pwa.js';
import './index.css';

function App() {
    useEffect(() => {
        // Register service worker for PWA
        registerServiceWorker();
    }, []);
    return (
        <Router>
            <div className="min-h-screen bg-black text-white">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/daily-log" element={<DailyLog />} />
                    <Route path="/weekly-review" element={<WeeklyReview />} />
                    <Route path="/badges" element={<Badges />} />
                    <Route path="/insights" element={<Insights />} />
                </Routes>
                <BottomNav />
            </div>
        </Router>
    );
}

export default App;
