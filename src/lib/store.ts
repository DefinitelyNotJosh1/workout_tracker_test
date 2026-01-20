import { create } from "zustand";
import type { Database } from "sql.js";
import type { Exercise, ActiveWorkoutState, ActiveWorkoutExercise } from "../types";

const ACTIVE_WORKOUT_STORAGE_KEY = "workout_tracker_active_workout";

interface AppState {
  // Database
  db: Database | null;
  setDb: (db: Database | null) => void;

  // Loading state
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Exercise library
  exercises: Exercise[];
  setExercises: (exercises: Exercise[]) => void;
  refreshExercises: () => void;

  // Active workout
  activeWorkout: ActiveWorkoutState;
  setActiveWorkout: (workout: ActiveWorkoutState) => void;
  startNewWorkout: (sessionId: number) => void;
  addExerciseToActiveWorkout: (exercise: Exercise) => void;
  removeExerciseFromActiveWorkout: (index: number) => void;
  updateWorkoutExerciseSets: (index: number, sets: ActiveWorkoutExercise["sets"]) => void;
  clearActiveWorkout: () => void;
  saveActiveWorkout: () => void;
  loadActiveWorkout: () => void;

  // Navigation
  currentRoute: string;
  setCurrentRoute: (route: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Database
  db: null,
  setDb: (db) => set({ db }),

  // Loading state
  isLoading: true,
  setIsLoading: (isLoading) => set({ isLoading }),

  // Exercise library
  exercises: [],
  setExercises: (exercises) => set({ exercises }),
  refreshExercises: () => {
    const { db } = get();
    if (!db) return;
    // Import dynamically to avoid circular dependency
    import("../db/queries").then(({ getExercises }) => {
      const exercises = getExercises(db);
      set({ exercises });
    });
  },

  // Active workout
  activeWorkout: {
    sessionId: null,
    exercises: [],
    startedAt: null,
  },
  setActiveWorkout: (workout) => {
    set({ activeWorkout: workout });
    get().saveActiveWorkout();
  },
  startNewWorkout: (sessionId) => {
    const workout = {
      sessionId,
      exercises: [],
      startedAt: new Date(),
    };
    set({ activeWorkout: workout });
    get().saveActiveWorkout();
  },
  addExerciseToActiveWorkout: (exercise) => {
    set((state) => ({
      activeWorkout: {
        ...state.activeWorkout,
        exercises: [
          ...state.activeWorkout.exercises,
          {
            workoutExerciseId: null,
            exercise,
            sets: [],
            notes: "",
          },
        ],
      },
    }));
    get().saveActiveWorkout();
  },
  removeExerciseFromActiveWorkout: (index) => {
    set((state) => ({
      activeWorkout: {
        ...state.activeWorkout,
        exercises: state.activeWorkout.exercises.filter((_, i) => i !== index),
      },
    }));
    get().saveActiveWorkout();
  },
  updateWorkoutExerciseSets: (index, sets) => {
    set((state) => {
      const newExercises = [...state.activeWorkout.exercises];
      newExercises[index].sets = sets;
      return {
        activeWorkout: {
          ...state.activeWorkout,
          exercises: newExercises,
        },
      };
    });
    get().saveActiveWorkout();
  },
  clearActiveWorkout: () => {
    set({
      activeWorkout: {
        sessionId: null,
        exercises: [],
        startedAt: null,
      },
    });
    get().saveActiveWorkout();
  },
  saveActiveWorkout: () => {
    const { activeWorkout } = get();
    const toSave = {
      ...activeWorkout,
      startedAt: activeWorkout.startedAt?.toISOString() || null,
    };
    localStorage.setItem(ACTIVE_WORKOUT_STORAGE_KEY, JSON.stringify(toSave));
  },
  loadActiveWorkout: async () => {
    const { db } = get();
    if (!db) return;

    // Try to restore from localStorage first
    const saved = localStorage.getItem(ACTIVE_WORKOUT_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.sessionId && parsed.startedAt) {
          // Check if this session still exists and is incomplete
          import("../db/queries").then(({ getWorkoutSession }) => {
            const session = getWorkoutSession(db, parsed.sessionId);
            if (session && !session.completed_at) {
              set({
                activeWorkout: {
                  ...parsed,
                  startedAt: new Date(parsed.startedAt),
                },
              });
            } else {
              // Session doesn't exist or is completed, clear it
              localStorage.removeItem(ACTIVE_WORKOUT_STORAGE_KEY);
            }
          });
        }
      } catch (e) {
        console.error("Failed to load saved workout:", e);
        localStorage.removeItem(ACTIVE_WORKOUT_STORAGE_KEY);
      }
    } else {
      // No saved workout, check database for incomplete sessions
      import("../db/queries").then(({ getRecentWorkoutSessions }) => {
        const recent = getRecentWorkoutSessions(db, 1);
        const incomplete = recent.find(s => !s.completed_at);
        if (incomplete) {
          import("../db/queries").then(({ getWorkoutExercises }) => {
            const workoutExercises = getWorkoutExercises(db, incomplete.id);
            import("../db/queries").then(({ getSets }) => {
              const exercisesWithSets: ActiveWorkoutExercise[] = workoutExercises.map((we) => ({
                workoutExerciseId: we.id,
                exercise: we.exercise,
                sets: getSets(db, we.id),
                notes: "",
              }));
              set({
                activeWorkout: {
                  sessionId: incomplete.id,
                  exercises: exercisesWithSets,
                  startedAt: new Date(incomplete.started_at),
                },
              });
            });
          });
        }
      });
    }
  },

  // Navigation
  currentRoute: "/",
  setCurrentRoute: (route) => set({ currentRoute: route }),
}));
