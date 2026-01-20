import type { Exercise, WorkoutSession, WorkoutExercise, Set, ProgressData, PersonalBest } from "../types";

export function getExercises(db: any): Exercise[] {
  const stmt = db.prepare("SELECT * FROM exercises ORDER BY name");
  const results: Exercise[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject();
    results.push(row as Exercise);
  }
  stmt.free();
  return results;
}

export function getExerciseById(db: any, id: number): Exercise | null {
  const stmt = db.prepare("SELECT * FROM exercises WHERE id = ?");
  stmt.bind([id]);
  if (stmt.step()) {
    const result = stmt.getAsObject() as Exercise;
    stmt.free();
    return result;
  }
  stmt.free();
  return null;
}

export function searchExercises(
  db: any,
  query: string,
  category?: string,
  muscleGroup?: string
): Exercise[] {
  let sql = "SELECT * FROM exercises WHERE 1=1";
  const params: any[] = [];

  if (query) {
    sql += " AND name LIKE ?";
    params.push(`%${query}%`);
  }
  if (category) {
    sql += " AND category = ?";
    params.push(category);
  }
  if (muscleGroup) {
    sql += " AND muscle_group = ?";
    params.push(muscleGroup);
  }

  sql += " ORDER BY name";

  const stmt = db.prepare(sql);
  if (params.length > 0) {
    stmt.bind(params);
  }
  const results: Exercise[] = [];
  while (stmt.step()) {
    results.push(stmt.getAsObject() as Exercise);
  }
  stmt.free();
  return results;
}

export function insertExercise(
  db: any,
  exercise: Omit<Exercise, "id" | "created_at">
): Exercise {
  const stmt = db.prepare(`
    INSERT INTO exercises (name, category, muscle_group, equipment, instructions)
    VALUES (?, ?, ?, ?, ?)
  `);
  stmt.bind([
    exercise.name,
    exercise.category,
    exercise.muscle_group,
    exercise.equipment,
    exercise.instructions,
  ]);
  stmt.step();
  stmt.free();

  const id = db.exec("SELECT last_insert_rowid() as id")[0].values[0][0] as number;
  return {
    id,
    ...exercise,
    created_at: new Date().toISOString(),
  };
}

export function updateExercise(
  db: any,
  id: number,
  exercise: Partial<Omit<Exercise, "id" | "created_at">>
): void {
  const updates: string[] = [];
  const params: any[] = [];

  if (exercise.name !== undefined) {
    updates.push("name = ?");
    params.push(exercise.name);
  }
  if (exercise.category !== undefined) {
    updates.push("category = ?");
    params.push(exercise.category);
  }
  if (exercise.muscle_group !== undefined) {
    updates.push("muscle_group = ?");
    params.push(exercise.muscle_group);
  }
  if (exercise.equipment !== undefined) {
    updates.push("equipment = ?");
    params.push(exercise.equipment);
  }
  if (exercise.instructions !== undefined) {
    updates.push("instructions = ?");
    params.push(exercise.instructions);
  }

  if (updates.length === 0) return;

  params.push(id); // Add id for WHERE clause

  const sql = `UPDATE exercises SET ${updates.join(", ")} WHERE id = ?`;
  const stmt = db.prepare(sql);
  stmt.bind(params);
  stmt.step();
  stmt.free();
}

export function deleteExercise(db: any, id: number): void {
  const stmt = db.prepare("DELETE FROM exercises WHERE id = ?");
  stmt.bind([id]);
  stmt.step();
  stmt.free();
}

// Workout Sessions
export function createWorkoutSession(db: any, startedAt?: string): WorkoutSession {
  const startTime = startedAt || new Date().toISOString();
  const stmt = db.prepare("INSERT INTO workout_sessions (started_at) VALUES (?)");
  stmt.bind([startTime]);
  stmt.step();
  stmt.free();

  const id = db.exec("SELECT last_insert_rowid() as id")[0].values[0][0] as number;
  const sessionStmt = db.prepare("SELECT id, started_at, completed_at, notes FROM workout_sessions WHERE id = ?");
  sessionStmt.bind([id]);
  sessionStmt.step();
  const row = sessionStmt.getAsObject() as any;
  if (row.completed_at && row.completed_at.startsWith('null')) {
    row.completed_at = null;
  }
  sessionStmt.free();
  return row as WorkoutSession;
}

