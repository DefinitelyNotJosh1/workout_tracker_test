import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { Dumbbell, TrendingUp, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Select } from "../components/ui/select";
import { useAppStore } from "../lib/store";
import { getExerciseProgress, getPersonalBests } from "../db/queries";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { TimePeriod } from "../types";

const timePeriods: { value: TimePeriod; label: string }[] = [
  { value: "week", label: "Last Week" },
  { value: "month", label: "Last Month" },
  { value: "year", label: "Last Year" },
  { value: "all", label: "All Time" },
];

export default function Progress() {
  const { db, exercises } = useAppStore();
  const [selectedExerciseId, setSelectedExerciseId] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>("month");
  const [progressData, setProgressData] = useState<any[]>([]);
  const [personalBests, setPersonalBests] = useState<any[]>([]);

  // Load progress data when exercise or period changes
  useEffect(() => {
    if (!db) return;

    if (selectedExerciseId) {
      const data = getExerciseProgress(db, Number(selectedExerciseId), selectedPeriod);
      setProgressData(data);
    } else {
      setProgressData([]);
    }

    const pbs = getPersonalBests(db);
    setPersonalBests(pbs);
  }, [db, selectedExerciseId, selectedPeriod]);

  const selectedExercise = useMemo(() => {
    return exercises.find((e) => e.id === Number(selectedExerciseId));
  }, [exercises, selectedExerciseId]);

  const volumeData = useMemo(() => {
    return progressData.map((d) => ({
      date: d.date,
      volume: d.volume,
    }));
  }, [progressData]);

  const hasData = progressData.length > 0;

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
            <Link to="/progress" className="text-sm font-medium text-primary">
              Progress
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Progress Tracking</h2>
          <p className="text-muted-foreground">
            Visualize your strength gains and workout consistency
          </p>
        </div>

        {/* Exercise and Period Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Select Exercise</CardTitle>
            <CardDescription>Choose an exercise to view progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="exercise">Exercise</Label>
                <Select
                  id="exercise"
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

              <div>
                <Label htmlFor="period">Time Period</Label>
                <Select
                  id="period"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value as TimePeriod)}
                  disabled={!selectedExerciseId}
                >
                  {timePeriods.map((period) => (
                    <option key={period.value} value={period.value}>
                      {period.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {selectedExercise && (
          <div className="space-y-6">
            {/* Weight Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Weight Progress</CardTitle>
                <CardDescription>
                  Max weight per workout for {selectedExercise.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {hasData ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={progressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) =>
                          new Date(value).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                          })
                        }
                      />
                      <YAxis label={{ value: "Weight (lbs)", angle: -90, position: "insideLeft" }} />
                      <Tooltip
                        labelFormatter={(value) =>
                          new Date(value).toLocaleDateString(undefined, {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        }
                        formatter={(value) => [`${value ?? 0} lbs`, "Max Weight"]}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="weight"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                        name="Max Weight"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center">
                    <p className="text-muted-foreground">No data available for this time period.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Volume Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Volume Trend</CardTitle>
                <CardDescription>
                  Total volume (weight × reps) per workout
                </CardDescription>
              </CardHeader>
              <CardContent>
                {hasData ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={volumeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) =>
                          new Date(value).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                          })
                        }
                      />
                      <YAxis label={{ value: "Volume (lbs)", angle: -90, position: "insideLeft" }} />
                      <Tooltip
                        labelFormatter={(value) =>
                          new Date(value).toLocaleDateString(undefined, {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        }
                        formatter={(value) => [`${(value ?? 0).toLocaleString()} lbs`, "Volume"]}
                      />
                      <Legend />
                      <Bar
                        dataKey="volume"
                        fill="hsl(var(--primary))"
                        name="Total Volume"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center">
                    <p className="text-muted-foreground">No data available for this time period.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Stats Summary */}
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Current Max</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {progressData.length > 0 ? progressData[progressData.length - 1].weight : "-"}
                    <span className="text-sm font-normal text-muted-foreground ml-1">lbs</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {progressData.length > 0 &&
                      `from ${new Date(progressData[progressData.length - 1].date).toLocaleDateString()}`}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">All-Time Best</CardTitle>
                  <Award className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {Math.max(...progressData.map((d) => d.weight || 0)) || "-"}
                    <span className="text-sm font-normal text-muted-foreground ml-1">lbs</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {progressData.find(
                      (d) => d.weight === Math.max(...progressData.map((d) => d.weight || 0))
                    )?.date &&
                      `on ${new Date(
                        progressData.find(
                          (d) => d.weight === Math.max(...progressData.map((d) => d.weight || 0))
                        )!.date
                      ).toLocaleDateString()}`}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
                  <Dumbbell className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{progressData.length}</div>
                  <p className="text-xs text-muted-foreground">Sessions logged</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* All Personal Bests */}
        {personalBests.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>All Personal Bests</CardTitle>
              <CardDescription>Your top lifts across all exercises</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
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
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
