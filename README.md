# Workout Tracker

A fully-featured workout tracking web app built with React, TypeScript, and SQLite (via sql.js for browser-based storage).

## Features

- **Dashboard** - Overview of workout stats, recent sessions, and personal bests
- **Workout Logging** - Start workouts, add exercises, log sets (weight, reps, rest)
- **Exercise Library** - Browse 50+ exercises with search and filters
- **Progress Tracking** - Visualize strength gains over time with charts
- **Active Workout Persistence** - Your workout is saved even if you close the browser
- **Offline-First** - All data stored locally in your browser

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **sql.js** - SQLite compiled to WebAssembly for in-browser database
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - Reusable UI components
- **Zustand** - State management
- **React Router v6** - Navigation
- **date-fns** - Date formatting

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173/`

## How to Use

1. **Start a Workout** - Go to the "Log Workout" tab and click "Start New Workout"
2. **Add Exercises** - Select exercises from the dropdown and add them to your workout
3. **Log Sets** - Enter weight, reps, and rest time for each set
4. **Complete Workout** - Click the "Complete" button when finished
5. **View Progress** - Check the "Progress" tab to see your strength gains over time

## Data Management

All data is stored locally in your browser using:
- **localStorage** - For the SQLite database file
- **sql.js** - For database operations

### Reset All Data

To clear all workout data, scroll to the bottom of any page and click **"Reset All Data"**. This will:
- Clear all workouts from the database
- Reset all statistics
- Remove exercise history

⚠️ **This action cannot be undone!**

## Project Structure

```
src/
├── components/
│   └── ui/           # shadcn/ui components
├── db/
│   ├── schema.sql    # Database schema
│   ├── init.ts       # Database initialization
│   └── queries.ts    # Database queries
├── lib/
│   ├── store.ts      # Zustand state store
│   └── utils.ts      # Utility functions
├── pages/
│   └── MainApp.tsx   # Main app with tabs
└── types/
    └── index.ts      # TypeScript types
```

## Database Schema

```sql
-- Exercises library
exercises (id, name, category, muscle_group, equipment, instructions)

-- Workout sessions
workout_sessions (id, started_at, completed_at, notes)

-- Exercises in a workout
workout_exercises (id, session_id, exercise_id, order_index)

-- Individual sets
sets (id, workout_exercise_id, set_number, weight, reps, duration, distance, rest_seconds, completed)
```

## License

MIT