// Helper to ensure date string has 'Z' suffix for UTC
function ensureUTC(dateString: string | null): string | null {
  if (!dateString) return null;
  // If the date doesn't end with 'Z' and doesn't have timezone info, append 'Z'
  if (!dateString.endsWith('Z') && !dateString.includes('+') && !dateString.includes('T00:00:00')) {
    return dateString + 'Z';
  }
  return dateString;
}

export function getWorkoutSession(db: any, id: number): WorkoutSession | null {
  const stmt = db.prepare("SELECT id, started_at, completed_at, notes FROM workout_sessions WHERE id = ?");
  stmt.bind([id]);
  if (stmt.step()) {
    const row = stmt.getAsObject() as any;
    if (row.completed_at && row.completed_at.startsWith('null')) {
      row.completed_at = null;
    }
    // Fix timezone for existing data
    row.started_at = ensureUTC(row.started_at);
    row.completed_at = ensureUTC(row.completed_at);
    stmt.free();
    return row as WorkoutSession;
  }
  stmt.free();
  return null;
}

export function getRecentWorkoutSessions(db: any, limit: number = 10): WorkoutSession[] {
  const stmt = db.prepare(`
    SELECT id,
           started_at,
           completed_at,
           notes
    FROM workout_sessions
    ORDER BY started_at DESC
    LIMIT ?
  `);
  stmt.bind([limit]);
  const results: WorkoutSession[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject() as any;
    // Convert completed_at to null if it's null in database
    if (row.completed_at && row.completed_at.startsWith('null')) {
      row.completed_at = null;
    }
    // Fix timezone for existing data
    row.started_at = ensureUTC(row.started_at);
    row.completed_at = ensureUTC(row.completed_at);
    results.push(row as WorkoutSession);
  }
  stmt.free();
  return results;
}

export function updateWorkoutSession(
  db: any,
  id: number,
  updates: Partial<Pick<WorkoutSession, "started_at" | "completed_at" | "notes">>
): void {
  const setClause: string[] = [];
  const params: any[] = [];

  if (updates.started_at !== undefined) {
    setClause.push("started_at = ?");
    params.push(updates.started_at);
  }
  if (updates.completed_at !== undefined) {
    setClause.push("completed_at = ?");
    params.push(updates.completed_at);
  }
  if (updates.notes !== undefined) {
    setClause.push("notes = ?");
    params.push(updates.notes);
  }

  if (setClause.length === 0) return;

  params.push(id); // Add id for WHERE clause

  const sql = `UPDATE workout_sessions SET ${setClause.join(", ")} WHERE id = ?`;
  const stmt = db.prepare(sql);
  stmt.bind(params);
  stmt.step();
  stmt.free();
}

export function deleteWorkoutSession(db: any, id: number): void {
  db.exec("PRAGMA foreign_keys = ON");
  const stmt = db.prepare("DELETE FROM workout_sessions WHERE id = ?");
  stmt.bind([id]);
  stmt.step();
  stmt.free();
}

// Workout Exercises
export function addExerciseToWorkout(
  db: any,
  sessionId: number,
  exerciseId: number,
  orderIndex: number
): WorkoutExercise {
  const stmt = db.prepare(`
    INSERT INTO workout_exercises (session_id, exercise_id, order_index)
    VALUES (?, ?, ?)
  `);
  stmt.bind([sessionId, exerciseId, orderIndex]);
  stmt.step();
  stmt.free();

  const id = db.exec("SELECT last_insert_rowid() as id")[0].values[0][0] as number;
  return {
    id,
    session_id: sessionId,
    exercise_id: exerciseId,
    order_index: orderIndex,
  };
}

export function getWorkoutExercises(db: any, sessionId: number): (WorkoutExercise & { exercise: Exercise })[] {
  const stmt = db.prepare(`
    SELECT we.*, e.name as exercise_name, e.category as exercise_category,
           e.muscle_group as exercise_muscle_group, e.equipment as exercise_equipment,
           e.instructions as exercise_instructions,
           datetime(e.created_at) || 'Z' as exercise_created_at
    FROM workout_exercises we
    JOIN exercises e ON we.exercise_id = e.id
    WHERE we.session_id = ?
    ORDER BY we.order_index
  `);
  stmt.bind([sessionId]);
  const results: (WorkoutExercise & { exercise: Exercise })[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject() as any;
    const exercise: Exercise = {
      id: row.exercise_id,
      name: row.exercise_name,
      category: row.exercise_category,
      muscle_group: row.exercise_muscle_group,
      equipment: row.exercise_equipment,
      instructions: row.exercise_instructions,
      created_at: row.exercise_created_at,
    };
    results.push({
      id: row.id,
      session_id: row.session_id,
      exercise_id: row.exercise_id,
      order_index: row.order_index,
      exercise,
    });
  }
  stmt.free();
  return results;
}

