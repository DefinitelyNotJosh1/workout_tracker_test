import { useEffect, useState } from "react";
import {
  Dumbbell,
  Calendar,
  TrendingUp,
  Plus,
  X,
  Check,
  Clock,
  Trash2,
  ChevronDown,
  ChevronUp,
  Search,
  Edit,
} from "lucide-react";
import { saveDatabase, resetDatabase } from "../db/init";
import {
  getRecentWorkoutSessions,
  getWorkoutSession,
  getWorkoutStats,
  getPersonalBests,
  createWorkoutSession,
  updateWorkoutSession,
  addExerciseToWorkout,
  addSet,
  deleteWorkoutExercise,
  deleteWorkoutSession,
  deleteAllWorkoutExercisesForSession,
  getExerciseProgress,
  getWorkoutExercises,
  getSets,
} from "../db/queries";
import { useAppStore } from "../lib/store";
import { formatDistanceToNow } from "date-fns";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select } from "../components/ui/select";
import { SearchableSelect } from "../components/ui/searchableSelect";
import { cn } from "../lib/utils";

export default function MainApp() {
  const { db, exercises, activeWorkout, startNewWorkout, addExerciseToActiveWorkout, removeExerciseFromActiveWorkout, updateWorkoutExerciseSets, clearActiveWorkout } = useAppStore();

  // Tab state
  const [activeTab, setActiveTab] = useState("dashboard");

  // Dashboard stats
  const [stats, setStats] = useState<any>(null);
  const [recentWorkouts, setRecentWorkouts] = useState<any[]>([]);
  const [personalBests, setPersonalBests] = useState<any[]>([]);

  // Log tab state
  const [selectedExerciseId, setSelectedExerciseId] = useState("");
  const [workoutNotes, setWorkoutNotes] = useState("");
  const [expandedExercises, setExpandedExercises] = useState<Set<number>>(new Set());
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  // Exercises tab state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState("");
  const [selectedExercise, setSelectedExercise] = useState<any | null>(null);

  // Progress tab state
  const [progressExerciseId, setProgressExerciseId] = useState("");
  const [progressPeriod, setProgressPeriod] = useState("month");
  const [progressData, setProgressData] = useState<any[]>([]);

  // Workout detail modal state
  const [selectedWorkout, setSelectedWorkout] = useState<any | null>(null);
  const [workoutDetails, setWorkoutDetails] = useState<any>(null);
  const [isEditingWorkout, setIsEditingWorkout] = useState(false);
  const [editWorkoutDate, setEditWorkoutDate] = useState("");
  const [editWorkoutNotes, setEditWorkoutNotes] = useState("");
  const [editWorkoutDetails, setEditWorkoutDetails] = useState<any>(null);
  const [editExpandedExercises, setEditExpandedExercises] = useState<Set<number>>(new Set());
  const [editSelectedExerciseId, setEditSelectedExerciseId] = useState("");
  const [isEditSaving, setIsEditSaving] = useState(false);

  // Reset database function
  const handleResetDatabase = async () => {
    if (!confirm("Are you sure you want to clear all workout data? This cannot be undone.")) return;

    // Clear all localStorage
    localStorage.clear();

    // Reset the database module
    await resetDatabase();

    // Clear all state
    setStats(null);
    setRecentWorkouts([]);
    setPersonalBests([]);
    setSelectedWorkout(null);
    setWorkoutDetails(null);

    // Reload the page to get fresh state
    location.reload();
  };

  // Load data on mount
  useEffect(() => {
    if (!db) return;

    const loadDashboardData = () => {
      const workoutStats = getWorkoutStats(db, "month");
      setStats(workoutStats);

      const recent = getRecentWorkoutSessions(db, 5);
      setRecentWorkouts(recent);

      const pbs = getPersonalBests(db).slice(0, 5);
      setPersonalBests(pbs);
    };

    loadDashboardData();
  }, [db]);

  // Update elapsed time for active workout
  useEffect(() => {
    if (!activeWorkout.startedAt) return;

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - activeWorkout.startedAt!.getTime()) / 1000);
      setElapsedTime(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeWorkout.startedAt]);

  // Load progress data when exercise/period changes
  useEffect(() => {
    if (!db || !progressExerciseId) {
      setProgressData([]);
      return;
    }
    const data = getExerciseProgress(db, Number(progressExerciseId), progressPeriod);
    setProgressData(data);
  }, [db, progressExerciseId, progressPeriod]);

  // Auto-save workout edits with debounce
  useEffect(() => {
    if (!isEditingWorkout || !selectedWorkout || !editWorkoutDetails) return;

    const timeoutId = setTimeout(async () => {
      if (!db) return;
      setIsEditSaving(true);

      try {
        // Update workout session date and notes
        let newDate: Date;
        if (editWorkoutDate && editWorkoutDate.trim()) {
          newDate = new Date(editWorkoutDate);
        } else {
          newDate = new Date(selectedWorkout.started_at);
        }
        // Validate date is valid
        if (isNaN(newDate.getTime())) {
          throw new Error('Invalid date');
        }
        updateWorkoutSession(db, selectedWorkout.id, {
          started_at: newDate.toISOString(),
          notes: editWorkoutNotes || null,
        });

        // Delete all existing workout exercises for this session (with proper cascade)
        deleteAllWorkoutExercisesForSession(db, selectedWorkout.id);

        // Re-add exercises and sets with new data
        for (let i = 0; i < editWorkoutDetails.length; i++) {
          const detail = editWorkoutDetails[i];
          const addedExercise = addExerciseToWorkout(
            db,
            selectedWorkout.id,
            detail.exercise.id,
            i
          );

          for (const setData of detail.sets) {
            addSet(db, addedExercise.id, setData);
          }
        }

        saveDatabase();

        // Reload workout details
        const workoutExercises = getWorkoutExercises(db, selectedWorkout.id);
        const details = workoutExercises.map((we: any) => ({
          id: we.id,
          exercise: we.exercise,
          sets: getSets(db, we.id),
        }));
        setWorkoutDetails(details);

        // Reload the workout session data
        const updatedSession = getWorkoutSession(db, selectedWorkout.id);
        if (updatedSession) {
          setSelectedWorkout(updatedSession);
        }

        // Reload dashboard data
        const workoutStats = getWorkoutStats(db, "month");
        setStats(workoutStats);
        const recent = getRecentWorkoutSessions(db, 5);
        setRecentWorkouts(recent);
      } catch (error) {
        console.error("Auto-save failed:", error);
      } finally {
        setIsEditSaving(false);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [isEditingWorkout, selectedWorkout, editWorkoutDate, editWorkoutNotes, editWorkoutDetails, db]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Workout logging functions
  const handleStartWorkout = async () => {
    if (!db) return;
    const session = createWorkoutSession(db);
    saveDatabase();
    startNewWorkout(session.id);
  };

  const handleAddExercise = () => {
    if (!selectedExerciseId) return;
    const exercise = exercises.find((e) => e.id === Number(selectedExerciseId));
    if (exercise) {
      addExerciseToActiveWorkout(exercise);
      setSelectedExerciseId("");
      setExpandedExercises((prev) => new Set([...prev, activeWorkout.exercises.length]));
    }
  };

  const handleAddSet = (exerciseIndex: number) => {
    const exercise = activeWorkout.exercises[exerciseIndex];
    const newSetNumber = exercise.sets.length + 1;
    const newSet = {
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

  const handleUpdateSet = (exerciseIndex: number, setIndex: number, field: string, value: any) => {
    const exercise = activeWorkout.exercises[exerciseIndex];
    let updatedValue = value;
    if (field === "weight" || field === "reps" || field === "duration" || field === "distance" || field === "rest_seconds") {
      updatedValue = value === "" ? null : Number(value);
    }

    const updatedSets = [...exercise.sets];
    if (field === "completed") {
      updatedSets[setIndex] = { ...updatedSets[setIndex], completed: value };
    } else {
      updatedSets[setIndex] = { ...updatedSets[setIndex], [field]: updatedValue };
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

  const handleRemoveExercise = (index: number) => {
    removeExerciseFromActiveWorkout(index);
    setExpandedExercises((prev) => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  const handleCompleteWorkout = async () => {
    if (!db || !activeWorkout.sessionId) return;

    setIsSaving(true);

    try {
      // Save all exercises and sets
      for (let i = 0; i < activeWorkout.exercises.length; i++) {
        const workoutExercise = activeWorkout.exercises[i];

        if (!workoutExercise.workoutExerciseId) {
          const addedExercise = addExerciseToWorkout(
            db,
            activeWorkout.sessionId,
            workoutExercise.exercise.id,
            i
          );

          for (const setData of workoutExercise.sets) {
            addSet(db, addedExercise.id, setData);
          }
        }
      }

      updateWorkoutSession(db, activeWorkout.sessionId, {
        completed_at: new Date().toISOString(),
        notes: workoutNotes || null,
      });

      saveDatabase();
      clearActiveWorkout();
      setWorkoutNotes("");
      setElapsedTime(0);

      // Reload dashboard data
      const workoutStats = getWorkoutStats(db, "month");
      setStats(workoutStats);
      const recent = getRecentWorkoutSessions(db, 5);
      setRecentWorkouts(recent);
      setActiveTab("dashboard");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscardWorkout = async () => {
    if (!db || !activeWorkout.sessionId) return;
    if (!confirm("Are you sure you want to discard this workout?")) return;

    deleteWorkoutExercise(db, activeWorkout.sessionId);
    saveDatabase();
    clearActiveWorkout();
    setWorkoutNotes("");
    setElapsedTime(0);
  };

  const handleWorkoutClick = (workout: any) => {
    if (!db) return;
    setSelectedWorkout(workout);

    // Reset edit mode
    setIsEditingWorkout(false);
    setEditWorkoutDate("");
    setEditWorkoutNotes("");
    setEditWorkoutDetails(null);
    setEditExpandedExercises(new Set());
    setEditSelectedExerciseId("");

    // Load workout exercises and sets
    const workoutExercises = getWorkoutExercises(db, workout.id);
    const details = workoutExercises.map((we: any) => ({
      id: we.id,
      exercise: we.exercise,
      sets: getSets(db, we.id),
    }));
    setWorkoutDetails(details);
  };

  // Edit workout functions
  const handleStartEditWorkout = () => {
    if (!selectedWorkout || !workoutDetails) return;

    // Initialize edit state with current values
    // Format date for datetime-local input (YYYY-MM-DDTHH:mm)
    if (selectedWorkout.started_at) {
      const date = new Date(selectedWorkout.started_at);
      if (!isNaN(date.getTime())) {
        // Convert to local datetime format for input
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        setEditWorkoutDate(`${year}-${month}-${day}T${hours}:${minutes}`);
      } else {
        setEditWorkoutDate("");
      }
    } else {
      setEditWorkoutDate("");
    }
    setEditWorkoutNotes(selectedWorkout.notes || "");

    // Deep clone the workout details for editing
    const clonedDetails = workoutDetails.map((detail: any) => ({
      ...detail,
      sets: detail.sets.map((s: any) => ({ ...s })),
    }));
    setEditWorkoutDetails(clonedDetails);
    setIsEditingWorkout(true);
  };

  const handleCancelEditWorkout = () => {
    setIsEditingWorkout(false);
    setEditWorkoutDate("");
    setEditWorkoutNotes("");
    setEditWorkoutDetails(null);
    setEditExpandedExercises(new Set());
    setEditSelectedExerciseId("");
  };

  const handleDeleteWorkout = async () => {
    if (!db || !selectedWorkout) return;
    if (!confirm("Are you sure you want to delete this workout? This action cannot be undone.")) return;

    try {
      deleteWorkoutSession(db, selectedWorkout.id);
      saveDatabase();

      // Reload dashboard data
      const workoutStats = getWorkoutStats(db, "month");
      setStats(workoutStats);
      const recent = getRecentWorkoutSessions(db, 5);
      setRecentWorkouts(recent);

      // Close modal
      setSelectedWorkout(null);
      setWorkoutDetails(null);
      setIsEditingWorkout(false);
      setEditWorkoutDetails(null);
    } catch (error) {
      console.error("Failed to delete workout:", error);
      alert("Failed to delete workout. Please try again.");
    }
  };

  const handleEditAddExercise = () => {
    if (!editSelectedExerciseId || !editWorkoutDetails) return;
    const exercise = exercises.find((e) => e.id === Number(editSelectedExerciseId));
    if (exercise) {
      setEditWorkoutDetails([
        ...editWorkoutDetails,
        { exercise, sets: [] },
      ]);
      setEditSelectedExerciseId("");
      setEditExpandedExercises((prev) => new Set([...prev, editWorkoutDetails.length]));
    }
  };

  const handleEditAddSet = (exerciseIndex: number) => {
    if (!editWorkoutDetails) return;
    const newDetails = [...editWorkoutDetails];
    const exercise = newDetails[exerciseIndex];
    const newSetNumber = exercise.sets.length + 1;
    const newSet = {
      set_number: newSetNumber,
      weight: exercise.sets.length > 0 ? exercise.sets[exercise.sets.length - 1].weight : null,
      reps: exercise.sets.length > 0 ? exercise.sets[exercise.sets.length - 1].reps : null,
      duration: null,
      distance: null,
      rest_seconds: null,
      completed: true,
    };
    newDetails[exerciseIndex] = {
      ...exercise,
      sets: [...exercise.sets, newSet],
    };
    setEditWorkoutDetails(newDetails);
  };

  const handleEditUpdateSet = (exerciseIndex: number, setIndex: number, field: string, value: any) => {
    if (!editWorkoutDetails) return;
    const newDetails = [...editWorkoutDetails];
    const exercise = newDetails[exerciseIndex];
    let updatedValue = value;
    if (field === "weight" || field === "reps" || field === "duration" || field === "distance" || field === "rest_seconds") {
      updatedValue = value === "" ? null : Number(value);
    }

    const updatedSets = [...exercise.sets];
    updatedSets[setIndex] = { ...updatedSets[setIndex], [field]: updatedValue };
    newDetails[exerciseIndex] = {
      ...exercise,
      sets: updatedSets,
    };
    setEditWorkoutDetails(newDetails);
  };

  const handleEditRemoveSet = (exerciseIndex: number, setIndex: number) => {
    if (!editWorkoutDetails) return;
    const newDetails = [...editWorkoutDetails];
    const exercise = newDetails[exerciseIndex];
    const updatedSets = exercise.sets.filter((_: any, i: number) => i !== setIndex);
    const renumberedSets = updatedSets.map((s: any, i: number) => ({ ...s, set_number: i + 1 }));
    newDetails[exerciseIndex] = {
      ...exercise,
      sets: renumberedSets,
    };
    setEditWorkoutDetails(newDetails);
  };

  const handleEditRemoveExercise = (index: number) => {
    if (!editWorkoutDetails) return;
    const newDetails = editWorkoutDetails.filter((_: any, i: number) => i !== index);
    setEditWorkoutDetails(newDetails);
    setEditExpandedExercises((prev) => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  const totalCompletedSets = activeWorkout.exercises.reduce(
    (sum, ex) => sum + ex.sets.filter((s) => s.completed).length,
    0
  );

  // Filter exercises
  const filteredExercises = exercises.filter((ex) => {
    const matchesSearch = !searchQuery || ex.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || ex.category === selectedCategory;
    const matchesMuscle = !selectedMuscleGroup || ex.muscle_group === selectedMuscleGroup;
    return matchesSearch && matchesCategory && matchesMuscle;
  });

  const categoryColors: Record<string, string> = {
    strength: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    cardio: "bg-orange-500/10 text-orange-500 border-orange-500/20",
    flexibility: "bg-green-500/10 text-green-500 border-green-500/20",
  };

  const muscleGroups = [
    { value: "chest", label: "Chest" },
    { value: "back", label: "Back" },
    { value: "legs", label: "Legs" },
    { value: "shoulders", label: "Shoulders" },
    { value: "arms", label: "Arms" },
    { value: "core", label: "Core" },
    { value: "full_body", label: "Full Body" },
  ];

  const isCardioExercise = (exercise: any) => exercise?.category === "cardio";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Dumbbell className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-200 dark:to-slate-400 bg-clip-text text-transparent">
                Workout Tracker
              </h1>
            </div>
            {activeWorkout.sessionId && (
              <div className="flex items-center gap-3">
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatTime(elapsedTime)}
                  </span>
                  <span>•</span>
                  <span>{activeWorkout.exercises.length} exercises</span>
                  <span>•</span>
                  <span>{totalCompletedSets} sets</span>
                </div>
                <Button size="sm" onClick={() => setActiveTab("log")} variant="secondary">
                  Open Logger
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content with Tabs */}
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full justify-start bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:border-transparent">
              <Calendar className="h-4 w-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="log" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:border-transparent">
              <Plus className="h-4 w-4 mr-2" />
              Log Workout
            </TabsTrigger>
            <TabsTrigger value="exercises" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:border-transparent">
              <Dumbbell className="h-4 w-4 mr-2" />
              Exercises
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:border-transparent">
              <TrendingUp className="h-4 w-4 mr-2" />
              Progress
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="mt-6">
            <div className="grid gap-6">
              {/* Quick Actions */}
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={activeWorkout.sessionId ? () => setActiveTab("log") : handleStartWorkout}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">
                      {activeWorkout.sessionId ? "Continue Workout" : "Start Workout"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {activeWorkout.sessionId
                        ? `${activeWorkout.exercises.length} exercises • ${totalCompletedSets} sets completed`
                        : "Begin a new training session"}
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Workouts This Month</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stats?.totalWorkouts || 0}</div>
                    <p className="text-sm text-muted-foreground">Completed sessions</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Total Volume</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{(stats?.totalVolume || 0).toLocaleString()}</div>
                    <p className="text-sm text-muted-foreground">lbs this month</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* Recent Workouts */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Workouts</CardTitle>
                    <CardDescription>Your last 5 sessions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {recentWorkouts.length === 0 ? (
                      <p className="text-sm text-muted-foreground py-4">No workouts yet. Start your first workout!</p>
                    ) : (
                      <div className="space-y-3">
                        {recentWorkouts.map((workout) => (
                          <div
                            key={workout.id}
                            onClick={() => handleWorkoutClick(workout)}
                            className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                          >
                            <div>
                              <p className="font-medium">
                                {workout.completed_at
                                  ? new Date(workout.completed_at).toLocaleDateString(undefined, {
                                      weekday: "short",
                                      month: "short",
                                      day: "numeric",
                                    })
                                  : "In Progress"}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {formatDistanceToNow(new Date(workout.started_at))} ago
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">
                                {workout.completed_at ? "Completed" : "Active"}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Personal Bests */}
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Bests</CardTitle>
                    <CardDescription>Your top lifts by weight</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {personalBests.length === 0 ? (
                      <p className="text-sm text-muted-foreground py-4">No data yet. Log some workouts!</p>
                    ) : (
                      <div className="space-y-3">
                        {personalBests.map((pb) => (
                          <div
                            key={pb.exerciseId}
                            className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700"
                          >
                            <div>
                              <p className="font-medium">{pb.exerciseName}</p>
                              <p className="text-sm text-muted-foreground">{pb.date}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-bold">{pb.maxWeight} lbs</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Log Workout Tab */}
          <TabsContent value="log" className="mt-6">
            {!activeWorkout.sessionId ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6">
                  <Dumbbell className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Ready to train?</h2>
                <p className="text-muted-foreground mb-6">Start logging your workout session</p>
                <Button size="lg" onClick={handleStartWorkout} className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700">
                  <Plus className="h-5 w-5 mr-2" />
                  Start New Workout
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Workout Header */}
                <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                          <Clock className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="font-semibold text-lg">Active Workout</div>
                          <div className="text-blue-100">
                            {formatTime(elapsedTime)} • {activeWorkout.exercises.length} exercises • {totalCompletedSets} sets
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={handleCompleteWorkout}
                          disabled={isSaving || activeWorkout.exercises.length === 0}
                          className="bg-white/20 hover:bg-white/30 border-white/30"
                        >
                          <Check className="h-4 w-4 mr-1" />
                          {isSaving ? "Saving..." : "Complete"}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={handleDiscardWorkout}
                          className="text-white hover:bg-white/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Add Exercise */}
                <Card>
                  <CardHeader>
                      <CardTitle>Add Exercise</CardTitle>
                    </CardHeader>
                  <CardContent>
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <SearchableSelect
                          value={selectedExerciseId}
                          onChange={(value) => setSelectedExerciseId(value)}
                          options={exercises.map((e) => ({ value: e.id.toString(), label: e.name }))}
                          placeholder="Search exercises..."
                          disabled={!activeWorkout.sessionId}
                        />
                      </div>
                      <Button onClick={handleAddExercise} disabled={!selectedExerciseId} className="bg-gradient-to-r from-blue-500 to-indigo-600">
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Exercises List */}
                {activeWorkout.exercises.map((workoutExercise, exerciseIndex) => {
                  const isExpanded = expandedExercises.has(exerciseIndex);
                  const exercise = workoutExercise.exercise;
                  const isCardio = isCardioExercise(exercise);

                  return (
                    <Card key={exerciseIndex} className="overflow-hidden">
                      <div
                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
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
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                            {exerciseIndex + 1}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold">{exercise.name}</h3>
                            <p className="text-sm text-muted-foreground capitalize">
                              {exercise.category} • {exercise.muscle_group.replace("_", " ")}
                            </p>
                          </div>
                          <div className="text-sm text-muted-foreground mr-4">
                            {workoutExercise.sets.filter((s) => s.completed).length}/{workoutExercise.sets.length} sets
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5" />
                          ) : (
                            <ChevronDown className="h-5 w-5" />
                          )}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="p-4 pt-0 space-y-4 border-t">
                          {/* Sets */}
                          <div className="space-y-2">
                            {workoutExercise.sets.map((setData, setIndex) => (
                              <div
                                key={setIndex}
                                className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50"
                              >
                                <div className="w-8 text-center font-medium text-muted-foreground">
                                  {setData.set_number}
                                </div>

                                {isCardio ? (
                                  <>
                                    <div className="flex-1">
                                      <div className="grid grid-cols-2 gap-2">
                                        <div>
                                          <label className="text-xs text-muted-foreground mb-1">Duration (sec)</label>
                                          <Input
                                            type="number"
                                            value={setData.duration || ""}
                                            onChange={(e) => handleUpdateSet(exerciseIndex, setIndex, "duration", e.target.value)}
                                            placeholder="0"
                                          />
                                        </div>
                                        <div>
                                          <label className="text-xs text-muted-foreground mb-1">Distance (mi)</label>
                                          <Input
                                            type="number"
                                            step="0.01"
                                            value={setData.distance || ""}
                                            onChange={(e) => handleUpdateSet(exerciseIndex, setIndex, "distance", e.target.value)}
                                            placeholder="0"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                    <div className="w-16">
                                      <label className="text-xs text-muted-foreground mb-1">Rest (s)</label>
                                      <Input
                                        type="number"
                                        value={setData.rest_seconds || ""}
                                        onChange={(e) => handleUpdateSet(exerciseIndex, setIndex, "rest_seconds", e.target.value)}
                                        placeholder="60"
                                      />
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handleRemoveSet(exerciseIndex, setIndex)}
                                        className="text-destructive hover:text-destructive"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                      <Button
                                        size="icon"
                                        onClick={() => handleUpdateSet(exerciseIndex, setIndex, "completed", !setData.completed)}
                                        variant={setData.completed ? "default" : "outline"}
                                        className={setData.completed ? "bg-green-500 hover:bg-green-600" : ""}
                                      >
                                        <Check className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="flex-1">
                                      <div className="grid grid-cols-3 gap-2">
                                        <div>
                                          <label className="text-xs text-muted-foreground mb-1">Weight (lbs)</label>
                                          <Input
                                            type="number"
                                            value={setData.weight || ""}
                                            onChange={(e) => handleUpdateSet(exerciseIndex, setIndex, "weight", e.target.value)}
                                            placeholder="0"
                                          />
                                        </div>
                                        <div>
                                          <label className="text-xs text-muted-foreground mb-1">Reps</label>
                                          <Input
                                            type="number"
                                            value={setData.reps || ""}
                                            onChange={(e) => handleUpdateSet(exerciseIndex, setIndex, "reps", e.target.value)}
                                            placeholder="0"
                                          />
                                        </div>
                                        <div>
                                          <label className="text-xs text-muted-foreground mb-1">Rest (s)</label>
                                          <Input
                                            type="number"
                                            value={setData.rest_seconds || ""}
                                            onChange={(e) => handleUpdateSet(exerciseIndex, setIndex, "rest_seconds", e.target.value)}
                                            placeholder="60"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handleRemoveSet(exerciseIndex, setIndex)}
                                        className="text-destructive hover:text-destructive"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                      <Button
                                        size="icon"
                                        onClick={() => handleUpdateSet(exerciseIndex, setIndex, "completed", !setData.completed)}
                                        variant={setData.completed ? "default" : "outline"}
                                        className={setData.completed ? "bg-green-500 hover:bg-green-600" : ""}
                                      >
                                        <Check className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  </>
                                )}
                              </div>
                            ))}
                          </div>

                          {/* Add Set Button */}
                          <Button
                            variant="outline"
                            onClick={() => handleAddSet(exerciseIndex)}
                            className="w-full"
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Set
                          </Button>

                          {/* Remove Exercise Button */}
                          <Button
                            variant="destructive"
                            onClick={() => handleRemoveExercise(exerciseIndex)}
                            className="w-full"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove Exercise
                          </Button>
                        </div>
                      )}
                    </Card>
                  );
                })}

                {/* Workout Notes */}
                <Card>
                  <CardHeader>
                    <CardTitle>Workout Notes</CardTitle>
                    </CardHeader>
                  <CardContent>
                    <textarea
                      className="w-full min-h-[80px] rounded-md border border-slate-200 dark:border-slate-700 bg-background px-3 py-2 text-sm resize-none"
                      placeholder="Add any notes about this workout..."
                      value={workoutNotes}
                      onChange={(e) => setWorkoutNotes(e.target.value)}
                    />
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Exercises Tab */}
          <TabsContent value="exercises" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Exercise Library</CardTitle>
                <CardDescription>Browse all available exercises</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Search and Filters */}
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search exercises..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                    <option value="">All Categories</option>
                    <option value="strength">Strength</option>
                    <option value="cardio">Cardio</option>
                    <option value="flexibility">Flexibility</option>
                  </Select>
                  <Select value={selectedMuscleGroup} onChange={(e) => setSelectedMuscleGroup(e.target.value)}>
                    <option value="">All Muscle Groups</option>
                    {muscleGroups.map((mg) => (
                      <option key={mg.value} value={mg.value}>{mg.label}</option>
                    ))}
                  </Select>
                </div>

                {/* Exercise Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {filteredExercises.map((exercise) => (
                    <Card
                      key={exercise.id}
                      className="hover:shadow-md transition-all cursor-pointer"
                      onClick={() => setSelectedExercise(exercise)}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-lg">{exercise.name}</CardTitle>
                          <span
                            className={cn(
                              "text-xs px-2 py-1 rounded-full border",
                              categoryColors[exercise.category]
                            )}
                          >
                            {exercise.category}
                          </span>
                        </div>
                        <CardDescription className="capitalize">
                          {exercise.muscle_group.replace("_", " ")}
                          {exercise.equipment && ` • ${exercise.equipment}`}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>

                {filteredExercises.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No exercises found matching your criteria.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Exercise Detail Modal */}
            {selectedExercise && (
              <div
                className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
                onClick={() => setSelectedExercise(null)}
              >
                <Card
                  className="max-w-lg w-full max-h-[80vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl">{selectedExercise.name}</CardTitle>
                        <CardDescription className="capitalize mt-2">
                          <span className="capitalize">{selectedExercise.category}</span>
                          {" • "}
                          <span className="capitalize">{selectedExercise.muscle_group.replace("_", " ")}</span>
                          {selectedExercise.equipment && (
                            <>
                              {" • "}
                              <span className="capitalize">{selectedExercise.equipment}</span>
                            </>
                          )}
                        </CardDescription>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => setSelectedExercise(null)}>
                        <X className="h-5 w-5" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedExercise.instructions && (
                      <div>
                        <h3 className="font-semibold mb-2">Instructions</h3>
                        <p className="text-sm text-muted-foreground">{selectedExercise.instructions}</p>
                      </div>
                    )}
                    <div className="flex justify-end">
                      <Button
                        onClick={() => {
                          setSelectedExercise(null);
                          setActiveTab("log");
                          setSelectedExerciseId(selectedExercise.id.toString());
                        }}
                      >
                        Add to Workout
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="mt-6">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Progress Tracking</CardTitle>
                  <CardDescription>View your strength gains and workout consistency</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium mb-2">Exercise</label>
                      <SearchableSelect
                        value={progressExerciseId}
                        onChange={(value) => setProgressExerciseId(value)}
                        options={exercises.map((e) => ({ value: e.id.toString(), label: e.name }))}
                        placeholder="Select an exercise..."
                      />
                    </div>
                    <div>
                      <label className="text font-medium mb-2">Time Period</label>
                      <Select value={progressPeriod} onChange={(e) => setProgressPeriod(e.target.value)}>
                        <option value="week">Last Week</option>
                        <option value="month">Last Month</option>
                        <option value="year">Last Year</option>
                        <option value="all">All Time</option>
                      </Select>
                    </div>
                  </div>

                  {progressExerciseId && (
                    <>
                      {/* Weight Progress Chart */}
                      <div>
                        <h3 className="text-sm font-semibold mb-4">Weight Progress</h3>
                        {progressData.length > 0 ? (
                          <div className="h-64" style={{ minHeight: "250px" }}>
                            <svg viewBox="0 0 400 250" className="w-full h-full">
                              <defs>
                                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                  <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity={0.1} />
                                  <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity={0.5} />
                                </linearGradient>
                              </defs>
                              <g fill="none" stroke="none">
                                <text x="200" y="20" textAnchor="middle" className="text-sm text-muted-foreground">
                                  {progressPeriod === "week" ? "Last 7 Days" :
                                   progressPeriod === "month" ? "Last 30 Days" :
                                   progressPeriod === "year" ? "Last Year" : "All Time"}
                                </text>
                              </g>
                              <g>
                                {progressData.map((d, i) => {
                                  const maxWeight = Math.max(...progressData.map((p) => p.weight || 0));
                                  const x = (i / (progressData.length - 1 || 1)) * 360 + 20;
                                  const y = 200 - ((d.weight || 0) / maxWeight) * 150;
                                  const prevX = i > 0 ? ((i - 1) / (progressData.length - 1 || 1)) * 360 + 20 : 20;

                                  return (
                                    <g key={i}>
                                      <line
                                        x1={prevX}
                                        y1={200 - ((progressData[i - 1]?.weight || 0) / maxWeight) * 150}
                                        x2={x}
                                        y2={y}
                                        stroke="url(#chartGradient)"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        fill="none"
                                      />
                                      <circle
                                        cx={x}
                                        cy={y}
                                        r="4"
                                        fill="rgb(59, 130, 246)"
                                      />
                                      <text
                                        x={x}
                                        y={y - 10}
                                        textAnchor="middle"
                                        className="text-xs"
                                        fill="rgb(71, 85, 105)"
                                      >
                                        {d.weight ? `${d.weight} lbs` : ""}
                                      </text>
                                    </g>
                                  );
                                })}
                              </g>
                              <g transform="translate(0, 220)">
                                <text x="20" y="0" className="text-xs text-muted-foreground">
                                  {progressData.map((d) => new Date(d.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })).join(" • ")}
                                </text>
                              </g>
                            </svg>
                          </div>
                        ) : (
                          <div className="h-64 flex items-center justify-center text-muted-foreground">
                            <p>No data available for this period. Try logging some workouts first!</p>
                          </div>
                        )}
                      </div>

                      {/* Stats Summary */}
                      <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                          <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground mb-1">Current Max</p>
                            <div className="text-2xl font-bold">
                              {progressData.length > 0 ? Math.max(...progressData.map((d) => d.weight || 0)) : "-"}
                              <span className="text-sm font-normal text-muted-foreground"> lbs</span>
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground mb-1">Best Volume</p>
                            <div className="text-2xl font-bold">
                              {progressData.length > 0 ? Math.max(...progressData.map((d) => d.volume || 0)).toLocaleString() : "-"}
                              <span className="text-sm font-normal text-muted-foreground"> lbs</span>
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <p className="text-sm text-muted-foreground mb-1">Total Workouts</p>
                            <div className="text-2xl font-bold">{progressData.length}</div>
                          </CardContent>
                        </Card>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* All Personal Bests */}
              <Card>
                <CardHeader>
                  <CardTitle>All Personal Bests</CardTitle>
                  <CardDescription>Your top lifts across all exercises</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {personalBests.map((pb) => (
                      <div
                        key={pb.exerciseId}
                        className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700"
                      >
                        <div>
                          <p className="font-medium">{pb.exerciseName}</p>
                          <p className="text-sm text-muted-foreground">{pb.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold">{pb.maxWeight} lbs</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer with reset option */}
      <footer className="border-t mt-8">
        <div className="container mx-auto px-4 py-4 flex justify-center">
          <button
            onClick={handleResetDatabase}
            className="text-xs text-muted-foreground hover:text-destructive transition-colors"
          >
            Reset All Data
          </button>
        </div>
      </footer>

      {/* Workout Detail Modal */}
      {selectedWorkout && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => isEditingWorkout ? undefined : setSelectedWorkout(null)}
        >
          <Card
            className="max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-2xl">
                      {isEditingWorkout ? "Edit Workout" : "Workout Details"}
                    </CardTitle>
                    {isEditingWorkout && isEditSaving && (
                      <span className="text-xs text-muted-foreground">Saving...</span>
                    )}
                  </div>
                  {isEditingWorkout ? (
                    <div className="mt-2">
                      <label className="text-xs text-muted-foreground">Date & Time</label>
                      <Input
                        type="datetime-local"
                        value={editWorkoutDate}
                        onChange={(e) => setEditWorkoutDate(e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  ) : (
                    <CardDescription>
                      {selectedWorkout.completed_at
                        ? new Date(selectedWorkout.completed_at).toLocaleDateString(undefined, {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "In Progress"}
                    </CardDescription>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {!isEditingWorkout && (
                    <Button variant="ghost" size="icon" onClick={handleStartEditWorkout}>
                      <Edit className="h-5 w-5" />
                    </Button>
                  )}
                  {isEditingWorkout && (
                    <Button variant="ghost" size="icon" onClick={handleCancelEditWorkout}>
                      <Check className="h-5 w-5" />
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" onClick={() => setSelectedWorkout(null)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Notes */}
              {isEditingWorkout ? (
                <div>
                  <label className="text-sm font-medium mb-2">Notes</label>
                  <textarea
                    className="w-full min-h-[80px] rounded-md border border-slate-200 dark:border-slate-700 bg-background px-3 py-2 text-sm resize-none"
                    placeholder="Add any notes about this workout..."
                    value={editWorkoutNotes}
                    onChange={(e) => setEditWorkoutNotes(e.target.value)}
                  />
                </div>
              ) : (
                selectedWorkout.notes && (
                  <div>
                    <h3 className="font-semibold mb-2">Notes</h3>
                    <p className="text-sm text-muted-foreground">{selectedWorkout.notes}</p>
                  </div>
                )
              )}

              {/* Add Exercise (edit mode only) */}
              {isEditingWorkout && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Add Exercise</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <SearchableSelect
                          value={editSelectedExerciseId}
                          onChange={(value) => setEditSelectedExerciseId(value)}
                          options={exercises.map((e) => ({ value: e.id.toString(), label: e.name }))}
                          placeholder="Search exercises..."
                        />
                      </div>
                      <Button onClick={handleEditAddExercise} disabled={!editSelectedExerciseId}>
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Exercises */}
              {(isEditingWorkout ? editWorkoutDetails : workoutDetails) &&
                (isEditingWorkout ? editWorkoutDetails : workoutDetails).length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Exercises</h3>
                  </div>
                  {(isEditingWorkout ? editWorkoutDetails : workoutDetails).map((detail: any, index: number) => {
                    const isExpanded = editExpandedExercises.has(index);
                    const exercise = detail.exercise;
                    const isCardio = exercise?.category === "cardio";

                    return (
                      <Card key={index} className="overflow-hidden">
                        <div
                          className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                          onClick={() => {
                            if (!isEditingWorkout) return;
                            setEditExpandedExercises((prev) => {
                              const newSet = new Set(prev);
                              if (newSet.has(index)) {
                                newSet.delete(index);
                              } else {
                                newSet.add(index);
                              }
                              return newSet;
                            });
                          }}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold">{exercise.name}</h4>
                              <p className="text-sm text-muted-foreground capitalize">
                                {exercise.category} • {exercise.muscle_group?.replace("_", " ")}
                              </p>
                            </div>
                            {isEditingWorkout && (
                              <>
                                <div className="text-sm text-muted-foreground mr-4">
                                  {detail.sets.length} sets
                                </div>
                                {isExpanded ? (
                                  <ChevronUp className="h-5 w-5" />
                                ) : (
                                  <ChevronDown className="h-5 w-5" />
                                )}
                              </>
                            )}
                          </div>
                          {isEditingWorkout && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditRemoveExercise(index);
                              }}
                              className="text-destructive hover:text-destructive ml-2"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>

                        {isEditingWorkout && isExpanded ? (
                          <div className="p-4 pt-0 space-y-4 border-t">
                            {/* Sets */}
                            <div className="space-y-2">
                              {detail.sets.map((setData: any, setIndex: number) => (
                                <div
                                  key={setIndex}
                                  className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50"
                                >
                                  <div className="w-8 text-center font-medium text-muted-foreground">
                                    {setData.set_number}
                                  </div>

                                  {isCardio ? (
                                    <>
                                      <div className="flex-1">
                                        <div className="grid grid-cols-2 gap-2">
                                          <div>
                                            <label className="text-xs text-muted-foreground mb-1">Duration (sec)</label>
                                            <Input
                                              type="number"
                                              value={setData.duration || ""}
                                              onChange={(e) => handleEditUpdateSet(index, setIndex, "duration", e.target.value)}
                                              placeholder="0"
                                            />
                                          </div>
                                          <div>
                                            <label className="text-xs text-muted-foreground mb-1">Distance (mi)</label>
                                            <Input
                                              type="number"
                                              step="0.01"
                                              value={setData.distance || ""}
                                              onChange={(e) => handleEditUpdateSet(index, setIndex, "distance", e.target.value)}
                                              placeholder="0"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                      <div className="w-16">
                                        <label className="text-xs text-muted-foreground mb-1">Rest (s)</label>
                                        <Input
                                          type="number"
                                          value={setData.rest_seconds || ""}
                                          onChange={(e) => handleEditUpdateSet(index, setIndex, "rest_seconds", e.target.value)}
                                          placeholder="60"
                                        />
                                      </div>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handleEditRemoveSet(index, setIndex)}
                                        className="text-destructive hover:text-destructive"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </>
                                  ) : (
                                    <>
                                      <div className="flex-1">
                                        <div className="grid grid-cols-3 gap-2">
                                          <div>
                                            <label className="text-xs text-muted-foreground mb-1">Weight (lbs)</label>
                                            <Input
                                              type="number"
                                              value={setData.weight || ""}
                                              onChange={(e) => handleEditUpdateSet(index, setIndex, "weight", e.target.value)}
                                              placeholder="0"
                                            />
                                          </div>
                                          <div>
                                            <label className="text-xs text-muted-foreground mb-1">Reps</label>
                                            <Input
                                              type="number"
                                              value={setData.reps || ""}
                                              onChange={(e) => handleEditUpdateSet(index, setIndex, "reps", e.target.value)}
                                              placeholder="0"
                                            />
                                          </div>
                                          <div>
                                            <label className="text-xs text-muted-foreground mb-1">Rest (s)</label>
                                            <Input
                                              type="number"
                                              value={setData.rest_seconds || ""}
                                              onChange={(e) => handleEditUpdateSet(index, setIndex, "rest_seconds", e.target.value)}
                                              placeholder="60"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handleEditRemoveSet(index, setIndex)}
                                        className="text-destructive hover:text-destructive"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </>
                                  )}
                                </div>
                              ))}
                            </div>

                            {/* Add Set Button */}
                            <Button
                              variant="outline"
                              onClick={() => handleEditAddSet(index)}
                              className="w-full"
                            >
                              <Plus className="h-4 w-4 mr-2" />
                              Add Set
                            </Button>
                          </div>
                        ) : !isEditingWorkout ? (
                          <div className="px-4 pb-4">
                            {detail.sets.length > 0 ? (
                              <div className="space-y-2">
                                <div className="grid grid-cols-4 gap-2 text-xs text-muted-foreground pb-2 border-b">
                                  <div>Set</div>
                                  <div>Weight</div>
                                  <div>Reps</div>
                                  <div>Rest</div>
                                </div>
                                {detail.sets.map((set: any, setIndex: number) => (
                                  <div key={setIndex} className="grid grid-cols-4 gap-2 text-sm">
                                    <div>{set.set_number}</div>
                                    <div>{set.weight ? `${set.weight} lbs` : "-"}</div>
                                    <div>{set.reps || "-"}</div>
                                    <div>{set.rest_seconds ? `${set.rest_seconds}s` : "-"}</div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground">No sets logged</p>
                            )}
                          </div>
                        ) : null}
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {isEditingWorkout ? "No exercises added yet. Add exercises above." : "No exercises recorded for this workout."}
                </p>
              )}

              {/* Delete Workout Button (edit mode only) */}
              {isEditingWorkout && (
                <Button
                  variant="destructive"
                  onClick={handleDeleteWorkout}
                  className="w-full"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Workout
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
