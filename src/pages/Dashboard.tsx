import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Dumbbell, Calendar, TrendingUp, Plus, X, Check, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { useAppStore } from "../lib/store";
import { getRecentWorkoutSessions, getWorkoutStats, getPersonalBests, updateWorkoutSession, addExerciseToWorkout, addSet, deleteWorkoutExercise } from "../db/queries";
import { saveDatabase } from "../db/init";
import { formatDistanceToNow } from "date-fns";

export default function Dashboard() {
  const { db, isLoading, activeWorkout, clearActiveWorkout } = useAppStore();
  const navigate = useNavigate();
  const [stats, setStats] = useState<{
    totalWorkouts: number;
    totalSets: number;
    totalVolume: number;
  } | null>(null);
  const [recentWorkouts, setRecentWorkouts] = useState<any[]>([]);
  const [personalBests, setPersonalBests] = useState<any[]>([]);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (!db || isLoading) return;

    const loadData = () => {
      const workoutStats = getWorkoutStats(db, "month");
      setStats(workoutStats);

      const recent = getRecentWorkoutSessions(db, 5);
      setRecentWorkouts(recent);

      const pbs = getPersonalBests(db).slice(0, 5);
      setPersonalBests(pbs);
    };

    loadData();
  }, [db, isLoading]);

  // Update elapsed time for active workout
  useEffect(() => {
    if (!activeWorkout.startedAt) return;

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - activeWorkout.startedAt!.getTime()) / 1000);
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

  const handleDiscardWorkout = async () => {
    if (!db || !activeWorkout.sessionId) return;
    if (!confirm("Are you sure you want to discard this workout? All progress will be lost.")) return;

    // Delete the incomplete session
    deleteWorkoutExercise(db, activeWorkout.sessionId);
    saveDatabase();
    clearActiveWorkout();
    // Reload data
    const recent = getRecentWorkoutSessions(db, 5);
    setRecentWorkouts(recent);
  };

  const handleCompleteWorkout = async () => {
    if (!db || !activeWorkout.sessionId) return;

    // Save all exercises and sets first
    for (let i = 0; i < activeWorkout.exercises.length; i++) {
      const workoutExercise = activeWorkout.exercises[i];

      if (!workoutExercise.workoutExerciseId) {
        // Create the workout exercise
        const addedExercise = addExerciseToWorkout(
          db,
          activeWorkout.sessionId,
          workoutExercise.exercise.id,
          i
        );

        // Add all the sets
        for (const setData of workoutExercise.sets) {
          addSet(db, addedExercise.id, setData);
        }
      }
    }

    // Mark workout as completed
    updateWorkoutSession(db, activeWorkout.sessionId, {
      completed_at: new Date().toISOString(),
    });

    saveDatabase();
    clearActiveWorkout();

    // Reload data
    const workoutStats = getWorkoutStats(db, "month");
    setStats(workoutStats);
    const recent = getRecentWorkoutSessions(db, 5);
    setRecentWorkouts(recent);
  };

  const totalCompletedSets = activeWorkout.exercises.reduce(
    (sum, ex) => sum + ex.sets.filter((s) => s.completed).length,
    0
  );

  if (isLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          borderTop: '2px solid hsl(var(--primary))',
          animation: 'spin 1s linear infinite'
        }}></div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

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
            <Link to="/log" className="text-sm font-medium hover:text-primary">
              Log Workout
            </Link>
            <Link to="/progress" className="text-sm font-medium hover:text-primary">
              Progress
            </Link>
          </nav>
        </div>
      </header>

      {/* Active Workout Banner */}
      {activeWorkout.sessionId && (
        <div style={{
          background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--primary) / 80%) 100%)',
          color: 'hsl(var(--primary-foreground))',
          padding: '16px 0',
          borderBottom: '1px solid hsl(var(--border))'
        }}>
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between" style={{ flexWrap: 'wrap', gap: '16px' }}>
              <div className="flex items-center gap-4">
                <div style={{
                  background: 'rgba(255,255,255,0.2)',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">Active Workout</div>
                  <div className="text-sm opacity-90" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock className="h-3 w-3" />
                    {formatTime(elapsedTime)} • {activeWorkout.exercises.length} exercises • {totalCompletedSets} sets
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate('/log')}
                  style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)' }}
                >
                  Continue
                </Button>
                <Button
                  size="sm"
                  onClick={handleCompleteWorkout}
                  style={{ background: 'rgba(34, 197, 94, 0.9)', border: 'none' }}
                >
                  <Check className="h-4 w-4 mr-1" />
                  Complete
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDiscardWorkout}
                  style={{ color: 'white', opacity: 0.8 }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">Dashboard</h2>
            <p className="text-muted-foreground">Track your fitness journey</p>
          </div>
          <Link to="/log">
            <Button size="lg">
              <Plus className="h-5 w-5 mr-2" />
              Start Workout
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Workouts This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalWorkouts || 0}</div>
              <p className="text-xs text-muted-foreground">Completed sessions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Sets</CardTitle>
              <Dumbbell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalSets || 0}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalVolume.toLocaleString() || 0}</div>
              <p className="text-xs text-muted-foreground">lbs this month</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Workouts */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Workouts</CardTitle>
              <CardDescription>Your last 5 workout sessions</CardDescription>
            </CardHeader>
            <CardContent>
              {recentWorkouts.length === 0 ? (
                <p className="text-sm text-muted-foreground">No workouts logged yet.</p>
              ) : (
                <div className="space-y-4">
                  {recentWorkouts.map((workout) => (
                    <div
                      key={workout.id}
                      className="flex items-center justify-between p-3 rounded-lg border"
                    >
                      <div>
                        <p className="font-medium">
                          {workout.completed_at
                            ? new Date(workout.completed_at).toLocaleDateString()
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
                        {workout.notes && (
                          <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                            {workout.notes}
                          </p>
                        )}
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
                <p className="text-sm text-muted-foreground">No data yet. Start logging workouts!</p>
              ) : (
                <div className="space-y-4">
                  {personalBests.map((pb) => (
                    <div
                      key={pb.exerciseId}
                      className="flex items-center justify-between p-3 rounded-lg border"
                    >
                      <div>
                        <p className="font-medium">{pb.exerciseName}</p>
                        <p className="text-sm text-muted-foreground">{pb.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">{pb.maxWeight} lbs</p>
                        <p className="text-xs text-muted-foreground">
                          {pb.maxVolume.toLocaleString()} lbs vol
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