export function deleteWorkoutExercise(db: any, id: number): void {
  db.exec("PRAGMA foreign_keys = ON");
  const stmt = db.prepare("DELETE FROM workout_exercises WHERE id = ?");
  stmt.bind([id]);
  stmt.step();
  stmt.free();
}

// Sets
export function addSet(db: any, workoutExerciseId: number, setData: Omit<Set, "id" | "workout_exercise_id">): Set {
  const stmt = db.prepare(`
    INSERT INTO sets (workout_exercise_id, set_number, weight, reps, duration, distance, rest_seconds, completed)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.bind([
    workoutExerciseId,
    setData.set_number,
    setData.weight,
    setData.reps,
    setData.duration,
    setData.distance,
    setData.rest_seconds,
    setData.completed ? 1 : 0,
  ]);
  stmt.step();
  stmt.free();

  const id = db.exec("SELECT last_insert_rowid() as id")[0].values[0][0] as number;
  return {
    id,
    workout_exercise_id: workoutExerciseId,
    ...setData,
  };
}

export function getSets(db: any, workoutExerciseId: number): Set[] {
  const stmt = db.prepare(`
    SELECT * FROM sets
    WHERE workout_exercise_id = ?
    ORDER BY set_number
  `);
  stmt.bind([workoutExerciseId]);
  const results: Set[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject();
    results.push({
      ...row,
      completed: Boolean(row.completed),
    } as Set);
  }
  stmt.free();
  return results;
}

export function updateSet(db: any, id: number, setData: Partial<Omit<Set, "id" | "workout_exercise_id">>): void {
  const updates: string[] = [];
  const params: any[] = [];

  if (setData.set_number !== undefined) {
    updates.push("set_number = ?");
    params.push(setData.set_number);
  }
  if (setData.weight !== undefined) {
    updates.push("weight = ?");
    params.push(setData.weight);
  }
  if (setData.reps !== undefined) {
    updates.push("reps = ?");
    params.push(setData.reps);
  }
  if (setData.duration !== undefined) {
    updates.push("duration = ?");
    params.push(setData.duration);
  }
  if (setData.distance !== undefined) {
    updates.push("distance = ?");
    params.push(setData.distance);
  }
  if (setData.rest_seconds !== undefined) {
    updates.push("rest_seconds = ?");
    params.push(setData.rest_seconds);
  }
  if (setData.completed !== undefined) {
    updates.push("completed = ?");
    params.push(setData.completed ? 1 : 0);
  }

  if (updates.length === 0) return;

  params.push(id); // Add id for WHERE clause

  const sql = `UPDATE sets SET ${updates.join(", ")} WHERE id = ?`;
  const stmt = db.prepare(sql);
  stmt.bind(params);
  stmt.step();
  stmt.free();
}

export function deleteSet(db: any, id: number): void {
  const stmt = db.prepare("DELETE FROM sets WHERE id = ?");
  stmt.bind([id]);
  stmt.step();
  stmt.free();
}

// Delete all sets for a workout exercise
export function deleteSetsForWorkoutExercise(db: any, workoutExerciseId: number): void {
  const stmt = db.prepare("DELETE FROM sets WHERE workout_exercise_id = ?");
  stmt.bind([workoutExerciseId]);
  stmt.step();
  stmt.free();
}

// Delete all workout exercises and their sets for a session (proper cascade)
export function deleteAllWorkoutExercisesForSession(db: any, sessionId: number): void {
  const workoutExercises = db.prepare("SELECT id FROM workout_exercises WHERE session_id = ?");
  workoutExercises.bind([sessionId]);

  const exerciseIds: number[] = [];
  while (workoutExercises.step()) {
    const row = workoutExercises.getAsObject();
    exerciseIds.push(row.id as number);
  }
  workoutExercises.free();

  // Delete sets first, then workout exercises
  for (const exerciseId of exerciseIds) {
    deleteSetsForWorkoutExercise(db, exerciseId);
  }

  // Now delete the workout exercises
  const stmt = db.prepare("DELETE FROM workout_exercises WHERE session_id = ?");
  stmt.bind([sessionId]);
  stmt.step();
  stmt.free();
}

// Progress & Analytics
export function getExerciseProgress(
  db: any,
  exerciseId: number,
  period: string = "all"
): ProgressData[] {
  let dateFilter = "";
  const now = new Date();
  const startDate = new Date();

  switch (period) {
    case "week":
      startDate.setDate(now.getDate() - 7);
      break;
    case "month":
      startDate.setMonth(now.getMonth() - 1);
      break;
    case "year":
      startDate.setFullYear(now.getFullYear() - 1);
      break;
  }

  if (period !== "all") {
    dateFilter = ` AND datetime(ws.started_at) >= datetime('${startDate.toISOString()}')`;
  }

  const stmt = db.prepare(`
    SELECT
      date(ws.started_at) as date,
      MAX(s.weight) as max_weight,
      SUM(s.weight * s.reps) as volume,
      SUM(s.reps) as total_reps
    FROM sets s
    JOIN workout_exercises we ON s.workout_exercise_id = we.id
    JOIN workout_sessions ws ON we.session_id = ws.id
    WHERE we.exercise_id = ? AND s.weight IS NOT NULL AND s.reps IS NOT NULL${dateFilter}
    GROUP BY date(ws.started_at)
    ORDER BY date
  `);
  stmt.bind([exerciseId]);
  const results: ProgressData[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject() as any;
    results.push({
      date: row.date,
      weight: row.max_weight,
      volume: row.volume || 0,
      reps: row.total_reps || 0,
    });
  }
  stmt.free();
  return results;
}

export function getPersonalBests(db: any): PersonalBest[] {
  const stmt = db.prepare(`
    SELECT
      e.id as exercise_id,
      e.name as exercise_name,
      MAX(s.weight) as max_weight,
      MAX(s.weight * s.reps) as max_volume,
      date(ws.started_at) as date
    FROM exercises e
    JOIN workout_exercises we ON e.id = we.exercise_id
    JOIN sets s ON we.id = s.workout_exercise_id
    JOIN workout_sessions ws ON we.session_id = ws.id
    WHERE s.weight IS NOT NULL AND s.reps IS NOT NULL
    GROUP BY e.id, e.name
    HAVING max_weight > 0
    ORDER BY max_weight DESC
  `);
  const results: PersonalBest[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject() as any;
    results.push({
      exerciseId: row.exercise_id,
      exerciseName: row.exercise_name,
      maxWeight: row.max_weight,
      maxVolume: row.max_volume,
      date: row.date,
    });
  }
  stmt.free();
  return results;
}

export function getWorkoutStats(db: any, period: string = "month"): {
  totalWorkouts: number;
  totalSets: number;
  totalVolume: number;
} {
  let dateFilter = "";
  const now = new Date();
  const startDate = new Date();

  switch (period) {
    case "week":
      startDate.setDate(now.getDate() - 7);
      break;
    case "month":
      startDate.setMonth(now.getMonth() - 1);
      break;
    case "year":
      startDate.setFullYear(now.getFullYear() - 1);
      break;
  }

  if (period !== "all") {
    dateFilter = ` WHERE datetime(started_at) >= datetime('${startDate.toISOString()}')`;
  }

  const workoutsResult = db.exec(`
    SELECT COUNT(*) as count
    FROM workout_sessions
    ${dateFilter}
  `);

  const setsDateFilter = period !== "all"
    ? ` WHERE datetime(ws.started_at) >= datetime('${startDate.toISOString()}')`
    : "";

  const setsResult = db.exec(`
    SELECT COUNT(*) as count
    FROM sets s
    JOIN workout_exercises we ON s.workout_exercise_id = we.id
    JOIN workout_sessions ws ON we.session_id = ws.id
    ${setsDateFilter}
  `);

  const volumeDateFilter = period !== "all"
    ? ` AND datetime(ws.started_at) >= datetime('${startDate.toISOString()}')`
    : "";

  const volumeResult = db.exec(`
    SELECT SUM(s.weight * s.reps) as total
    FROM sets s
    JOIN workout_exercises we ON s.workout_exercise_id = we.id
    JOIN workout_sessions ws ON we.session_id = ws.id
    WHERE s.weight IS NOT NULL AND s.reps IS NOT NULL${volumeDateFilter}
  `);

  return {
    totalWorkouts: (workoutsResult[0]?.values[0]?.[0] as number) || 0,
    totalSets: (setsResult[0]?.values[0]?.[0] as number) || 0,
    totalVolume: (volumeResult[0]?.values[0]?.[0] as number) || 0,
  };
}
