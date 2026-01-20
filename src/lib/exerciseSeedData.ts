import type { Exercise } from "../types";

export const seedExercises: Omit<Exercise, "id" | "created_at">[] = [
  // CHEST
  {
    name: "Bench Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "barbell",
    instructions:
      "Lie flat on a bench with feet on the floor. Grip the bar slightly wider than shoulder-width. Lower the bar to mid-chest, then press up until arms are fully extended.",
  },
  {
    name: "Close Grip Bench Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "barbell",
    instructions:
      "Lie flat on a bench with feet on the floor. Grip the bar with hands shoulder-width apart. Lower the bar to mid-chest, then press up until arms are fully extended.",
  },
  {
    name: "Incline Barbell Bench Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "barbell",
    instructions:
      "Set bench to 30-45 degree angle. Lie back and grip the bar slightly wider than shoulder-width. Lower the bar to upper chest, then press up.",
  },
  {
    name: "Decline Barbell Bench Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "barbell",
    instructions:
      "Set bench to a slight decline. Lie back and grip the bar slightly wider than shoulder-width. Lower the bar to lower chest, then press up.",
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
    name: "Decline Dumbbell Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "dumbbell",
    instructions:
      "Set bench to a slight decline. Hold dumbbells at shoulder height with palms facing forward. Press up until arms are extended, then lower with control.",
  },
  {
    name: "Flat Dumbbell Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "dumbbell",
    instructions:
      "Lie flat on a bench holding dumbbells at shoulder height. Press up until arms are extended, then lower with control.",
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
    name: "Incline Dumbbell Fly",
    category: "strength",
    muscle_group: "chest",
    equipment: "dumbbell",
    instructions:
      "Set bench to 30-45 degree angle. Hold dumbbells above chest with palms facing each other. Lower arms out to sides in a wide arc, then return to start.",
  },
  {
    name: "Cable Chest Fly",
    category: "strength",
    muscle_group: "chest",
    equipment: "cable",
    instructions:
      "Set pulleys to above shoulder height. Stand between pulleys and hold handles. Bring hands together in front of you with a slight bend in elbows.",
  },
  {
    name: "Low Cable Fly",
    category: "strength",
    muscle_group: "chest",
    equipment: "cable",
    instructions:
      "Set pulleys to low position. Stand between pulleys holding handles. Bring hands up and together in front of you with a slight bend in elbows.",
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
    name: "Wide Grip Push-up",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Start in a plank position with hands wide, outside shoulder width. Lower body until chest nearly touches the floor, then push back up.",
  },
  {
    name: "Diamond Push-up",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Start in a plank position with hands close together under chest, forming a diamond shape with thumbs and index fingers. Lower and push up.",
  },
  {
    name: "Incline Push-up",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Place hands on an elevated surface like a bench or counter. Perform push-ups with body at an incline.",
  },
  {
    name: "Decline Push-up",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Place feet on an elevated surface with hands on the floor. Perform push-ups with body at a decline.",
  },
  {
    name: "Dips",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Grip parallel bars with arms straight. Lower body by bending elbows until upper arms are parallel to floor, then push back up. Lean forward for more chest emphasis.",
  },
  {
    name: "Machine Chest Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "machine",
    instructions:
      "Sit in a chest press machine with back flat against the pad. Grip handles and press forward until arms are extended. Return with control.",
  },
  {
    name: "Pec Deck Machine",
    category: "strength",
    muscle_group: "chest",
    equipment: "machine",
    instructions:
      "Sit in a pec deck machine with back against the pad. Place arms behind the pads and bring them together in front of you. Return with control.",
  },
  {
    name: "Landmine Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "barbell",
    instructions:
      "Place one end of a barbell in a corner or landmine attachment. Hold the other end at shoulder height and press upward at an angle.",
  },
  {
    name: "Floor Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "barbell",
    instructions:
      "Lie on the floor holding a barbell. Lower elbows until they touch the floor, then press up. Limited range of motion compared to bench press.",
  },
  {
    name: "Svend Press",
    category: "strength",
    muscle_group: "chest",
    equipment: "dumbbell",
    instructions:
      "Hold a weight plate at chest height with arms wrapped around it. Press it straight out in front of you, then bring it back to chest.",
  },
  {
    name: "Clap Push-up",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Perform a push-up explosively so your hands leave the floor, clapping together before landing. Advanced plyometric exercise.",
  },
  {
    name: "Archer Push-up",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Start in a wide push-up position. Lower to one side while keeping the opposite arm straight. Push back up and alternate sides.",
  },
  {
    name: "Sternum Push-up",
    category: "strength",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Perform a push-up with hands positioned lower on your torso, closer to your abs. Targets lower chest more.",
  },

  // BACK
  {
    name: "Deadlift",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Stand with feet hip-width, barbell over mid-foot. Bend at hips and knees to grip the bar. Keep back straight, drive through heels to stand up with the bar.",
  },
  {
    name: "Sumo Deadlift",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Stand with feet wide, toes pointed out. Grip the bar between legs with hands shoulder-width. Keep back straight, drive through heels to stand.",
  },
  {
    name: "Romanian Deadlift",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Hold barbell in front of thighs with knees slightly bent. Hinge at hips, lowering bar while keeping back straight. Return to start by squeezing glutes.",
  },
  {
    name: "Rack Pull",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Set barbell on racks at knee height. Grip the bar and stand up by driving through heels and extending hips. Focus on upper back and traps.",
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
    name: "Chin-up",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Hang from a bar with an underhand grip, shoulder-width apart. Pull yourself up until chin clears the bar, then lower with control.",
  },
  {
    name: "Wide Grip Pull-up",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Hang from a bar with a very wide overhand grip. Pull yourself up until chin clears the bar, focusing on lat engagement.",
  },
  {
    name: "Neutral Grip Pull-up",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Hang from a parallel bar with palms facing each other. Pull yourself up until chin clears the bar.",
  },
  {
    name: "Weighted Pull-up",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Perform a pull-up while holding a dumbbell between feet or wearing a weighted vest. Increases resistance for strength.",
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
    name: "Wide Grip Lat Pulldown",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Sit at a lat pulldown machine with a very wide grip on the bar. Pull down to upper chest, focusing on outer lats.",
  },
  {
    name: "Reverse Grip Lat Pulldown",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Sit at a lat pulldown machine with an underhand grip. Pull the bar down to upper chest, focusing on lower lats.",
  },
  {
    name: "Single Arm Lat Pulldown",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Kneel at a cable machine and grip a single handle with one hand. Pull down to your side, focusing on lat isolation.",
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
    name: "Pendlay Row",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Start with barbell on floor. Each rep, explosively pull the bar to lower chest, then return it to the floor. Maintains constant back angle.",
  },
  {
    name: "Underhand Row",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Bend forward at hips with back straight, holding barbell with underhand grip. Pull the bar to lower abdomen.",
  },
  {
    name: "T-Bar Row",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Straddle a barbell with one end anchored. Grip the bar near the weight and pull it toward your chest, keeping back straight.",
  },
  {
    name: "One Arm Dumbbell Row",
    category: "strength",
    muscle_group: "back",
    equipment: "dumbbell",
    instructions:
      "Place one hand and knee on a bench, back parallel to floor. Pull dumbbell to your side using the other arm, squeezing the shoulder blade.",
  },
  {
    name: "Chest Supported Row",
    category: "strength",
    muscle_group: "back",
    equipment: "dumbbell",
    instructions:
      "Lie chest-down on an incline bench. Row dumbbells up toward your hips, squeezing your upper back together.",
  },
  {
    name: "Seated Cable Row",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Sit at a cable row machine with feet on the platform. Pull the handle to your lower abdomen, squeezing shoulder blades. Return with control.",
  },
  {
    name: "Single Arm Cable Row",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Sit at a cable row machine and grip a single handle with one hand. Pull to your side, focusing on unilateral back development.",
  },
  {
    name: "Face Pull",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Set a cable pulley to face height. Pull the rope toward your face, elbows flaring out. Squeeze rear delts at the top.",
  },
  {
    name: "Straight Arm Pulldown",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Stand at a cable pulley with a straight bar. Keep arms straight and pull the bar down to your thighs, focusing on lats.",
  },
  {
    name: "Shrug",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Hold barbell at arms' length in front of you. Elevate shoulders toward ears, hold briefly, then lower. Keep arms straight throughout.",
  },
  {
    name: "Dumbbell Shrug",
    category: "strength",
    muscle_group: "back",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells at your sides. Elevate shoulders toward ears, hold briefly, then lower. Keep arms straight throughout.",
  },
  {
    name: "Cable Shrug",
    category: "strength",
    muscle_group: "back",
    equipment: "cable",
    instructions:
      "Stand at a cable machine holding a low pulley in each hand. Elevate shoulders toward ears, hold, then lower.",
  },
  {
    name: "Farmer's Walk",
    category: "strength",
    muscle_group: "back",
    equipment: "dumbbell",
    instructions:
      "Hold heavy dumbbells at your sides and walk for distance. Keep shoulders down and back, core engaged.",
  },
  {
    name: "Hyperextension",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Lie face down on a hyperextension bench with feet anchored. Raise upper body until parallel to floor, then lower.",
  },
  {
    name: "Weighted Hyperextension",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Lie face down on a hyperextension bench holding a weight plate against your chest. Raise upper body, then lower.",
  },
  {
    name: "Reverse Hyperextension",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Lie face down on a bench with hips at the edge. Raise legs up until parallel to floor, squeezing glutes and lower back.",
  },
  {
    name: "Bird Dog",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Start on hands and knees. Extend opposite arm and leg until parallel to floor. Hold briefly, then switch sides.",
  },
  {
    name: "Superman Hold",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Lie face down with arms extended in front. Lift arms, legs, and chest off the floor simultaneously. Hold.",
  },
  {
    name: "Inverted Row",
    category: "strength",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Lie under a bar set at waist height. Grip the bar and pull your chest to the bar, keeping body straight like a plank.",
  },
  {
    name: "Meadows Row",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Straddle a landmine bar and grip the sleeve end. Row the bar toward your hip, focusing on upper back development.",
  },
  {
    name: "Snatch Grip Deadlift",
    category: "strength",
    muscle_group: "back",
    equipment: "barbell",
    instructions:
      "Perform a deadlift with a very wide grip on the bar. Increases range of motion and upper back engagement.",
  },

  // LEGS
  {
    name: "Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Stand with bar on upper back, feet shoulder-width apart. Lower into a squat until thighs are parallel to floor, then drive through heels to stand.",
  },
  {
    name: "High Bar Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Place bar high on traps, feet shoulder-width. Squat down keeping torso more upright. Targets quads more.",
  },
  {
    name: "Low Bar Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Place bar lower on rear delts, feet shoulder-width. Squat with more forward lean. Targets posterior chain more.",
  },
  {
    name: "Front Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Hold barbell on front of shoulders with elbows high. Squat down until thighs are parallel, keeping torso upright.",
  },
  {
    name: "Goblet Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Hold a dumbbell vertically at chest height. Squat down until thighs are parallel, keeping elbows inside knees.",
  },
  {
    name: "Dumbbell Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells at your sides or on shoulders. Squat down until thighs are parallel to floor, then stand back up.",
  },
  {
    name: "Box Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Squat down until sitting on a box behind you, then stand back up. Eliminates stretch reflex and builds power.",
  },
  {
    name: "Overhead Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Hold barbell overhead with wide grip. Squat down while keeping the bar overhead and arms extended. Requires great mobility.",
  },
  {
    name: "Bulgarian Split Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Place one foot on a bench behind you. Squat down with the front leg until back knee nearly touches floor.",
  },
  {
    name: "Reverse Lunge",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells. Step one foot back and lower into a lunge. Return to start and alternate legs.",
  },
  {
    name: "Forward Lunge",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells. Step one foot forward and lower into a lunge until both knees are at 90 degrees. Return and alternate.",
  },
  {
    name: "Walking Lunge",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells at sides. Step forward into a lunge, then bring the back foot forward into the next lunge. Continue walking.",
  },
  {
    name: "Side Lunge",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells. Step to the side and lower into a lateral lunge, keeping one leg straight. Return and alternate.",
  },
  {
    name: "Curtsy Lunge",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells. Cross one leg behind the other and lower into a curtsy lunge. Return and alternate.",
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
    name: "Hack Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Position yourself in a hack squat machine with shoulders under the pads. Squat down until thighs are parallel, then press up.",
  },
  {
    name: "Leg Extension",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Sit in a leg extension machine. Hook feet under the pad and extend legs until straight. Squeeze quads at the top.",
  },
  {
    name: "Leg Curl",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Lie face down on a leg curl machine. Hook heels under the pad and curl heels toward glutes, squeezing hamstrings.",
  },
  {
    name: "Seated Leg Curl",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Sit in a leg curl machine with legs extended. Curl legs down by contracting hamstrings. Squeeze at the bottom.",
  },
  {
    name: "Standing Leg Curl",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Stand facing a leg curl machine. Curl one leg at a time by engaging your hamstring. Hold and squeeze.",
  },
  {
    name: "Romanian Deadlift",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Hold barbell in front of thighs with knees slightly bent. Hinge at hips, lowering bar while keeping back straight. Return by squeezing glutes.",
  },
  {
    name: "Dumbbell Romanian Deadlift",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells in front of thighs with knees slightly bent. Hinge at hips, lowering weights while keeping back straight.",
  },
  {
    name: "Good Morning",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Place bar on upper back. Hinge at hips while keeping legs slightly bent, lowering torso until parallel to floor. Return by squeezing hamstrings.",
  },
  {
    name: "Calf Raise",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Stand on a calf raise machine with balls of feet on the platform. Rise up onto toes, pause, then lower heels below the platform.",
  },
  {
    name: "Standing Dumbbell Calf Raise",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells at sides. Rise up onto toes, pause briefly at the top, then lower heels past parallel.",
  },
  {
    name: "Seated Calf Raise",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Sit in a calf raise machine with pads on thighs. Rise up onto toes by contracting calves. Lower and stretch.",
  },
  {
    name: "Donkey Calf Raise",
    category: "strength",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Bend forward at hips with hands on a bench for support. Have a partner sit on your lower back. Perform calf raises.",
  },
  {
    name: "Step-up",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells at sides. Step onto a box or bench with one foot, driving through that heel to step up. Step down and alternate.",
  },
  {
    name: "Lateral Step-up",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Stand beside a box. Step up laterally onto the box, driving through the outer leg. Step down and repeat on both sides.",
  },
  {
    name: "Hip Thrust",
    category: "strength",
    muscle_group: "legs",
    equipment: "barbell",
    instructions:
      "Rest upper back on a bench with a barbell across hips. Lower hips toward floor, then drive up by squeezing glutes.",
  },
  {
    name: "Glute Bridge",
    category: "strength",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Lie on back with knees bent and feet flat. Lift hips toward ceiling by squeezing glutes. Hold at the top, then lower.",
  },
  {
    name: "Single Leg Glute Bridge",
    category: "strength",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Lie on back with one leg extended. Lift hips using the bent leg, squeezing the glute. Lower and repeat.",
  },
  {
    name: "Cable Pull Through",
    category: "strength",
    muscle_group: "legs",
    equipment: "cable",
    instructions:
      "Face away from a low pulley holding the rope between legs. Hinge at hips and pull the rope through by extending hips.",
  },
  {
    name: "Sissy Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Stand holding onto something for support. Rise onto toes and lean back while lowering knees toward floor. Return to start.",
  },
  {
    name: "Pistol Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Stand on one leg with other leg extended in front. Lower into a squat on one leg, then stand back up. Advanced bodyweight exercise.",
  },
  {
    name: "Nordic Curl",
    category: "strength",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Kneel with feet anchored. Lower torso toward floor by extending knees, using hamstrings to control the descent. Advanced exercise.",
  },
  {
    name: "Sumo Squat",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Hold a dumbbell with both hands between legs. Take a wide stance and squat down, keeping toes pointed out.",
  },
  {
    name: "Kettlebell Swing",
    category: "strength",
    muscle_group: "legs",
    equipment: "kettlebell",
    instructions:
      "Hinge at hips holding a kettlebell between legs. explosively extend hips to swing the kettlebell to shoulder height.",
  },
  {
    name: "Goblet Lunge",
    category: "strength",
    muscle_group: "legs",
    equipment: "dumbbell",
    instructions:
      "Hold a dumbbell vertically at chest height. Step forward into a lunge, then return. Keep torso upright throughout.",
  },
  {
    name: "Wall Sit",
    category: "strength",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Lean back against a wall and slide down until thighs are parallel to floor. Hold this position for time.",
  },
  {
    name: " sled Drag",
    category: "strength",
    muscle_group: "legs",
    equipment: "other",
    instructions:
      "Load a sled with weight and drag it across a surface using a harness or straps. Great for building leg strength and conditioning.",
  },
  {
    name: " sled Push",
    category: "strength",
    muscle_group: "legs",
    equipment: "other",
    instructions:
      "Load a sled with weight and push it across a surface by driving through legs with arms extended on the sled handles.",
  },
  {
    name: "Single Leg Press",
    category: "strength",
    muscle_group: "legs",
    equipment: "machine",
    instructions:
      "Use a leg press machine with one leg at a time. Press the platform away by extending the leg. Addresses imbalances.",
  },

  // SHOULDERS
  {
    name: "Overhead Press",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Stand holding barbell at shoulder height with palms facing forward. Press the bar overhead until arms are fully extended.",
  },
  {
    name: "Push Press",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Hold barbell at shoulder height. Slightly bend knees, then explosively extend them while pressing the bar overhead.",
  },
  {
    name: "Push Jerk",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Hold barbell at shoulder height. Dip and drive overhead, then drop under the bar while catching it with arms extended.",
  },
  {
    name: "Split Jerk",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Hold barbell at shoulder height. Dip and drive overhead, split your legs forward and back to catch the bar.",
  },
  {
    name: "Seated Dumbbell Press",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Sit on a bench with back support. Hold dumbbells at shoulder height and press them overhead until arms are extended.",
  },
  {
    name: "Standing Dumbbell Press",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells at shoulder height. Press them overhead until arms are fully extended. Lower with control.",
  },
  {
    name: "Arnold Press",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells at shoulder height with palms facing you. Press overhead while rotating palms to face forward. Reverse on the way down.",
  },
  {
    name: "Military Press",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Stand with feet together. Hold barbell at shoulder height and press strictly overhead without using leg drive.",
  },
  {
    name: "Machine Shoulder Press",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "machine",
    instructions:
      "Sit in a shoulder press machine with back flat. Press the handles overhead until arms are extended. Lower with control.",
  },
  {
    name: "Landmine Press",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Place one end of a barbell in a corner or landmine. Hold the other end at shoulder and press upward at an angle.",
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
    name: "Seated Lateral Raise",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Sit on a bench holding dumbbells at sides. Raise arms out to sides until parallel to floor. Prevents using momentum.",
  },
  {
    name: "Cable Lateral Raise",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "cable",
    instructions:
      "Stand beside a cable pulley holding the handle with the opposite hand. Raise arm out to the side against constant resistance.",
  },
  {
    name: "Leaning Lateral Raise",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Hold onto something for support and lean away. Perform lateral raises with the free arm for increased stretch.",
  },
  {
    name: "Front Raise",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells in front of thighs. Raise one arm at a time in front until parallel to floor. Lower with control.",
  },
  {
    name: "Barbell Front Raise",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Hold a barbell with both hands in front of thighs. Raise the bar in front until parallel to floor. Lower with control.",
  },
  {
    name: "Plate Front Raise",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "other",
    instructions:
      "Hold a weight plate with both hands. Raise it in front until parallel to floor. Lower with control.",
  },
  {
    name: "Rear Delt Fly",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Bend forward at hips with back straight, holding dumbbells. Raise arms out to sides until parallel to floor, squeezing rear delts.",
  },
  {
    name: "Cable Rear Delt Fly",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "cable",
    instructions:
      "Set pulleys to chest height. Cross arms and pull cables out to sides, focusing on rear delts.",
  },
  {
    name: "Incline Rear Delt Fly",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Lie chest down on an incline bench. Raise dumbbells out to sides in a fly motion, targeting rear delts.",
  },
  {
    name: "Face Pull",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "cable",
    instructions:
      "Set a cable pulley to face height. Pull the rope toward your face, elbows flaring out. Squeeze rear delts at the top.",
  },
  {
    name: "Upright Row",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Hold barbell in front of thighs with close grip. Pull the bar up toward chin, leading with elbows. Keep bar close to body.",
  },
  {
    name: "Dumbbell Upright Row",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells in front of thighs. Pull them up toward chest by raising elbows high. Keep weights close to body.",
  },
  {
    name: "Cable Upright Row",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "cable",
    instructions:
      "Stand facing a low pulley holding a straight bar. Pull the bar up toward chin by raising elbows high.",
  },
  {
    name: "Shrug",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Hold barbell at arms' length. Elevate shoulders toward ears, hold briefly, then lower. Keep arms straight throughout.",
  },
  {
    name: "Barrel Shrug",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "barbell",
    instructions:
      "Hold barbell behind you. Elevate shoulders toward ears, focusing on the trap muscles. Hold and lower.",
  },
  {
    name: "Dumbbell Shrug",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Hold dumbbells at sides. Elevate shoulders toward ears, hold briefly, then lower. Keep arms straight.",
  },
  {
    name: "Overhead Carry",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Press dumbbells overhead and walk while keeping them extended. Builds shoulder stability and traps.",
  },
  {
    name: "Scaption",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells at sides. Raise arms at a 30-degree angle from your body (between front and side raise) until parallel to floor.",
  },
  {
    name: "Shoulder Tap",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions:
      "Start in a plank position. Lift one hand to tap the opposite shoulder, keeping hips stable. Alternate sides.",
  },
  {
    name: "Pike Push-up",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions:
      "Start in a downward dog position with hips high. Lower head toward floor by bending elbows, then press back up.",
  },
  {
    name: "Handstand Hold",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions:
      "Kick up into a handstand against a wall. Hold the position with arms fully extended, building shoulder stability.",
  },
  {
    name: "Wall Walk",
    category: "strength",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions:
      "Start in a plank facing away from a wall. Walk feet up the wall and walk hands in toward the wall. Reverse to come down.",
  },

  // ARMS - BICEPS
  {
    name: "Barbell Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Stand holding a barbell with palms facing forward. Curl the bar toward chest, keeping elbows stationary. Lower with control.",
  },
  {
    name: "EZ Bar Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Stand holding an EZ bar with palms facing forward. Curl the bar toward chest, keeping elbows stationary. EZ bar reduces wrist strain.",
  },
  {
    name: "Dumbbell Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells at sides with palms facing forward. Curl dumbbells toward shoulders, keeping elbows stationary.",
  },
  {
    name: "Hammer Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Stand holding dumbbells with palms facing each other. Curl both dumbbells toward shoulders, keeping palms facing in.",
  },
  {
    name: "Concentration Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Sit on a bench, lean forward with one arm hanging between legs. Curl the dumbbell toward shoulder, focusing on bicep peak.",
  },
  {
    name: "Incline Dumbbell Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Sit back on an incline bench holding dumbbells. Let arms hang straight down, then curl dumbbells toward shoulders.",
  },
  {
    name: "Preacher Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Place arms on a preacher curl bench. Curl the barbell toward face, keeping triceps on the pad throughout.",
  },
  {
    name: "Spider Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Lie chest-down on an incline bench. Curl the barbell toward face, keeping arms perpendicular to floor.",
  },
  {
    name: "Cable Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Stand at a cable machine holding a straight bar. Curl the bar toward chest, keeping constant tension on the muscle.",
  },
  {
    name: "Rope Hammer Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Stand at a cable machine holding a rope attachment. Curl the rope toward shoulders by flexing biceps with neutral grip.",
  },
  {
    name: "Single Arm Cable Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Stand at a cable machine holding a single handle. Curl one arm at a time toward shoulder, focusing on each bicep.",
  },
  {
    name: "21s",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Do 7 partial reps from bottom to midpoint, 7 from midpoint to top, then 7 full range curls. Great for bicep burnout.",
  },
  {
    name: "Zottman Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Curl dumbbells with palms up, rotate to palms down at the top, then lower with palms down. Targets both biceps and forearms.",
  },
  {
    name: "Reverse Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Hold barbell with palms facing down. Curl the bar toward chest by flexing the brachialis and forearms.",
  },
  {
    name: "Chin-up",
    category: "strength",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions:
      "Hang from a bar with underhand grip. Pull your chin above the bar, focusing on bicep engagement.",
  },

  // ARMS - TRICEPS
  {
    name: "Tricep Pushdown",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Stand at a cable machine with a rope or bar. Push down until arms are fully extended, keeping elbows stationary.",
  },
  {
    name: "Rope Tricep Pushdown",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Use a rope attachment. Push down and apart at the bottom, getting a deep contraction in the triceps.",
  },
  {
    name: "Overhead Tricep Extension",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Hold one dumbbell overhead with both hands. Lower the weight behind your head by bending elbows. Extend arms back up.",
  },
  {
    name: "Single Arm Overhead Tricep Extension",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Hold one dumbbell overhead with one hand. Lower behind your head by bending that elbow. Extend back up.",
  },
  {
    name: "Cable Overhead Tricep Extension",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Face away from a high pulley holding a rope. Extend arms overhead, then lower by bending elbows. Press back up.",
  },
  {
    name: "Skull Crusher",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Lie on a bench holding a barbell with arms extended. Lower the bar toward forehead by bending elbows. Extend back to start.",
  },
  {
    name: "EZ Bar Skull Crusher",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Use an EZ bar to reduce wrist strain. Lie on a bench and lower the bar to forehead by bending elbows.",
  },
  {
    name: "Dumbbell Skull Crusher",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Lie on a bench holding dumbbells. Lower weights to sides of forehead by bending elbows. Extend back up.",
  },
  {
    name: "Incline Skull Crusher",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Lie on an incline bench holding dumbbells. Lower weights behind your head by bending elbows. Extend back up.",
  },
  {
    name: "Close Grip Bench Press",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Lie on a bench and grip the bar with hands shoulder-width apart. Lower to chest and press up, focusing on triceps.",
  },
  {
    name: "Diamond Push-up",
    category: "strength",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions:
      "Place hands close together under chest forming a diamond shape. Perform push-ups focusing on triceps.",
  },
  {
    name: "Tricep Dip",
    category: "strength",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions:
      "Grip parallel bars with arms straight. Lower body by bending elbows until upper arms are parallel to floor. Push back up. Keep torso upright.",
  },
  {
    name: "Bench Dip",
    category: "strength",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions:
      "Place hands on edge of a bench behind you, legs extended. Lower body by bending elbows, then push back up.",
  },
  {
    name: "Machine Tricep Dip",
    category: "strength",
    muscle_group: "arms",
    equipment: "machine",
    instructions:
      "Use a tricep dip machine. Grip the handles and push your body weight down by extending arms. Return with control.",
  },
  {
    name: "Tricep Kickback",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Bend forward with one hand on a bench. Hold a dumbbell in the other hand and extend arm back by straightening elbow.",
  },
  {
    name: "Cable Tricep Kickback",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Use a low pulley. Bend forward and extend arm back by straightening elbow against constant resistance.",
  },
  {
    name: "Landmine Tricep Extension",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Place one end of a barbell in a corner. Hold the other end and extend arms overhead, then lower behind head.",
  },
  {
    name: " Tate Press",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Lie on a bench holding dumbbells together with palms facing you. Extend arms by pressing weights up without rotating wrists.",
  },
  {
    name: "Rolling Tricep Extension",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Lie on a bench holding a barbell with narrow grip. Extend arms, then lower to forehead by rolling the bar down your forearms.",
  },
  {
    name: "Bodyweight Tricep Extension",
    category: "strength",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions:
      "Place hands on a sturdy surface behind you, feet on floor. Lower body by bending elbows, then push back up.",
  },
  {
    name: "Cable Tricep Pressdown",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Stand at a high pulley holding a straight bar. Push down until arms are fully extended, keeping elbows tucked in.",
  },
  {
    name: "Reverse Grip Tricep Pushdown",
    category: "strength",
    muscle_group: "arms",
    equipment: "cable",
    instructions:
      "Hold the bar with an underhand grip. Push down until arms are extended, focusing on the medial tricep head.",
  },

  // FOREARMS
  {
    name: "Wrist Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Sit with forearms resting on thighs, palms up. Curl wrists upward by flexing forearms. Lower with control.",
  },
  {
    name: "Reverse Wrist Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Sit with forearms resting on thighs, palms down. Extend wrists upward by contracting forearm extensors.",
  },
  {
    name: "Behind the Back Barbell Wrist Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Stand holding a barbell behind you. Curl wrists upward by flexing forearms. Keep arms still throughout.",
  },
  {
    name: "Farmer's Walk",
    category: "strength",
    muscle_group: "arms",
    equipment: "dumbbell",
    instructions:
      "Hold heavy dumbbells at your sides and walk for distance. Grip strength and forearm endurance builder.",
  },
  {
    name: "Plate Pinch",
    category: "strength",
    muscle_group: "arms",
    equipment: "other",
    instructions:
      "Hold weight plates together by pinching them. Hold for time to build grip strength.",
  },
  {
    name: "Dead Hang",
    category: "strength",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions:
      "Hang from a bar with both hands. Hold for as long as possible to build grip and forearm strength.",
  },
  {
    name: "Fat Bar Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "barbell",
    instructions:
      "Use a thick bar or grip attachment for barbell curls. Increased thickness forces greater forearm engagement.",
  },
  {
    name: "Gripper",
    category: "strength",
    muscle_group: "arms",
    equipment: "other",
    instructions:
      "Use hand grippers to build crushing grip strength. Squeeze the handles together and hold for reps or time.",
  },
  {
    name: "Plate Curl",
    category: "strength",
    muscle_group: "arms",
    equipment: "other",
    instructions:
      "Pinch a weight plate with fingers and curl it by flexing the wrist. Builds finger and forearm strength.",
  },

  // CORE
  {
    name: "Plank",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start in a forearm plank position with body in a straight line. Hold the position while keeping core engaged.",
  },
  {
    name: "Side Plank",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on your side and prop up on one forearm. Keep body in a straight line and hold. Repeat on both sides.",
  },
  {
    name: "High Plank",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start in a push-up position with arms extended. Hold the position while keeping core tight and body straight.",
  },
  {
    name: "Plank to Push-up",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start in a forearm plank. Press up to hands one arm at a time, then lower back down one arm at a time. Alternate leading arms.",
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
    name: "Bicycle Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with hands behind head. Alternate bringing opposite elbow to knee while extending the other leg.",
  },
  {
    name: "Reverse Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with legs bent. Curl hips off the floor by bringing knees toward chest. Lower with control.",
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
    name: "Hanging Leg Raise",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Hang from a bar. Raise legs up by flexing hips and abs until legs are parallel to floor. Lower with control.",
  },
  {
    name: "Hanging Knee Raise",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Hang from a bar. Raise knees toward chest by flexing abs and hips. Lower with control.",
  },
  {
    name: "L Sit",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Support yourself on parallel bars or floor with legs extended straight in front. Hold with body forming an L shape.",
  },
  {
    name: "Russian Twist",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Sit with knees bent, feet off the floor. Lean back slightly and rotate torso side to side, touching hands to floor each side.",
  },
  {
    name: "Weighted Russian Twist",
    category: "strength",
    muscle_group: "core",
    equipment: "dumbbell",
    instructions:
      "Sit holding a weight plate or dumbbell. Lean back and rotate torso side to side, touching the weight to floor each side.",
  },
  {
    name: "Cable Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "cable",
    instructions:
      "Kneel in front of a cable machine holding the rope behind your head. Crunch down by contracting abs. Return to start.",
  },
  {
    name: "Cable Russian Twist",
    category: "strength",
    muscle_group: "core",
    equipment: "cable",
    instructions:
      "Kneel beside a cable machine holding the handle with both hands. Rotate torso away from the machine, pivoting at feet.",
  },
  {
    name: "Woodchop",
    category: "strength",
    muscle_group: "core",
    equipment: "cable",
    instructions:
      "Stand beside a cable machine. Grip the handle with both hands and pull it across your body in a diagonal chopping motion.",
  },
  {
    name: "Cable Pallof Press",
    category: "strength",
    muscle_group: "core",
    equipment: "cable",
    instructions:
      "Stand perpendicular to a cable machine at chest height. Press the handle straight out, resisting rotation.",
  },
  {
    name: "Ab Wheel Rollout",
    category: "strength",
    muscle_group: "core",
    equipment: "other",
    instructions:
      "Kneel holding an ab wheel. Roll forward extending arms, then roll back to start by contracting abs. Keep core tight.",
  },
  {
    name: "Barbell Rollout",
    category: "strength",
    muscle_group: "core",
    equipment: "barbell",
    instructions:
      "Kneel holding a barbell. Roll forward by extending arms, then roll back to start. More difficult than ab wheel.",
  },
  {
    name: "Dead Bug",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with arms and legs in the air. Lower opposite arm and leg toward floor while keeping lower back pressed down.",
  },
  {
    name: "Bird Dog",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start on hands and knees. Extend opposite arm and leg until parallel to floor. Hold, then switch sides.",
  },
  {
    name: "Mountain Climber",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start in a plank position. Drive one knee toward chest, then quickly switch legs. Keep core tight and hips low.",
  },
  {
    name: "Spider Climber",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start in a plank. Bring one foot outside same hand, staying low. Return to plank and alternate sides.",
  },
  {
    name: "V-Up",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie flat with arms extended overhead. Simultaneously raise legs and torso, reaching hands toward feet. Lower with control.",
  },
  {
    name: "Toe Touch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with legs extended toward ceiling. Curl upper body up and reach hands toward toes.",
  },
  {
    name: "Flutter Kick",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with legs extended. Lift legs slightly and kick them up and down in small, rapid motions.",
  },
  {
    name: "Scissor Kick",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with legs extended. Open and close legs in a scissoring motion, keeping them off the floor.",
  },
  {
    name: "Cross Body Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with hands behind head. Curl up and bring opposite elbow to knee, rotating torso. Alternate sides.",
  },
  {
    name: "Oblique Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with one ankle resting on opposite knee. Crunch up and bring opposite elbow toward the bent knee.",
  },
  {
    name: "Side Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on your side with knees bent. Crunch up by bringing shoulder toward hip, targeting obliques.",
  },
  {
    name: "Standing Cable Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "cable",
    instructions:
      "Kneel facing away from a cable machine with rope behind head. Crunch down by flexing spine against resistance.",
  },
  {
    name: "Machine Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "machine",
    instructions:
      "Sit in an ab machine with hands holding handles. Crunch down by contracting abs. Return with control.",
  },
  {
    name: "Decline Crunch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on a decline bench with feet secured. Perform crunches with increased range of motion and resistance.",
  },
  {
    name: "Dragon Flag",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on a bench and hold behind head. Lift entire body up by engaging core, keeping it straight. Lower with control. Advanced.",
  },
  {
    name: "Hollow Body Hold",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back and lift arms and legs off the floor, creating a hollow body position. Hold while keeping lower back pressed down.",
  },
  {
    name: "Arch Body Hold",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on your stomach and lift arms and legs off the floor, engaging your back and glutes. Hold the position.",
  },
  {
    name: "Windshield Wiper",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with arms out to sides. Lift legs and rotate them side to side like windshield wipers.",
  },
  {
    name: "Cable Woodchop",
    category: "strength",
    muscle_group: "core",
    equipment: "cable",
    instructions:
      "Set cable at high or low point. Pull diagonally across body using core rotation, mimicking a woodchopping motion.",
  },
  {
    name: "Medicine Ball Slam",
    category: "strength",
    muscle_group: "core",
    equipment: "other",
    instructions:
      "Hold a medicine ball overhead. Explosively slam it into the floor, catching it on the bounce or picking it up.",
  },
  {
    name: "Medicine Ball Throw",
    category: "strength",
    muscle_group: "core",
    equipment: "other",
    instructions:
      "Hold a medicine ball at chest. explosively throw it against a wall using your entire body, especially core rotation.",
  },
  {
    name: "Hollow Rock",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start in a hollow body hold. Rock back and forth while maintaining the hollow position. Dynamic core exercise.",
  },
  {
    name: "Tuck Planche",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start in a push-up position. Tuck knees into chest and lift hands off the ground, balancing on your arms. Hold.",
  },
  {
    name: "Front Lever",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Hang from a bar. Rotate body to horizontal position by engaging core and lats. Hold. Advanced gymnastic move.",
  },
  {
    name: "Back Lever",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Hang from a bar. Rotate body to horizontal position facing the ceiling. Hold. Advanced gymnastic move.",
  },
  {
    name: "Single Leg Stretch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with head and shoulders off floor. Pull one knee in while extending the other leg. Alternate in a cycling motion.",
  },
  {
    name: "Double Leg Stretch",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with head and shoulders off floor. Pull both knees in, then extend legs and arms straight out. Return and repeat.",
  },
  {
    name: "Scissors",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with head and shoulders lifted. Open and close legs in a scissoring motion while pulsing arms.",
  },
  {
    name: "Hundred",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with legs extended at 45 degrees. Lift head and arms. Pulse arms up and down for 100 beats.",
  },
  {
    name: "Teaser",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie flat. Roll up while lifting legs to form a V shape, balancing on your sit bones. Lower with control. Pilates move.",
  },
  {
    name: "Boat Pose",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Sit and balance on your sit bones with legs and arms lifted, forming a V shape. Hold. Yoga pose.",
  },
  {
    name: "Tabletop Bridge",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Sit with knees bent and hands behind you. Lift hips into a table position, engaging core and glutes. Hold.",
  },
  {
    name: "Forearm Side Plank",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on your side and prop up on one forearm. Lift hips to create a straight line from head to heels. Hold.",
  },
  {
    name: "Weighted Plank",
    category: "strength",
    muscle_group: "core",
    equipment: "dumbbell",
    instructions:
      "Get into a plank position with a weight plate on your back. Hold the position with added resistance.",
  },
  {
    name: "Cable Pull Through",
    category: "strength",
    muscle_group: "core",
    equipment: "cable",
    instructions:
      "Face away from a low pulley holding the rope between legs. Hinge at hips and pull rope through, engaging posterior chain.",
  },
  {
    name: "Stir the Pot",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Start in a forearm plank on a stability ball. Move forearms in small circles, engaging core for stability.",
  },
  {
    name: "Stability Ball Plank",
    category: "strength",
    muscle_group: "core",
    equipment: "other",
    instructions:
      "Place forearms on a stability ball and hold a plank position. The unstable surface increases core engagement.",
  },
  {
    name: "Stability Ball Rollout",
    category: "strength",
    muscle_group: "core",
    equipment: "other",
    instructions:
      "Kneel with forearms on a stability ball. Roll forward by extending arms, then roll back to start.",
  },
  {
    name: "Cable Hanging Leg Raise",
    category: "strength",
    muscle_group: "core",
    equipment: "cable",
    instructions:
      "Hang from a bar holding a cable between your feet. Perform leg raises with added resistance.",
  },
  {
    name: "Dragon Sit-Up",
    category: "strength",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie flat holding onto something overhead. Sit up while keeping arms overhead, engaging core throughout.",
  },

  // CARDIO
  {
    name: "Running",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Run at your desired pace, maintaining proper form with relaxed shoulders and midfoot strike.",
  },
  {
    name: "Treadmill Running",
    category: "cardio",
    muscle_group: "legs",
    equipment: "machine",
    instructions: "Run on a treadmill with incline options for varied intensity. Good for controlled pace training.",
  },
  {
    name: "Jogging",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Run at a comfortable, conversational pace. Great for building aerobic base.",
  },
  {
    name: "Sprinting",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Run at maximum effort for short distances. Focus on powerful arm drive and leg turnover.",
  },
  {
    name: "Interval Running",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Alternate between high-intensity sprints and low-intensity recovery periods. Improves speed and endurance.",
  },
  {
    name: "Cycling",
    category: "cardio",
    muscle_group: "legs",
    equipment: null,
    instructions: "Cycle at your desired pace and resistance, maintaining proper form with engaged core.",
  },
  {
    name: "Stationary Bike",
    category: "cardio",
    muscle_group: "legs",
    equipment: "machine",
    instructions: "Pedal on a stationary bike with adjustable resistance. Low impact cardio option.",
  },
  {
    name: "Spin Bike",
    category: "cardio",
    muscle_group: "legs",
    equipment: "machine",
    instructions: "High-intensity indoor cycling with varied resistance and cadence. Often instructor-led.",
  },
  {
    name: "Air Bike",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "machine",
    instructions: "Use an assault bike with moving handles. Push and pull with arms while pedaling with legs.",
  },
  {
    name: "Rowing",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Row using proper technique: legs first, then lean back, then arms pull. Reverse order on return.",
  },
  {
    name: "Ergometer Row",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "machine",
    instructions: "Use a rowing machine for controlled indoor cardio. Great full-body low-impact workout.",
  },
  {
    name: "Jump Rope",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Jump rope with both feet together, keeping jumps low and using wrists to rotate the rope.",
  },
  {
    name: "Double Unders",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Jump rope higher, passing the rope twice under your feet in one jump. Advanced skill.",
  },
  {
    name: "Box Jumps",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Jump onto a box or platform, landing softly. Step down and repeat. Builds explosive power.",
  },
  {
    name: "Burpees",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Start standing. Drop into a squat, kick feet back into a plank, do a push-up, jump feet to hands, and explosively jump up.",
  },
  {
    name: "Burpee Pull-up",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Perform a burpee under a pull-up bar, then do a pull-up at the top. Advanced full-body exercise.",
  },
  {
    name: "Jumping Jacks",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Stand with feet together, arms at sides. Jump while spreading feet and raising arms overhead. Jump back to start.",
  },
  {
    name: "Mountain Climbers",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Start in a plank position. Rapidly alternate driving knees toward chest while keeping hips low.",
  },
  {
    name: "High Knees",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Run in place, bringing knees up to hip height rapidly. Pump arms to match cadence.",
  },
  {
    name: "Butt Kicks",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Run in place, kicking heels up toward glutes rapidly.",
  },
  {
    name: "Skaters",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Jump laterally from one foot to the other, landing on one foot and swinging the other leg behind. Mimics speed skaters.",
  },
  {
    name: "Stair Climber",
    category: "cardio",
    muscle_group: "legs",
    equipment: "machine",
    instructions: "Step continuously on a stair climber machine. Great for lower body endurance.",
  },
  {
    name: "Stair Master",
    category: "cardio",
    muscle_group: "legs",
    equipment: "machine",
    instructions: "Use a revolving staircase machine for continuous climbing. Higher intensity than regular stairs.",
  },
  {
    name: "Elliptical",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "machine",
    instructions: "Glide on an elliptical machine with moving handles. Low impact full-body cardio.",
  },
  {
    name: "Swimming",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Swim laps using any stroke. Excellent full-body, low-impact cardio.",
  },
  {
    name: "Freestyle Swimming",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Swim freestyle focusing on proper form: reach, catch, pull, and recovery phases.",
  },
  {
    name: "Backstroke",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Swim on your back, alternating arm movements. Great for back and shoulder development.",
  },
  {
    name: "Breaststroke",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Swim with a frog kick and simultaneous arm pull. Lower intensity but technical.",
  },
  {
    name: "Butterfly",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Swim butterfly with dolphin kick and simultaneous arm recovery. Most challenging stroke.",
  },
  {
    name: "Kickboard Swimming",
    category: "cardio",
    muscle_group: "legs",
    equipment: "other",
    instructions: "Hold a kickboard and swim using only legs. Great for leg-focused cardio.",
  },
  {
    name: "Pull Buoy Swimming",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Place a pull buoy between legs and swim using only arms. Isolates upper body.",
  },
  {
    name: "HIIT",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions:
      "High-intensity interval training. Alternate short bursts of maximum effort with rest periods.",
  },
  {
    name: "Tabata",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "20 seconds of maximum effort, 10 seconds of rest, repeated 8 times. Total 4 minutes.",
  },
  {
    name: "Battle Ropes",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions:
      "Hold ends of heavy ropes. Alternately raise and lower each arm to create waves. Various patterns for variety.",
  },
  {
    name: "Sled Push",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Load a sled and push it across a surface. Excellent for conditioning and leg strength.",
  },
  {
    name: "Sled Drag",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Load a sled and drag it backward by walking. Builds posterior chain strength.",
  },
  {
    name: "Prowler Push",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Push a prowler sled across a surface using low handles. Great for explosive leg drive.",
  },
  {
    name: "Farmer's Walk",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "dumbbell",
    instructions: "Walk while holding heavy dumbbells at your sides. Builds grip strength and conditioning.",
  },
  {
    name: "Bear Crawl",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Crawl on hands and feet with hips high. Move opposite arm and leg together.",
  },
  {
    name: "Crab Walk",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Walk on hands and feet with stomach facing up. Great for shoulder and hip mobility.",
  },
  {
    name: "Lateral Shuffle",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stay in an athletic stance and shuffle laterally, never crossing feet. Keep hips low.",
  },
  {
    name: "Dot Drill",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Jump quickly on a dot pattern (5 dots) in various sequences. Builds foot speed and agility.",
  },
  {
    name: "Agility Ladder",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Perform various footwork patterns through an agility ladder as quickly as possible.",
  },
  {
    name: "Suicide Drills",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Sprint to progressively farther lines, touch, and return. Start with short sprints, increase distance each rep.",
  },
  {
    name: "Shuttle Run",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sprint back and forth between two points. Measure time for set distance or duration.",
  },
  {
    name: "Boxing",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Shadow box or use a heavy bag. Throw punches in combinations while moving head and feet.",
  },
  {
    name: "Kickboxing",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Combine punches with kicks and knee strikes. High-intensity full-body cardio.",
  },
  {
    name: "Heavy Bag",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Strike a heavy bag with punches, elbows, kicks, and knees. Great for power and conditioning.",
  },
  {
    name: "Speed Bag",
    category: "cardio",
    muscle_group: "arms",
    equipment: "other",
    instructions: "Hit a small swinging bag in a rhythm. Builds shoulder endurance and hand-eye coordination.",
  },
  {
    name: "Shadow Boxing",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Box against an imaginary opponent. Focus on form, footwork, and combinations.",
  },
  {
    name: "Sparring",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Practice boxing or kickboxing with a partner. Full-contact fighting with protective gear.",
  },
  {
    name: "MMA Conditioning",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions:
      "Mixed martial arts drills including grappling, striking, and ground work. High-intensity combat sports training.",
  },
  {
    name: "Kettlebell Swing",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "kettlebell",
    instructions:
      "Hinge at hips holding a kettlebell. Explosively extend hips to swing the kettlebell to shoulder height.",
  },
  {
    name: "Kettlebell Snatch",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "kettlebell",
    instructions:
      "Swing kettlebell between legs, then explosively pull it overhead in one motion. Full-body explosive movement.",
  },
  {
    name: "Kettlebell Clean",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "kettlebell",
    instructions:
      "Swing kettlebell between legs, then explosively pull it to rack position at shoulder. Builds explosive power.",
  },
  {
    name: "VersaClimber",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "machine",
    instructions:
      "Use a VersaClimber machine that simulates climbing with both arms and legs moving. Low-impact, high-intensity.",
  },
  {
    name: "Rower Intervals",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "machine",
    instructions:
      "Alternate between high-intensity rowing sprints and recovery periods on a rowing machine. Improves power and endurance.",
  },
  {
    name: "Assault Bike",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "machine",
    instructions:
      "Use an air bike with moving handles. Increase resistance by pedaling faster. Great for HIIT workouts.",
  },
  {
    name: "Ski Erg",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "machine",
    instructions:
      "Use a ski ergometer that simulates poling motion. Great for upper body cardio and endurance.",
  },
  {
    name: "Airdyne",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "machine",
    instructions:
      "Use an Airdyne bike with moving arm handles. Resistance increases with pedaling speed.",
  },
  {
    name: "Step Mill",
    category: "cardio",
    muscle_group: "legs",
    equipment: "machine",
    instructions: "Walk continuously on a rotating staircase. More challenging than regular stair climbing.",
  },
  {
    name: "Incline Walking",
    category: "cardio",
    muscle_group: "legs",
    equipment: "machine",
    instructions: "Walk on a treadmill with high incline. Low-impact but effective cardio.",
  },
  {
    name: "Rucking",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions: "Walk or hike while carrying a weighted backpack. Builds strength and endurance.",
  },
  {
    name: "Hiking",
    category: "cardio",
    muscle_group: "legs",
    equipment: null,
    instructions: "Walk outdoors on trails or hills. Great for leg strength and cardiovascular health.",
  },
  {
    name: "Trail Running",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Run on uneven terrain outdoors. Builds stabilizer muscles and proprioception.",
  },
  {
    name: "Beach Running",
    category: "cardio",
    muscle_group: "full_body",
    equipment: null,
    instructions: "Run on sand for added resistance. Builds leg strength and challenges stability.",
  },
  {
    name: "Stair Running",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Run up actual stairs or stadium steps. Excellent for building explosive leg power.",
  },
  {
    name: "Wall Ball",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions:
      "Hold a medicine ball at chest height. Squat down, stand up explosively, and throw the ball at a target on the wall.",
  },
  {
    name: "Thrusters",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "barbell",
    instructions:
      "Hold barbell at shoulder height. Squat down, then explosively stand up and press the bar overhead.",
  },
  {
    name: "Wall Balls",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "other",
    instructions:
      "Squat with a medicine ball, stand up explosively, and throw the ball at a wall target. Catch and repeat.",
  },
  {
    name: "Jump Squats",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Squat down and explosively jump up. Land softly and immediately go into the next rep. Plyometric exercise.",
  },
  {
    name: "Tuck Jumps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Jump up and bring knees toward chest. Land softly and immediately explode into the next jump.",
  },
  {
    name: "Broad Jumps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Jump forward as far as possible, landing softly. Focus on horizontal distance.",
  },
  {
    name: "Vertical Jump",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Jump as high as possible from a standstill. Measure reach vs. jump height.",
  },
  {
    name: "Depth Jump",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Step off a box and immediately jump up upon landing. Advanced plyometric for explosive power.",
  },
  {
    name: "Lateral Jumps",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Jump side to side over a line or small hurdle. Builds lateral explosive power.",
  },
  {
    name: "Single Leg Hops",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Hop forward continuously on one leg. Switch legs and repeat. Builds single-leg power.",
  },
  {
    name: "Skier Jumps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Jump side to side with feet together, mimicking a skier's motion.",
  },
  {
    name: "Slalom Jumps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Jump side to side over imaginary slalom gates, staying low and athletic.",
  },
  {
    name: "Squat Thrusts",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Start standing. Drop into a squat, kick feet back into plank, then jump feet back to hands and stand up.",
  },
  {
    name: "Half Burpees",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Drop into a squat, kick feet back into plank, then jump feet back to hands. No push-up or final jump.",
  },
  {
    name: "Plank Jacks",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "In a plank position, jump feet wide and back together like a jumping jack.",
  },
  {
    name: "Frogger",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "In a plank, jump feet forward outside hands, then jump back to plank. Continue moving forward.",
  },
  {
    name: "Inchworms",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Stand tall, walk hands out to plank position, do a push-up, walk feet to hands, and stand up.",
  },
  {
    name: "Walking Lunges",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Step forward into a lunge, bring back foot forward into the next lunge. Continue walking forward.",
  },
  {
    name: "Jumping Lunges",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Start in a lunge. Jump and switch legs in mid-air, landing in a lunge on the opposite side.",
  },
  {
    name: "Split Squat Jumps",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Start in a lunge position. Jump up and switch legs in mid-air. Land softly.",
  },
  {
    name: "Speed Skaters",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Jump laterally from one foot to the other, swinging arms across body. Mimics speed skating motion.",
  },
  {
    name: "Tuck Jumps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Jump up and bring knees to chest. Grab shins briefly at the top of the jump. Land softly.",
  },
  {
    name: "Star Jumps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Start in a squat. Jump up, extending arms and legs out to form a star shape. Land softly.",
  },
  {
    name: "Plyo Push-ups",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Perform a push-up explosively so hands leave the floor. Clap if possible.",
  },
  {
    name: "Lateral Hops",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Hop side to side over a line or small object. Stay light on the balls of your feet.",
  },
  {
    name: "180 Degree Jumps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Jump and rotate 180 degrees in mid-air. Land facing the opposite direction.",
  },
  {
    name: "360 Degree Jumps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Jump and rotate 360 degrees in mid-air. Land facing the same direction.",
  },
  {
    name: "Knee Tuck Jumps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Jump and bring both knees toward chest in mid-air. Land softly.",
  },
  {
    name: "Heel Touches",
    category: "cardio",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions:
      "Lie on back with knees bent. Crunch up and alternate touching each heel with your hands.",
  },
  {
    name: "Toe Taps",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Lie face up with legs extended. Lift shoulders and alternate tapping toes with hands.",
  },
  {
    name: "Sprint Starts",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Start in various positions (3-point stance, seated, etc.) and explode into a maximum sprint.",
  },
  {
    name: "Wall Sits",
    category: "cardio",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Lean back against a wall and slide down until thighs are parallel. Hold the position.",
  },
  {
    name: "Static Holds",
    category: "cardio",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Hold various challenging positions like planks, hanging, or L-sits for time.",
  },

  // FLEXIBILITY & MOBILITY
  {
    name: "Cat-Cow Stretch",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "On hands and knees, alternate between arching your back (cow) and rounding it (cat), moving with your breath.",
  },
  {
    name: "Child's Pose",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Kneel with big toes touching, sit back on heels, and stretch arms forward on the floor. Rest forehead down.",
  },
  {
    name: "Downward Dog",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Start in a plank and lift hips up and back, forming an inverted V. Press heels toward floor.",
  },
  {
    name: "Upward Dog",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions:
      "Lie face down, place hands under shoulders, and press up while extending spine. Tops of feet on floor.",
  },
  {
    name: "Cobra Pose",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Lie face down, hands under shoulders. Press up through hands, lifting chest and extending spine gently.",
  },
  {
    name: "Hamstring Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Sit with one leg extended, other foot against inner thigh. Reach toward extended foot's toes. Hold and repeat.",
  },
  {
    name: "Standing Hamstring Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Stand and hinge at hips, reaching toward toes while keeping legs straight.",
  },
  {
    name: "Lying Hamstring Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Lie on back and lift one leg, holding it behind the thigh. Gently pull toward chest.",
  },
  {
    name: "Quad Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Stand on one leg, pulling the other foot toward your glutes. Hold a wall for balance if needed.",
  },
  {
    name: "Kneeling Quad Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Kneel on one knee, other foot in front. Lean forward to stretch the quad of the kneeling leg.",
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
    name: "Lunge with Spinal Twist",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "In a lunge, place one hand on floor and twist toward the front leg. Opens hips and spine.",
  },
  {
    name: "Butterfly Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Sit with soles of feet together and knees out. Hold feet and gently press knees toward floor.",
  },
  {
    name: "Frog Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "On hands and knees, spread knees wide and sink hips back toward heels. Opens inner thighs.",
  },
  {
    name: "Pigeon Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "From a plank, bring one knee forward behind its wrist. Extend the other leg back. Lower hips and hold.",
  },
  {
    name: "Reclined Pigeon",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Lie on back, cross one ankle over the opposite knee, and pull the legs toward chest.",
  },
  {
    name: "Figure 4 Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Lie on back, cross one ankle over the opposite knee, and pull the uncrossed leg toward chest.",
  },
  {
    name: "Calf Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions:
      "Stand facing a wall with one foot forward. Press the back heel into the floor to stretch the calf.",
  },
  {
    name: "Downward Dog Calf Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "In downward dog, pedal one heel toward the floor at a time to stretch calves.",
  },
  {
    name: "Standing Calf Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Stand on the edge of a step and let one heel drop below the step. Hold and repeat.",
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
    name: "Overhead Shoulder Stretch",
    category: "flexibility",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions: "Place one hand behind your back and reach up between shoulder blades. Gently pull with other hand.",
  },
  {
    name: "Eagle Arms",
    category: "flexibility",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions: "Wrap arms around each other, palms together. Lift elbows and reach hands up.",
  },
  {
    name: "Cow Face Arms",
    category: "flexibility",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions:
      "Reach one arm up and the other down behind back. Clasp fingers and gently pull in opposite directions.",
  },
  {
    name: "Neck Stretch",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Gently tilt head to one side, bringing ear toward shoulder. Hold and repeat on other side.",
  },
  {
    name: "Neck Rotation",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Slowly look left, then right, keeping shoulders relaxed. Improves neck mobility.",
  },
  {
    name: "Tricep Stretch",
    category: "flexibility",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions:
      "Place one hand behind your head and between shoulder blades. Gently pull elbow with other hand.",
  },
  {
    name: "Bicep Stretch",
    category: "flexibility",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions:
      "Place hand on a wall with fingers pointing back. Gently turn body away to stretch the bicep.",
  },
  {
    name: "Wrist Stretch",
    category: "flexibility",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions: "Extend one arm with palm up, use other hand to gently pull fingers back toward body.",
  },
  {
    name: "Forearm Stretch",
    category: "flexibility",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions: "Extend arm with palm down, use other hand to gently pull fingers back toward body.",
  },
  {
    name: "Chest Opener",
    category: "flexibility",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions: "Clasp hands behind your back and straighten arms, lifting slightly to open the chest.",
  },
  {
    name: "Doorway Stretch",
    category: "flexibility",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions:
      "Place forearms on a doorway frame and lean forward gently to stretch chest and shoulders.",
  },
  {
    name: "Wide Forward Fold",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet wide and fold forward, walking hands between feet. Stretches hamstrings and back.",
  },
  {
    name: "Seated Forward Fold",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with legs extended and fold forward over legs, reaching toward toes.",
  },
  {
    name: "Straddle Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Sit with legs wide in a straddle position. Walk hands forward between legs.",
  },
  {
    name: "Side Bend",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet hip-width. Reach overhead and bend to one side, stretching the opposite side.",
  },
  {
    name: "Seated Side Bend",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with one leg extended, other foot in. Reach overhead and bend toward extended leg.",
  },
  {
    name: "Twist",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "Sit or stand with arms extended. Rotate torso to one side, then the other. Improves spinal mobility.",
  },
  {
    name: "Seated Twist",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "Sit with one leg crossed over the other. Rotate toward the crossed leg, using arm for leverage.",
  },
  {
    name: "Supine Twist",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "Lie on back, bring both knees to chest, then drop them to one side. Look opposite direction.",
  },
  {
    name: "Thread the Needle",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "From tabletop, reach one arm under the other. Lower shoulder to the ground. Stretches upper back.",
  },
  {
    name: "Puppy Pose",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions:
      "Start on hands and knees. Walk hands forward while keeping hips over knees. Chest toward floor.",
  },
  {
    name: "Sphinx Pose",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions: "Lie on stomach with elbows under shoulders. Press forearms into floor and lift chest.",
  },
  {
    name: "Seal Pose",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions: "Like sphinx pose but with arms straight. Press hands into floor and lift chest higher.",
  },
  {
    name: "Happy Baby",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions: "Lie on back, grab feet with hands, and rock gently side to side. Opens hips and lower back.",
  },
  {
    name: "Knee to Chest",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions: "Lie on back and pull both knees toward chest. Gently rock side to side to massage lower back.",
  },
  {
    name: "Supine Figure 4",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Lie on back, cross one ankle over opposite knee, and pull both legs toward chest.",
  },
  {
    name: "Reclined Hand to Big Toe",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Lie on back, lift one leg, and hold the big toe. Straighten leg toward ceiling.",
  },
  {
    name: "Head to Knee Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Sit with one leg extended, other foot in. Fold forward over extended leg.",
  },
  {
    name: "Seated Forward Bend",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with legs extended and fold forward over legs, relaxing head and neck.",
  },
  {
    name: "Standing Forward Bend",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet hip-width. Fold forward from hips, relaxing toward floor.",
  },
  {
    name: "Ragdoll",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet wide, fold forward, and hold opposite elbows. Let head hang heavy.",
  },
  {
    name: "Wide-Legged Forward Fold",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet wide. Fold forward and walk hands between feet. Stretches inner thighs.",
  },
  {
    name: "Pyramid Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Step one foot back about 3 feet. Fold forward over front leg, keeping both legs straight.",
  },
  {
    name: "Triangle Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Stand with wide stance. Reach forward and tilt torso to side, opening the chest.",
  },
  {
    name: "Extended Triangle",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "From triangle, reach front arm forward and down, back arm up. Look up at top hand.",
  },
  {
    name: "Warrior 1",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "From lunge, square hips and reach arms overhead with palms together.",
  },
  {
    name: "Warrior 2",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "From lunge, open hips to side. Extend arms parallel to floor, gazing over front hand.",
  },
  {
    name: "Reverse Warrior",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From warrior 2, reach back hand down to rear leg and front arm overhead. Side body stretch.",
  },
  {
    name: "Peaceful Warrior",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From warrior 2, reach front arm back and rear arm over front leg. Deep side stretch.",
  },
  {
    name: "Goddess Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Wide squat with toes out, knees bent. Reach arms overhead with palms facing each other.",
  },
  {
    name: "Malasana",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Deep squat with heels on floor (or supported). Press elbows against inner knees, hands at heart.",
  },
  {
    name: "Yogi Squat",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Deep squat with heels lifted. Place hands on floor and lean torso forward between knees.",
  },
  {
    name: "Low Lunge",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "From lunge, lower back knee to floor. Reach arms overhead or to sides.",
  },
  {
    name: "Low Lunge with Quad Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "From low lunge, reach back and grab the rear foot, pulling it toward glute.",
  },
  {
    name: "Lizard Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "From low lunge, walk both hands to inside of front foot. Opens hips and groin.",
  },
  {
    name: "Twisted Lizard",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "From lizard pose, walk hands to one side of front foot and twist toward front leg.",
  },
  {
    name: "Saddle Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Sit on heels with feet together. Lean back, placing hands on floor behind you. Stretches quads.",
  },
  {
    name: "Reclined Hero",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "From hero pose, lean back onto elbows or all the way to floor. Advanced quad stretch.",
  },
  {
    name: "Hero Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Kneel with feet together and sitting between heels. Sit up tall, stretching quads and ankles.",
  },
  {
    name: "Thunderbolt Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Kneel with heels under hips. Sit upright, hands on thighs. Gentle quad stretch.",
  },
  {
    name: "Lotus Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with legs crossed and feet on opposite thighs. Traditional meditation pose.",
  },
  {
    name: "Easy Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit cross-legged with each foot under the opposite knee. Comfortable meditation pose.",
  },
  {
    name: "Staff Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with legs extended, hands on floor beside hips. Sit tall, engaging core.",
  },
  {
    name: "Seated Twist",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "With one leg crossed over, wrap opposite arm around knee and twist toward the crossed leg.",
  },
  {
    name: "Boat Pose",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "Sit and balance on sit bones with legs and arms lifted, forming a V shape.",
  },
  {
    name: "Half Boat",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "Like boat pose but with knees bent and shins parallel to floor.",
  },
  {
    name: "Bridge Pose",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "Lie on back, knees bent, feet flat. Press into feet and lift hips toward ceiling.",
  },
  {
    name: "Wheel Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Lie on back, place hands by ears. Press up into a full backbend. Advanced pose.",
  },
  {
    name: "Supported Bridge",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "Bridge pose with a block or bolster under the sacrum for support.",
  },
  {
    name: "Tabletop Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with knees bent, hands behind you. Lift hips to create a flat table surface.",
  },
  {
    name: "Reverse Tabletop",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Tabletop but with belly button facing up, opening the chest and front body.",
  },
  {
    name: "Camel Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Kneel, place hands on lower back. Arch back and reach hands toward heels.",
  },
  {
    name: "Rabbit Pose",
    category: "flexibility",
    muscle_group: "back",
    equipment: "bodyweight",
    instructions: "Kneel, fold forward, and place crown of head on floor. Grabs heels with hands.",
  },
  {
    name: "Fish Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Lie on back. Press into forearms and lift chest, placing crown of head on floor.",
  },
  {
    name: "Plow Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Lie on back, lift legs overhead until toes touch floor behind head. Advanced pose.",
  },
  {
    name: "Shoulder Stand",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Lie on back, lift legs overhead and support lower back with hands. Inverted pose.",
  },
  {
    name: "Supported Shoulder Stand",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Shoulder stand with blankets under shoulders for support. Reduces neck strain.",
  },
  {
    name: "Headstand",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Balance on forearms and crown of head with legs extended upward. Advanced inversion.",
  },
  {
    name: "Supported Headstand",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Headstand with hands clasped behind head for additional support.",
  },
  {
    name: "Forearm Stand",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Balance on forearms with legs extended upward. Advanced yoga inversion.",
  },
  {
    name: "Handstand",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Balance on hands with arms extended and legs upward. Use wall for support when learning.",
  },
  {
    name: "Wall Handstand",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Kick up into a handstand with your back against a wall for support.",
  },
  {
    name: "Corpse Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Lie flat on back with arms at sides, legs extended. Close eyes and relax completely.",
  },
  {
    name: "Legs Up the Wall",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Lie on back with hips near a wall, extending legs up the wall. Relax and hold.",
  },
  {
    name: "Waterfall",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Lie on back near a wall, lift legs up the wall. Scoot hips closer to wall for deeper stretch.",
  },
  {
    name: "Reclined Butterfly",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Lie on back with soles of feet together and knees out. Supports the relaxation of butterfly.",
  },
  {
    name: "Supported Cobbler's Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Butterfly pose with bolster or blankets under the outer thighs for support.",
  },
  {
    name: "Eye of the Needle",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Lie on back, cross one ankle over opposite knee, and pull legs toward chest.",
  },
  {
    name: "Ankle to Knee",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Sit with one leg bent, ankle on opposite knee. Fold forward over the bent leg.",
  },
  {
    name: "Fire Log Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Sit with one leg stacked on top of the other at knee level. Fold forward.",
  },
  {
    name: "Gate Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Kneel, extend one leg out to side. Reach opposite arm over and toward extended leg.",
  },
  {
    name: "Side Plank Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Balance on one arm and side of foot, body in a straight line. Opens side body.",
  },
  {
    name: "Wild Thing",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From plank, flip one foot over, reach back with same hand, lift hips. Heart opener.",
  },
  {
    name: "Dancer Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand on one leg, reach back to grab same foot, and kick into hand while balancing.",
  },
  {
    name: "Standing Big Toe Hold",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand on one leg, hold the big toe of the other foot, and extend the leg forward.",
  },
  {
    name: "Garland Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Deep squat with heels together or supported. Hands in prayer position at heart.",
  },
  {
    name: "Noose Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From squat, wrap one arm around knee and clasp hands behind back. Twist toward knee.",
  },
  {
    name: "Lord of the Dance",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Like dancer pose but with opposite arm reaching overhead and back.",
  },
  {
    name: "Mermaid Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Sit on one heel, other leg back in pigeon position. Bend back knee and grab foot with same hand.",
  },
  {
    name: "Compass Pose",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Sit with one leg extended. Hold the foot with same hand and straighten the leg overhead.",
  },
  {
    name: "Sage Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with one leg bent, foot outside opposite hip. Wrap arm around bent knee and twist.",
  },
  {
    name: "Marichi's Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with one leg extended and knee bent. Wrap arm around bent knee and fold forward.",
  },
  {
    name: "Half Lord of the Fishes",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "Sit with one leg crossed over. Wrap opposite arm around knee and twist toward back leg.",
  },
  {
    name: "Revolved Side Angle",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From low lunge, place opposite hand inside front foot and reach overhead with other arm.",
  },
  {
    name: "Revolved Triangle",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From wide stance, fold forward and place hand on floor or block. Twist toward top leg.",
  },
  {
    name: "Half Moon Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Balance on one leg with torso and lifted leg parallel to floor. Reach top hand to ceiling.",
  },
  {
    name: "Extended Hand to Big Toe",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand, hold big toe of one leg, and extend the leg forward, then out to side.",
  },
  {
    name: "Side Angle Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From lunge, lower back knee to floor, place hand on floor, and reach overhead.",
  },
  {
    name: "Goddess Squat",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Wide squat with toes out. Bend knees deeply, reaching arms overhead at an angle.",
  },
  {
    name: "Yogi Squat",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Wide squat with heels lifted. Hands in prayer, lean torso forward between knees.",
  },
  {
    name: "Garland Pose Variation",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Malasana with arms wrapped around legs, rounding the back. Gentle spinal flexion.",
  },
  {
    name: "Standing Split",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From forward fold, lift one leg high while folding forward. Advanced balance.",
  },
  {
    name: "Flying Splits",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From plank, jump one foot forward between hands. Lower into split. Advanced.",
  },
  {
    name: "Crow Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Squat with hands on floor. Lean forward, place knees on upper arms, and lift feet.",
  },
  {
    name: "Crane Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Like crow pose but with arms straight. More advanced arm balance.",
  },
  {
    name: "Side Crow",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Crow pose twisted to one side. Both feet rest on the opposite upper arm.",
  },
  {
    name: "Chaturanga",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From plank, lower halfway down with elbows close to ribs. Strengthens triceps and core.",
  },
  {
    name: "Four-Limbed Staff",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Like chaturanga but holding just above the floor. Builds isometric strength.",
  },
  {
    name: "Upward Salute",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet together. Reach overhead, palms together, look up at thumbs.",
  },
  {
    name: "Standing Forward Fold",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From upward salute, fold forward from hips, placing hands on floor or shins.",
  },
  {
    name: "Half Forward Fold",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand and fold forward halfway, fingertips on floor. Back flat, head aligned with spine.",
  },
  {
    name: "Intense East Stretch",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with legs extended, hands on floor behind you. Lift hips and open chest.",
  },
  {
    name: "Western Stretch",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Sit with one leg extended, other bent back. Lean forward over extended leg.",
  },
  {
    name: "Sleeping Vishnu",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Lie on side, hold foot of top leg, and extend the leg toward head. Side body stretch.",
  },
  {
    name: "Sugarcane Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Standing quad stretch holding foot with same-side hand, reaching overhead with other hand.",
  },
  {
    name: "Parivrtta Trikonasana",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From triangle, lower one hand to floor and reach opposite arm overhead, twisting toward ceiling.",
  },
  {
    name: "Parsvottanasana",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "One long step forward, hands in prayer behind back. Fold forward over front leg.",
  },
  {
    name: "Pyramid Pose Twist",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From pyramid, place one hand on floor and twist chest toward ceiling.",
  },
  {
    name: "Wide Legged Forward Bend Twist",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From wide forward fold, walk hands to one side and twist chest toward ceiling.",
  },
  {
    name: "Prasarita Padottanasana",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Wide legged forward fold with hands on floor, elbows bent, crown toward floor.",
  },
  {
    name: "Prasarita Twist",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "From wide fold, reach one hand to center and twist toward ceiling.",
  },
  {
    name: "Gomukhasana Arms",
    category: "flexibility",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions: "Reach one arm up, the other down behind back. Clasp fingers and pull apart.",
  },
  {
    name: "Cow Face Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Sit with legs stacked and arms clasped behind back. Opens hips and shoulders.",
  },
  {
    name: "Eagle Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Wrap one leg around the other and same with arms. Balance and hold. Opens joints.",
  },
  {
    name: "Garudasana Arms",
    category: "flexibility",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions: "Wrap arms in front of you at elbows, crossing at forearms. Press palms together.",
  },
  {
    name: "Wrist and Finger Stretch",
    category: "flexibility",
    muscle_group: "arms",
    equipment: "bodyweight",
    instructions: "Extend arm, palm out. Use other hand to pull fingers back. Then palm down for forearm.",
  },
  {
    name: "Ankle Circles",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Lift one foot and rotate ankle in circles in both directions. Improves ankle mobility.",
  },
  {
    name: "Foot Stretch",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Kneel, tuck toes under, and sit back on heels. Stretches arches and feet.",
  },
  {
    name: "Toe Stretch",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Kneel with toes tucked under. Lean back to stretch toe bottoms and arches.",
  },
  {
    name: "Arch Stretch",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet wide. Interlace fingers behind back and straighten arms, opening chest.",
  },
  {
    name: "Chest Expansion",
    category: "flexibility",
    muscle_group: "chest",
    equipment: "bodyweight",
    instructions: "Clasp hands behind back and straighten arms, squeezing shoulder blades together.",
  },
  {
    name: "Neck Circles",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Drop chin to chest and slowly roll head in circles. Release neck tension.",
  },
  {
    name: "Shoulder Shrugs",
    category: "flexibility",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions: "Raise shoulders toward ears, hold, then release. Repeat to release shoulder tension.",
  },
  {
    name: "Shoulder Circles",
    category: "flexibility",
    muscle_group: "shoulders",
    equipment: "bodyweight",
    instructions: "Roll shoulders in circles, both forward and backward. Improves shoulder mobility.",
  },
  {
    name: "Arm Circles",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Extend arms and make circles in both directions. Warms up shoulder joints.",
  },
  {
    name: "Hip Circles",
    category: "flexibility",
    muscle_group: "legs",
    equipment: "bodyweight",
    instructions: "Stand with hands on hips. Rotate hips in circles in both directions.",
  },
  {
    name: "Torso Twists",
    category: "flexibility",
    muscle_group: "core",
    equipment: "bodyweight",
    instructions: "Stand with feet wide. Twist torso side to side, allowing arms to swing freely.",
  },
  {
    name: "Side Bends",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet wide. Reach overhead and bend to each side, stretching the obliques.",
  },
  {
    name: "Forward Fold and Roll Up",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Fold forward slowly, then roll up one vertebra at a time. Mobilizes the entire spine.",
  },
  {
    name: "Spinal Roll",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet wide. Round down through spine and roll back up. Repeat.",
  },
  {
    name: "Swaying Palm Tree",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with hands overhead and fingers interlaced. Lean side to side, stretching the lats.",
  },
  {
    name: "Tadasana",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand tall with feet together, arms at sides. Ground down and reach up through crown.",
  },
  {
    name: "Mountain Pose",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet hip-width. Root down, lift through crown, arms relaxed at sides.",
  },
  {
    name: "Five Pointed Star",
    category: "flexibility",
    muscle_group: "full_body",
    equipment: "bodyweight",
    instructions: "Stand with feet wide, arms extended at angles. Star shape, opening entire front body.",
  },
];

export async function seedDatabase(db: any): Promise<void> {
  // Get existing exercise names to avoid duplicates
  const existingExercisesResult = db.exec("SELECT name FROM exercises");
  const existingNames = new Set<string>();
  if (existingExercisesResult.length > 0) {
    for (const row of existingExercisesResult[0].values) {
      existingNames.add(row[0] as string);
    }
  }

  // Insert only exercises that don't already exist
  const insertStmt = db.prepare(`
    INSERT INTO exercises (name, category, muscle_group, equipment, instructions)
    VALUES (?, ?, ?, ?, ?)
  `);

  let addedCount = 0;
  for (const exercise of seedExercises) {
    if (!existingNames.has(exercise.name)) {
      insertStmt.bind([
        exercise.name,
        exercise.category,
        exercise.muscle_group,
        exercise.equipment,
        exercise.instructions,
      ]);
      insertStmt.step();
      insertStmt.reset();
      existingNames.add(exercise.name);
      addedCount++;
    }
  }

  insertStmt.free();

  // Log if new exercises were added
  if (addedCount > 0) {
    console.log(`Added ${addedCount} new exercises to the database.`);
  }
}
