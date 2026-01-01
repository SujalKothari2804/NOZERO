# ASCENDANT: Life OS 🚀

**Progressive Web App with ML-Powered Lifestyle Tracking**

Transform your daily routine into an RPG experience with behavioral insights. Track stats, build streaks, earn badges, and receive ML predictions—all running locally in your browser.

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![PWA](https://img.shields.io/badge/PWA-enabled-green)
![ML](https://img.shields.io/badge/ML-local_only-purple)
![React](https://img.shields.io/badge/react-18.2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 🎮 Features

### 🆕 **V2.0: ASCENDANT Upgrade**

**Progressive Web App**
- Install as standalone app on Android/iOS
- Offline-first (works without internet)
- Service worker caching
- Fast load times (< 2 seconds)

**ML Insights (100% Local)**
- Habit cycle detection (peak days, burnout risks)
- Streak break prediction with confidence scoring
- Behavioral stat correlations
- Single-action corrective recommendations
- Privacy-first: zero cloud ML, all browser-based

---

### Core Gameplay
- **6 Life Stats**: Mind, Body, Skill, Wealth, Discipline, Social
- **Rank System**: F → E → D → C → B → A → S
- **Daily EXP**: Earn up to 100 EXP per day
- **Level Progression**: Level up based on total EXP earned
- **Hexagonal Radar Chart**: Visual stat representation

### Streak System
- **Core Life Streak**: Log all 6 stats daily
- **Discipline Streak**: Follow your rules consistently
- **Skill Streak**: Work on skills every day
- **Fire Indicators**: Active streaks show flames 🔥
- **Risk Warnings**: Get alerts when streaks are at risk

### Gamification
- **Positive Badges**: No-Zero Day, 7-Day Streak, Elite Rank, Perfect Week
- **Scar Badges**: Visible consequences for broken streaks (30-day duration)
- **Casualty System**: EXP penalties and rank drops for major failures
- **Streak Bonuses**: Earn EXP multipliers at 7, 14, 30, 60 days

### UI/UX
- **Mobile-First Design**: Bottom navigation, thumb-friendly
- **Dark Theme**: Solo Leveling-inspired aesthetic
- **Glow Effects**: Premium animations and visual feedback
- **Offline-First**: LocalStorage persistence, no internet required

---

## 🚀 Quick Start

### Installation

```bash
cd d:/NOZERO
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## 📱 Screens

### 1. **Home Dashboard** (/)
- Current level and total EXP
- Daily EXP progress bar
- Active streaks with fire indicators
- Risk status (Safe / At Risk)
- Quick stats preview

### 2. **Daily Dungeon Log** (/daily-log)
- Energy level selector (1-5)
- Input fields for all 6 stats
- Discipline checkbox
- Daily reflection
- EXP calculation on submit
- Lock mechanism (one submission per day)

### 3. **Weekly Review** (/weekly-review)
- Hexagonal radar chart
- Individual stat cards with ranks
- Rank change indicators (↑↓)
- Highest/lowest stat insights
- Weekly reflection input

### 4. **Badges & Scars** (/badges)
- Achievement gallery (locked/unlocked)
- Active scar badges section
- Progress tracker (X/Y badges)
- Detail modals with descriptions

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18 + Vite |
| **Styling** | Tailwind CSS |
| **Routing** | React Router DOM |
| **Charts** | Recharts (Hexagon Radar) |
| **Icons** | Lucide React |
| **State** | React Hooks + LocalStorage |
| **Build** | Vite 7 |

---

## 📊 Data Model

### Daily Log
```javascript
{
  date: "2026-01-01",
  energy_level: 4,
  mind_activity: "Read for 30 min",
  body_activity: "Gym workout",
  skill_activity: "Coded for 2h",
  wealth_activity: "Reviewed budget",
  discipline_followed: true,
  social_activity: "Called friend",
  exp_gained: 90,
  reflection: "Great productive day!",
  streak_flags: {
    core_completed: true,
    discipline_completed: true,
    skill_completed: true
  }
}
```

### Stats
```javascript
{
  mind: { score: 85, rank: 'A' },
  body: { score: 72, rank: 'B' },
  skill: { score: 95, rank: 'S' },
  // ... other stats
}
```

### Streaks
```javascript
{
  core: { current_count: 14, highest_count: 30, active: true },
  discipline: { current_count: 7, highest_count: 14, active: true },
  skill: { current_count: 21, highest_count: 21, active: true }
}
```

---

## 🎯 Rank Thresholds

| Rank | Score Range | Color |
|------|-------------|-------|
| **S** | 95-100 | Gold ✨ |
| **A** | 85-94 | Silver |
| **B** | 70-84 | Bronze |
| **C** | 55-69 | Blue |
| **D** | 40-54 | Purple |
| **E** | 20-39 | Light Purple |
| **F** | 0-19 | Red |

---

## 🔥 EXP Calculation

### Base EXP
- Each stat activity: **10 EXP**
- Discipline bonus: **+20 EXP**
- Reflection (10+ chars): **+10 EXP**
- **Max daily**: 100 EXP

### Streak Bonuses
- 7 days: **1.1x multiplier** (10% bonus)
- 14 days: **1.2x multiplier** (20% bonus)
- 30 days: **1.3x multiplier** (30% bonus)
- 60 days: **1.5x multiplier** (50% bonus)

---

## 💾 Data Persistence

All data is stored in browser **LocalStorage**:
- Daily logs
- Stats
- Streaks
- Badges
- Scars
- User progress

### Export/Import
*(Coming soon)* Use the browser console:
```javascript
// Export
const data = JSON.stringify(localStorage);
console.log(data);

// Import
// Copy exported data, then reload
```

---

## 🎨 Design Philosophy

### Solo Leveling Aesthetic
- **Dark theme**: Black backgrounds with subtle gradients
- **Purple/Blue accents**: Primary colors inspired by the series
- **Glow effects**: Premium feel for achievements
- **Mobile-optimized**: Thumb zones, large touch targets

### Gamification Principles
- **Visible progress**: Charts, bars, indicators
- **Positive reinforcement**: Badges, EXP gains, level ups
- **Meaningful consequences**: Scars, not just missed days
- **Long-term motivation**: Streak milestones, rank progression

---

## 🛠️ Development

### Project Structure
```
src/
├── components/
│   ├── charts/
│   │   └── HexagonRadar.jsx
│   ├── common/
│   │   ├── ExpBar.jsx
│   │   ├── RankBadge.jsx
│   │   └── StreakIndicator.jsx
│   └── layout/
│       ├── BottomNav.jsx
│       └── Screen.jsx
├── screens/
│   ├── Dashboard.jsx
│   ├── DailyLog.jsx
│   ├── WeeklyReview.jsx
│   └── Badges.jsx
├── services/
│   ├── storage.js
│   └── gamification.js
├── hooks/
│   ├── useStats.js
│   ├── useStreaks.js
│   └── useBadges.js
├── utils/
│   ├── constants.js
│   └── dateHelpers.js
├── App.jsx
└── main.jsx
```

### Add New Features
1. **New Badge**: Add to `POSITIVE_BADGES` in `constants.js`
2. **New Stat**: Update `LIFE_STATS` array
3. **New Streak Type**: Add to `STREAK_TYPES` object
4. **Custom Calculation**: Modify `gamification.js`

---

## 🐛 Troubleshooting

### Data not persisting?
- Check browser LocalStorage is enabled
- Clear cache and reload
- Use same browser/device

### Charts not showing?
- Ensure recharts is installed: `npm install recharts`
- Check console for errors

### Styles broken?
- Run `npm install -D tailwindcss postcss autoprefixer`
- Verify `tailwind.config.js` exists

---

## 🚀 Future Enhancements

- [ ] Multi-user authentication (Firebase/Supabase)
- [ ] Cloud sync across devices
- [ ] Rank protection tokens (use at 14, 30, 60 days)
- [ ] Social leaderboards
- [ ] Custom stat names
- [ ] Export/import UI
- [ ] Dark/light theme toggle
- [ ] Notification reminders
- [ ] Weekly summary emails
- [ ] Achievement sharing

---

## 📝 License

MIT License - Feel free to use and modify!

---

## 🙌 Credits

**Inspired by**: Solo Leveling (Webtoon/Anime)  
**Built with**: React, Tailwind CSS, Recharts  
**Concept**: Personal operating system for life gamification  

---

**Start your journey. Level up your life. No Zero Days. 🔥**
