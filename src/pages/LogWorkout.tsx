import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Dumbbell,
  Plus,
  Trash2,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select } from "../components/ui/select";
import { useAppStore } from "../lib/store";
import {
  createWorkoutSession,
  addExerciseToWorkout,
  addSet,
  updateWorkoutSession,
} from "../db/queries";
import { saveDatabase } from "../db/init";
import type { ActiveWorkoutExercise } from "../types";

interface SetData {
  set_number: number;
  weight: number | null;
  reps: number | null;
  duration: number | null;
  distance: number | null;
  rest_seconds: number | null;
  completed: boolean;
}

export default function LogWorkout() {
  const { db, exercises, activeWorkout, startNewWorkout, addExerciseToActiveWorkout, removeExerciseFromActiveWorkout, updateWorkoutExerciseSets, clearActiveWorkout } = useAppStore();
  const [selectedExerciseId, setSelectedExerciseId] = useState("");
  const [workoutNotes, setWorkoutNotes] = useState("");
  const [expandedExercises, setExpandedExercises] = useState<Set<number>>(new Set());
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  // Update elapsed time
  useEffect(() => {
    if (!activeWorkout.startedAt) return;

    const startTime = activeWorkout.startedAt;
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime.getTime()) / 1000);
      setElapsedTime(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeWorkout.startedAt]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartWorkout = async () => {
    if (!db) return;

    const session = createWorkoutSession(db);
    saveDatabase();
    startNewWorkout(session.id);
  };

  const handleAddExercise = () => {
    if (!selectedExerciseId || !db) return;

    const exercise = exercises.find((e) => e.id === Number(selectedExerciseId));
    if (!exercise) return;

    addExerciseToActiveWorkout(exercise);
    setSelectedExerciseId("");
    setExpandedExercises((prev) => new Set([...prev, activeWorkout.exercises.length]));
  };

  const handleRemoveExercise = (index: number) => {
    removeExerciseFromActiveWorkout(index);
    setExpandedExercises((prev) => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  const handleAddSet = (exerciseIndex: number) => {
    const exercise = activeWorkout.exercises[exerciseIndex];
    const newSetNumber = exercise.sets.length + 1;

    const newSet: SetData = {
      set_number: newSetNumber,
      weight: exercise.sets.length > 0 ? exercise.sets[exercise.sets.length - 1].weight : null,
      reps: exercise.sets.length > 0 ? exercise.sets[exercise.sets.length - 1].reps : null,
      duration: null,
      distance: null,
      rest_seconds: null,
      completed: false,
    };

    const updatedSets = [...exercise.sets, newSet];
    updateWorkoutExerciseSets(exerciseIndex, updatedSets);
  };

  const handleUpdateSet = (
    exerciseIndex: number,
    setIndex: number,
    field: keyof SetData,
    value: string | number | boolean | null
  ) => {
    const exercise = activeWorkout.exercises[exerciseIndex];
    const updatedSets = [...exercise.sets];

    if (field === "completed" && typeof value === "boolean") {
      updatedSets[setIndex] = { ...updatedSets[setIndex], completed: value };
    } else if (field === "weight" || field === "reps" || field === "duration" || field === "distance" || field === "rest_seconds") {
      const numValue = value === "" ? null : Number(value);
      updatedSets[setIndex] = { ...updatedSets[setIndex], [field]: numValue };
    }

    updateWorkoutExerciseSets(exerciseIndex, updatedSets);
  };

  const handleRemoveSet = (exerciseIndex: number, setIndex: number) => {
    const exercise = activeWorkout.exercises[exerciseIndex];
    const updatedSets = exercise.sets.filter((_, i) => i !== setIndex);
    // Renumber sets
    const renumberedSets = updatedSets.map((s, i) => ({ ...s, set_number: i + 1 }));
    updateWorkoutExerciseSets(exerciseIndex, renumberedSets);
  };

  const handleCompleteWorkout = async () => {
    if (!db || !activeWorkout.sessionId) return;

    setIsSaving(true);

    try {
      // Save each exercise and its sets
      for (let i = 0; i < activeWorkout.exercises.length; i++) {
        const workoutExercise = activeWorkout.exercises[i];

        // Add the exercise to the workout
        const addedExercise = addExerciseToWorkout(
          db,
          activeWorkout.sessionId!,
          workoutExercise.exercise.id,
          i
        );

        // Add all the sets
        for (const set of workoutExercise.sets) {
          addSet(db, addedExercise.id, set);
        }
      }

      // Mark workout as completed
      updateWorkoutSession(db, activeWorkout.sessionId!, {
        completed_at: new Date().toISOString(),
        notes: workoutNotes || null,
      });

      saveDatabase();
      clearActiveWorkout();
      setWorkoutNotes("");
      setElapsedTime(0);
    } catch (error) {
      console.error("Error saving workout:", error);
    }

    setIsSaving(false);
  };

  const isCardioExercise = (exercise: ActiveWorkoutExercise) => {
    return exercise.exercise.category === "cardio";
  };

  const activeExercises = activeWorkout.exercises;
  const hasActiveWorkout = activeWorkout.sessionId !== null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold">Workout Tracker</h1>
          </div>
          <nav className="flex gap-4">
            <Link to="/" className="text-sm font-medium hover:text-primary">
              Dashboard
            </Link>
            <Link to="/exercises" className="text-sm font-medium hover:text-primary">
              Exercises
            </Link>
            <Link to="/log" className="text-sm font-medium text-primary">
              Log Workout
            </Link>
            <Link to="/progress" className="text-sm font-medium hover:text-primary">
              Progress
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {!hasActiveWorkout ? (
          // Start Workout Screen
          <div className="flex flex-col items-center justify-center py-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Ready to workout?</h2>
              <p className="text-muted-foreground">Start tracking your exercises and sets</p>
            </div>
            <Button size="lg" onClick={handleStartWorkout}>
              <Plus className="h-5 w-5 mr-2" />
              Start New Workout
            </Button>
          </div>
        ) : (
          // Active Workout Screen
          <div className="space-y-6">
            {/* Workout Header */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">Active Workout</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <Clock className="h-4 w-4" />
                      {formatTime(elapsedTime)}
                    </CardDescription>
                  </div>
                  <Button
                    onClick={handleCompleteWorkout}
                    disabled={isSaving || activeExercises.length === 0}
                    size="lg"
                  >
                    <Check className="h-5 w-5 mr-2" />
                    {isSaving ? "Saving..." : "Complete Workout"}
                  </Button>
                </div>
              </CardHeader>
            </Card>

            {/* Add Exercise */}
            <Card>
              <CardHeader>
                <CardTitle>Add Exercise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <Select
                      value={selectedExerciseId}
                      onChange={(e) => setSelectedExerciseId(e.target.value)}
                    >
                      <option value="">Select an exercise...</option>
                      {exercises.map((exercise) => (
                        <option key={exercise.id} value={exercise.id}>
                          {exercise.name}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <Button
                    onClick={handleAddExercise}
                    disabled={!selectedExerciseId}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Exercise List */}
            {activeExercises.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    No exercises added yet. Select an exercise above to get started.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {activeExercises.map((workoutExercise, exerciseIndex) => {
                  const isExpanded = expandedExercises.has(exerciseIndex);
                  const isCardio = isCardioExercise(workoutExercise);

                  return (
                    <Card key={exerciseIndex}>
                      <CardHeader
                        className="cursor-pointer select-none"
                        onClick={() => {
                          setExpandedExercises((prev) => {
                            const newSet = new Set(prev);
                            if (newSet.has(exerciseIndex)) {
                              newSet.delete(exerciseIndex);
                            } else {
                              newSet.add(exerciseIndex);
                            }
                            return newSet;
                          });
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle>{workoutExercise.exercise.name}</CardTitle>
                            <CardDescription className="capitalize">
                              {workoutExercise.exercise.category}
                              {" • "}
                              {workoutExercise.exercise.muscle_group.replace("_", " ")}
                            </CardDescription>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">
                              {workoutExercise.sets.filter((s) => s.completed).length}/{workoutExercise.sets.length} sets
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="h-5 w-5" />
                            ) : (
                              <ChevronDown className="h-5 w-5" />
                            )}
                          </div>
                        </div>
                      </CardHeader>

                      {isExpanded && (
                        <CardContent className="space-y-4">
                          {/* Sets */}
                          <div className="space-y-2">
                            {workoutExercise.sets.map((setData, setIndex) => (
                              <div
                                key={setIndex}
                                className="flex items-center gap-2 p-3 rounded-lg border bg-card"
                              >
                                <div className="w-8 text-center font-medium">
                                  {setData.set_number}
                                </div>

                                {isCardio ? (
                                  <>
                                    <div className="flex-1">
                                      <Label className="text-xs text-muted-foreground">
                                        Duration (sec)
                                      </Label>
                                      <Input
                                        type="number"
                                        value={setData.duration || ""}
                                        onChange={(e) =>
                                          handleUpdateSet(
                                            exerciseIndex,
                                            setIndex,
                                            "duration",
                                            e.target.value
                                          )
                                        }
                                        placeholder="0"
                                      />
                                    </div>
                                    <div className="flex-1">
                                      <Label className="text-xs text-muted-foreground">
                                        Distance (mi)
                                      </Label>
                                      <Input
                                        type="number"
                                        step="0.01"
                                        value={setData.distance || ""}
                                        onChange={(e) =>
                                          handleUpdateSet(
                                            exerciseIndex,
                                            setIndex,
                                            "distance",
                                            e.target.value
                                          )
                                        }
                                        placeholder="0"
                                      />
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="flex-1">
                                      <Label className="text-xs text-muted-foreground">
                                        Weight (lbs)
                                      </Label>
                                      <Input
                                        type="number"
                                        value={setData.weight || ""}
                                        onChange={(e) =>
                                          handleUpdateSet(
                                            exerciseIndex,
                                            setIndex,
                                            "weight",
                                            e.target.value
                                          )
                                        }
                                        placeholder="0"
                                      />
                                    </div>
                                    <div className="flex-1">
                                      <Label className="text-xs text-muted-foreground">
                                        Reps
                                      </Label>
                                      <Input
                                        type="number"
                                        value={setData.reps || ""}
                                        onChange={(e) =>
                                          handleUpdateSet(
                                            exerciseIndex,
                                            setIndex,
                                            "reps",
                                            e.target.value
                                          )
                                        }
                                        placeholder="0"
                                      />
                                    </div>
                                  </>
                                )}

                                <div className="w-16">
                                  <Label className="text-xs text-muted-foreground">
                                    Rest (s)
                                  </Label>
                                  <Input
                                    type="number"
                                    value={setData.rest_seconds || ""}
                                    onChange={(e) =>
                                      handleUpdateSet(
                                        exerciseIndex,
                                        setIndex,
                                        "rest_seconds",
                                        e.target.value
                                      )
                                    }
                                    placeholder="60"
                                  />
                                </div>

                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleRemoveSet(exerciseIndex, setIndex)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>

                                <Button
                                  variant={setData.completed ? "default" : "outline"}
                                  size="icon"
                                  onClick={() =>
                                    handleUpdateSet(
                                      exerciseIndex,
                                      setIndex,
                                      "completed",
                                      !setData.completed
                                    )
                                  }
                                >
                                  <Check className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>

                          <Button
                            variant="outline"
                            onClick={() => handleAddSet(exerciseIndex)}
                            className="w-full"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Set
                          </Button>

                          <Button
                            variant="destructive"
                            onClick={() => handleRemoveExercise(exerciseIndex)}
                            className="w-full"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove Exercise
                          </Button>
                        </CardContent>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}

            {/* Workout Notes */}
            <Card>
              <CardHeader>
                <CardTitle>Workout Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Add any notes about this workout..."
                  value={workoutNotes}
                  onChange={(e) => setWorkoutNotes(e.target.value)}
                />
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
