import type { Exercise } from "../types";

export const seedExercises: Omit<Exercise, "id" | "created_at">[] = [
  // Chest
  {
    name: "Bench Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "barbell",
    instructions:
      "Lie flat on a bench with feet on the floor. Grip the bar slightly wider than shoulder-width. Lower the bar to mid-chest, then press up until arms are fully extended.",
  },
  {
    name: "Incline Dumbbell Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "dumbbell",
    instructions:
      "Set bench to 30-45 degree angle. Hold dumbbells at shoulder height with palms facing forward. Press up until arms are extended, then lower with control.",
  },
  {
    name: "Chest Fly",
    category: "strength",
    muscle_group: "chest",
    equipment: "dumbbell",
    instructions:
      "Lie flat on a bench holding dumbbells above chest with palms facing each other. Lower arms out to sides in a wide arc until you feel a stretch, then return to start.",
  },
  {
    name: "Push-up",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Start in a plank position with hands slightly wider than shoulder-width. Lower body until chest nearly touches the floor, then push back up.",
  },
  {
    name: "Dips",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Grip parallel bars with arms straight. Lower body by bending elbows until upper arms are parallel to floor, then push back up.",
  },

  // Back
  {
    name: "Deadlift",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Stand with feet hip-width, barbell over mid-foot. Bend at hips and knees to grip the bar. Keep back straight, drive through heels to stand up with the bar.",
  },
  {
    name: "Pull-up",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Hang from a bar with an overhand grip, slightly wider than shoulders. Pull yourself up until chin clears the bar, then lower with control.",
  },
  {
    name: "Bent Over Row",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Bend forward at hips with back straight, holding barbell. Pull the bar to lower chest, squeezing shoulder blades together. Lower with control.",
  },
  {
    name: "Lat Pulldown",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Sit at a lat pulldown machine and grip the bar wider than shoulders. Pull the bar down to upper chest, squeezing lats. Return with control.",
  },
  {
    name: "Seated Cable Row",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Sit at a cable row machine with feet on the platform. Pull the handle to your lower abdomen, squeezing shoulder blades. Return with control.",
  },

  // Legs
  {
    name: "Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Stand with bar on upper back, feet shoulder-width apart. Lower into a squat until thighs are parallel to floor, then drive through heels to stand.",
  },
  {
    name: "Leg Press",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Sit in a leg press machine with feet shoulder-width on the platform. Lower the weight until knees are at 90 degrees, then press back up.",
  },
  {
    name: "Lunges",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells at sides. Step forward with one leg, lowering hips until both knees are at 90 degrees. Push back to start and alternate legs.",
  },
  {
    name: "Romanian Deadlift",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Hold barbell in front of thighs with knees slightly bent. Hinge at hips, lowering bar while keeping back straight. Return to start by squeezing glutes.",
  },
  {
    name: "Leg Curl",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Lie face down on a leg curl machine. Hook heels under the pad and curl heels toward glutes, squeezing hamstrings. Lower with control.",
  },
  {
    name: "Calf Raise",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Stand on a calf raise machine with balls of feet on the platform. Rise up onto toes, pause, then lower heels below the platform.",
  },

  // Shoulders
  {
    name: "Overhead Press",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Stand holding barbell at shoulder height with palms facing forward. Press the bar overhead until arms are fully extended. Lower with control.",
  },
  {
    name: "Lateral Raise",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells at sides. Raise arms out to sides until parallel to floor, leading with elbows. Lower with control.",
  },
  {
    name: "Front Raise",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells in front of thighs. Raise one arm at a time in front until parallel to floor. Lower with control and alternate.",
  },
  {
    name: "Rear Delt Fly",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Bend forward at hips with back straight, holding dumbbells. Raise arms out to sides until parallel to floor, squeezing rear delts. Lower with control.",
  },
  {
    name: "Face Pull",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "cable",
    instructions:
      "Set a cable pulley to face height. Pull the rope toward your face, elbows flaring out. Squeeze rear delts at the top, then return.",
  },

  // Arms
  {
    name: "Barbell Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Stand holding a barbell with palms facing forward. Curl the bar toward chest, keeping elbows stationary. Lower with control.",
  },
  {
    name: "Hammer Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells with palms facing each other. Curl both dumbbells toward shoulders, keeping palms facing in. Lower with control.",
  },
  {
    name: "Tricep Pushdown",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Stand at a cable machine with a rope or bar. Push down until arms are fully extended, keeping elbows stationary. Return with control.",
  },
  {
    name: "Overhead Tricep Extension",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Hold one dumbbell overhead with both hands. Lower the weight behind your head by bending elbows. Extend arms back to start.",
  },
  {
    name: "Skull Crusher",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Lie on a bench holding a barbell with arms extended. Lower the bar toward forehead by bending elbows. Extend back to start.",
  },

  // Core
  {
    name: "Plank",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start in a forearm plank position with body in a straight line. Hold the position while keeping core engaged.",
  },
  {
    name: "Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with knees bent and hands behind head. Curl shoulders off the floor by contracting abs. Lower with control.",
  },
  {
    name: "Leg Raise",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with legs straight. Raise legs toward ceiling while keeping them straight. Lower with control.",
  },
  {
    name: "Russian Twist",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Sit with knees bent, feet off the floor. Lean back slightly and rotate torso side to side, touching hands to the floor each side.",
  },
  {
    name: "Cable Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "cable",
    instructions:
      "Kneel in front of a cable machine holding the rope behind your head. Crunch down by contracting abs. Return to start.",
  },

  // Cardio
  {
    name: "Running",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Run at your desired pace, maintaining proper form with relaxed shoulders and midfoot strike.",
  },
  {
    name: "Cycling",
    category: "cardio",
    muscle_group: "legs",
    equipment: null,
    instructions: "Cycle at your desired pace and resistance, maintaining proper form with engaged core.",
  },
  {
    name: "Rowing",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Row using proper technique: legs first, then lean back, then arms pull. Reverse order on return.",
  },
  {
    name: "Jump Rope",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Jump rope with both feet together, keeping jumps low and using wrists to rotate the rope.",
  },
  {
    name: "Burpees",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Start standing. Drop into a squat, kick feet back into a plank, do a push-up, jump feet to hands, and explosively jump up.",
  },

  // Flexibility
  {
    name: "Cat-Cow Stretch",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "On hands and knees, alternate between arching your back (cow) and rounding it (cat), moving with your breath.",
  },
  {
    name: "Hamstring Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Sit with one leg extended, other foot against inner thigh. Reach toward extended foot's toes. Hold and repeat on other side.",
  },
  {
    name: "Hip Flexor Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Kneel on one knee, other foot forward. Push hips forward while keeping torso upright. Hold and switch sides.",
  },
  {
    name: "Shoulder Stretch",
    category: "flexibility",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions:
      "Bring one arm across your body and use the other arm to gently pull it closer. Hold and switch sides.",
  },
  {
    name: "Pigeon Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "From a plank, bring one knee forward behind its wrist. Extend the other leg back. Lower hips and hold. Switch sides.",
  },
];

export async function seedDatabase(db: any): Promise<void> {
  // Check if exercises already exist
  const result = db.exec("SELECT COUNT(*) as count FROM exercises");
  const count = result[0]?.values[0]?.[0] as number;

  if (count > 0) {
    return; // Already seeded
  }

  const insertStmt = db.prepare(`
    INSERT INTO exercises (name, category, muscle_group, equipment, instructions)
    VALUES (?, ?, ?, ?, ?)
  `);

  for (const exercise of seedExercises) {
    insertStmt.bind([
      exercise.name,
      exercise.category,
      exercise.muscle_group,
      exercise.equipment,
      exercise.instructions,
    ]);
    insertStmt.step();
    insertStmt.reset(); // Reset for next iteration
  }

  insertStmt.free();
}
