import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAppStore } from "./lib/store";
import { initDatabase, saveDatabase } from "./db/init";
import { getExercises } from "./db/queries";
import { seedDatabase } from "./lib/exerciseSeedData";
import MainApp from "./pages/MainApp";

function App() {
  const { setDb, setExercises, setIsLoading } = useAppStore();
  const [initError, setInitError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const initApp = async () => {
      try {
        const db = await initDatabase();
        setDb(db);

        await seedDatabase(db);
        saveDatabase(); // Save after seeding to persist new exercises

        const exercises = getExercises(db);
        setExercises(exercises);

        // Load active workout if exists
        const { loadActiveWorkout } = useAppStore.getState();
        loadActiveWorkout();

        setIsLoading(false);
        setIsInitializing(false);

        const handleBeforeUnload = () => {
          saveDatabase();
        };
        window.addEventListener("beforeunload", handleBeforeUnload);

        const saveInterval = setInterval(() => {
          saveDatabase();
        }, 30000);

        return () => {
          window.removeEventListener("beforeunload", handleBeforeUnload);
          clearInterval(saveInterval);
          saveDatabase();
        };
      } catch (error) {
        console.error("Failed to initialize app:", error);
        setInitError(error instanceof Error ? error.message : "Unknown error");
        setIsLoading(false);
        setIsInitializing(false);
      }
    };

    initApp();
  }, [setDb, setExercises, setIsLoading]);

  if (initError) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-destructive mb-4">Initialization Error</h1>
          <p className="text-muted-foreground">{initError}</p>
          <p className="text-sm text-muted-foreground mt-2">
            Please refresh the page to try again.
          </p>
        </div>
      </div>
    );
  }

  if (isInitializing) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '20px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          borderTop: '2px solid #3b82f6',
          borderRight: '2px solid transparent',
          animation: 'spin 1s linear infinite'
        }}></div>
        <p style={{ fontSize: '16px', color: '#666' }}>Loading Workout Tracker...</p>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainApp />} />
        {/* Keep old routes for compatibility, redirect to home */}
        <Route path="/exercises" element={<MainApp />} />
        <Route path="/log" element={<MainApp />} />
        <Route path="/progress" element={<MainApp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
