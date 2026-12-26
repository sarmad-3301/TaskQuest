# TaskQuest

A gamified task manager that turns everyday to-dos into quests. Complete tasks to earn XP and coins, level up, build streaks, unlock achievements, and track your progress on a stats screen.

Built with React 19, TypeScript, Tailwind CSS v4, and Vite 8, and packaged for Android with Capacitor.

## Features

- Create quests with title, description, category, priority, due date, and subtasks
- Categories: Work, Personal, Health, Study, and Home
- Priorities with different XP and coin rewards: Low, Medium, and High
- Subtask checklists that add bonus XP
- Level system with an XP progress bar and coin and gem currency
- Daily streak tracking
- Eight unlockable achievements
- Reward popup with confetti animation on completions, level-ups, and achievements
- Stats screen with totals, achievements, and progress ring
- Persistent state in `localStorage`, so quests and progress survive reloads
- Responsive mobile-first layout with animated transitions powered by Framer Motion
- Installable Android build through Capacitor

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS v4, custom CSS |
| Animation | Framer Motion |
| Icons | lucide-react |
| Build | Vite 8, TypeScript 7 |
| Mobile | Capacitor 8, Android |
| State | React hooks, localStorage |
| Linting | Oxlint |

## Getting started

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

### Production web build

```bash
npm run build
npm run preview
```

### Android build

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

You need Android Studio or the Android SDK with `ANDROID_HOME` set, or an `android/local.properties` file pointing to your SDK.

## How the gamification works

- Each task awards XP based on priority, plus 3 XP per subtask
- Coins are awarded by priority: low = 2, medium = 5, high = 12
- XP needed for the next level scales by 1.25 per level, capped at level 99
- Gems are awarded on level-up
- Completing at least one task per day extends the streak
- Achievements unlock automatically for first completions, streaks, levels, task counts, and coins

The rules are implemented in [`src/lib/gamification.ts`](src/lib/gamification.ts), and state management is in [`src/lib/store.ts`](src/lib/store.ts).

## Project structure

```text
src/
  App.tsx                 # Main shell, navigation, task views
  components/             # Task cards, modal, badges, counters, rewards
  screens/StatsScreen.tsx # Profile stats and achievements
  lib/
    gamification.ts       # XP, coins, levels, streaks, achievements
    store.ts              # localStorage-backed task and profile store
  types.ts                # Task, profile, and achievement types
```

## Notes

TaskQuest stores its data locally in the browser or WebView. There is no backend account system in this version.
