export type ExerciseCategory = "strength" | "cardio" | "flexibility";
export type MuscleGroup = "chest" | "back" | "legs" | "shoulders" | "arms" | "core" | "full_body";
export type Equipment = "barbell" | "dumbbell" | "bodyweight" | "cable" | "machine" | "kettlebell" | "band" | "other";

export interface Exercise {
  id: number;
  name: string;
  category: ExerciseCategory;
  muscle_group: MuscleGroup;
  equipment: Equipment | null;
  instructions: string | null;
  created_at: string;
}

export interface WorkoutSession {
  id: number;
  started_at: string;
  completed_at: string | null;
  notes: string | null;
}

export interface WorkoutExercise {
  id: number;
  session_id: number;
  exercise_id: number;
  order_index: number;
  exercise?: Exercise;
}

export interface Set {
  id: number;
  workout_exercise_id: number;
  set_number: number;
  weight: number | null;
  reps: number | null;
  duration: number | null;
  distance: number | null;
  rest_seconds: number | null;
  completed: boolean;
}

export interface ActiveWorkoutState {
  sessionId: number | null;
  exercises: ActiveWorkoutExercise[];
  startedAt: Date | null;
}

export interface ActiveWorkoutExercise {
  workoutExerciseId: number | null;
  exercise: Exercise;
  sets: Omit<Set, "id" | "workout_exercise_id">[];
  notes: string;
}

export interface ProgressData {
  date: string;
  weight: number | null;
  volume: number;
  reps: number;
}

export interface PersonalBest {
  exerciseId: number;
  exerciseName: string;
  maxWeight: number;
  maxVolume: number;
  date: string;
}

export type TimePeriod = "week" | "month" | "year" | "all";
