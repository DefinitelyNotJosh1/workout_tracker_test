import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Dumbbell, Search, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Select } from "../components/ui/select";
import { useAppStore } from "../lib/store";
import { searchExercises } from "../db/queries";
import type { ExerciseCategory, MuscleGroup } from "../types";

const categories: { value: ExerciseCategory; label: string }[] = [
  { value: "strength", label: "Strength" },
  { value: "cardio", label: "Cardio" },
  { value: "flexibility", label: "Flexibility" },
];

const muscleGroups: { value: MuscleGroup; label: string }[] = [
  { value: "chest", label: "Chest" },
  { value: "back", label: "Back" },
  { value: "legs", label: "Legs" },
  { value: "shoulders", label: "Shoulders" },
  { value: "arms", label: "Arms" },
  { value: "core", label: "Core" },
  { value: "full_body", label: "Full Body" },
];

const categoryColors: Record<ExerciseCategory, string> = {
  strength: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  cardio: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  flexibility: "bg-green-500/10 text-green-500 border-green-500/20",
};

export default function Exercises() {
  const { db } = useAppStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<string>("");
  const [selectedExercise, setSelectedExercise] = useState<any | null>(null);

  const filteredExercises = useMemo(() => {
    if (!db) return [];

    return searchExercises(
      db,
      searchQuery,
      selectedCategory || undefined,
      selectedMuscleGroup || undefined
    );
  }, [db, searchQuery, selectedCategory, selectedMuscleGroup]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedMuscleGroup("");
  };

  const hasActiveFilters = searchQuery || selectedCategory || selectedMuscleGroup;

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
            <Link to="/exercises" className="text-sm font-medium text-primary">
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

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Exercise Library</h2>
          <p className="text-muted-foreground">
            Browse and search through available exercises
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid gap-4 md:grid-cols-4">
              <div className="md:col-span-2">
                <Label htmlFor="search" className="mb-2 block">
                  Search
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Search exercises..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="category" className="mb-2 block">
                  Category
                </Label>
                <Select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <Label htmlFor="muscle" className="mb-2 block">
                  Muscle Group
                </Label>
                <Select
                  id="muscle"
                  value={selectedMuscleGroup}
                  onChange={(e) => setSelectedMuscleGroup(e.target.value)}
                >
                  <option value="">All Muscle Groups</option>
                  {muscleGroups.map((mg) => (
                    <option key={mg.value} value={mg.value}>
                      {mg.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="mt-4 flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Active filters:</span>
                {searchQuery && (
                  <span className="text-xs bg-secondary px-2 py-1 rounded-full flex items-center gap-1">
                    "{searchQuery}"
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => setSearchQuery("")}
                    />
                  </span>
                )}
                {selectedCategory && (
                  <span className="text-xs bg-secondary px-2 py-1 rounded-full flex items-center gap-1">
                    {categories.find((c) => c.value === selectedCategory)?.label}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => setSelectedCategory("")}
                    />
                  </span>
                )}
                {selectedMuscleGroup && (
                  <span className="text-xs bg-secondary px-2 py-1 rounded-full flex items-center gap-1">
                    {muscleGroups.find((m) => m.value === selectedMuscleGroup)?.label}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => setSelectedMuscleGroup("")}
                    />
                  </span>
                )}
                <Button variant="ghost" size="sm" onClick={clearFilters} className="ml-2">
                  Clear all
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-4 text-sm text-muted-foreground">
          Showing {filteredExercises.length} exercise
          {filteredExercises.length !== 1 ? "s" : ""}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredExercises.map((exercise) => (
            <Card
              key={exercise.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedExercise(exercise)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{exercise.name}</CardTitle>
                  <span
                    className={`text-xs px-2 py-1 rounded-full border ${categoryColors[exercise.category]}`}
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
          <div className="text-center py-12">
            <p className="text-muted-foreground">No exercises found matching your criteria.</p>
          </div>
        )}
      </main>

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
                  <CardDescription className="mt-2 capitalize">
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
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedExercise.instructions && (
                  <div>
                    <h3 className="font-semibold mb-2">Instructions</h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedExercise.instructions}
                    </p>
                  </div>
                )}
                <div className="flex justify-end">
                  <Link to="/log" onClick={() => setSelectedExercise(null)}>
                    <Button>Log This Exercise</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
