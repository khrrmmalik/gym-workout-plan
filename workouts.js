// ===================================================================
// workouts.js - ALL workout data lives here. Edit freely.
//
// Each exercise looks like this:
//   { name: "Leg Press", sets: "3x12", rest: "90s", query: "leg press form beginner" }
//
// TO ADD A DIRECT YOUTUBE VIDEO LINK, add a "video" field:
//   { name: "Leg Press", sets: "3x12", rest: "90s", query: "leg press form beginner",
//     video: "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
// If "video" is missing, the button opens a YouTube search for "query".
//
// Keys are weekdays. Order of exercises matters for saved checkmarks,
// so after re-ordering/adding exercises, checkmarks for that week may shift.
// ===================================================================
const WORKOUTS = {
  monday: {
    title: "UPPER BODY A (Chest, Back, Shoulders, Triceps & Cardio)",
    exercises: [
      { name: "Warm-Up: Light Cardio (Treadmill/Bike/Elliptical)", sets: "2 min", rest: "Easy pace", query: "2 minute gym cardio warm up before lifting" },
      { name: "Warm-Up: Arm Circles", sets: "10 fwd / 10 back", rest: "No rest", query: "arm circles warm up form" },
      { name: "Warm-Up: Band Pull-Aparts (or Chest Openers)", sets: "1x15", rest: "No rest", query: "band pull aparts chest openers warm up" },
      { name: "Warm-Up: Cat-Cow", sets: "1x8-10 slow", rest: "No rest", query: "cat cow stretch proper form" },
      { name: "Warm-Up: Wrist Circles", sets: "10 each way", rest: "No rest", query: "wrist circles warm up mobility" },
      { name: "Warm-Up: Ramp-Up Set (DB Shoulder Press @ 50% weight)", sets: "1x8-10", rest: "30s", query: "dumbbell shoulder press form beginner" },
      { name: "Dumbbell Shoulder Press", sets: "3x10", rest: "90s", query: "dumbbell shoulder press form beginner" },
      { name: "Chest Press Machine", sets: "3x10", rest: "90s", query: "chest press machine form beginner" },
      { name: "Lat Pulldown", sets: "3x12", rest: "90s", query: "lat pulldown form beginner" },
      { name: "Push-Ups", sets: "3x10", rest: "60s", query: "push up proper form beginner" },
      { name: "Pec Deck Fly", sets: "3x12", rest: "60s", query: "pec deck fly machine form" },
      { name: "Dumbbell Lateral Raises", sets: "3x15", rest: "60s", query: "dumbbell lateral raise form" },
      { name: "Overhead Triceps Extension", sets: "2x12", rest: "60s", query: "overhead triceps extension dumbbell form" },
      { name: "Triceps Cable Pushdown", sets: "3x12", rest: "60s", query: "triceps cable pushdown form" },
      { name: "Cardio: Treadmill Incline Walk", sets: "15 min", rest: "6-10% incline", query: "treadmill incline walk fat loss form" },
      { name: "Cardio: StairMaster", sets: "15 min", rest: "Steady Pace (Lvl 4-7)", query: "stairmaster proper form beginner fat loss" },
      { name: "Cardio: Stationary Bike", sets: "15 min", rest: "Easy-Moderate", query: "stationary bike proper posture beginner" }
    ]
  },
  tuesday: {
    title: "LOWER BODY A, Traps & Cardio",
    exercises: [
      { name: "Warm-Up: Light Cardio (Treadmill/Bike/Elliptical)", sets: "2 min", rest: "Easy pace", query: "2 minute gym cardio warm up before lifting" },
      { name: "Warm-Up: Leg Swings (fwd/back & side)", sets: "10 each/leg", rest: "No rest", query: "leg swings dynamic warm up form" },
      { name: "Warm-Up: Bodyweight Squats", sets: "1x10 slow", rest: "No rest", query: "bodyweight squat warm up form" },
      { name: "Warm-Up: Glute Bridges (2s hold)", sets: "1x10", rest: "No rest", query: "glute bridge warm up proper form" },
      { name: "Warm-Up: Ankle Circles", sets: "10 each way/foot", rest: "No rest", query: "ankle circles mobility warm up" },
      { name: "Warm-Up: Ramp-Up Set (DB Romanian Deadlift @ 50% weight)", sets: "1x8-10", rest: "30s", query: "dumbbell romanian deadlift form beginner" },
      { name: "Dumbbell Romanian Deadlift", sets: "3x10", rest: "90s", query: "dumbbell romanian deadlift form beginner" },
      { name: "Leg Press", sets: "3x12", rest: "90s", query: "leg press form beginner" },
      { name: "Leg Extension", sets: "3x12", rest: "60s", query: "leg extension machine form" },
      { name: "Seated Leg Curl", sets: "3x12", rest: "60s", query: "seated leg curl machine form" },
      { name: "Standing Calf Raise", sets: "3x15", rest: "60s", query: "standing calf raise form" },
      { name: "Dumbbell Shrugs", sets: "3x15", rest: "60s", query: "dumbbell shrugs proper form beginner" },
      { name: "Plank", sets: "3x30 sec", rest: "45s", query: "plank proper form beginner" },
      { name: "Cardio: Stationary Bike", sets: "15 min", rest: "Easy-Moderate", query: "stationary bike proper posture beginner" },
      { name: "Cardio: Elliptical", sets: "15 min", rest: "Low Impact", query: "elliptical machine proper form beginner" },
      { name: "Cardio: Treadmill Walk", sets: "15 min", rest: "4-6% incline", query: "treadmill incline walk form beginner" }
    ]
  },
  wednesday: {
    title: "UPPER BODY B (Chest, Back, Shoulders, Biceps & Cardio)",
    exercises: [
      { name: "Warm-Up: Light Cardio (Treadmill/Bike/Elliptical)", sets: "2 min", rest: "Easy pace", query: "2 minute gym cardio warm up before lifting" },
      { name: "Warm-Up: Arm Circles", sets: "10 fwd / 10 back", rest: "No rest", query: "arm circles warm up form" },
      { name: "Warm-Up: Band Pull-Aparts (or Chest Openers)", sets: "1x15", rest: "No rest", query: "band pull aparts chest openers warm up" },
      { name: "Warm-Up: Cat-Cow", sets: "1x8-10 slow", rest: "No rest", query: "cat cow stretch proper form" },
      { name: "Warm-Up: Wrist Circles", sets: "10 each way", rest: "No rest", query: "wrist circles warm up mobility" },
      { name: "Warm-Up: Ramp-Up Set (Incline DB Press @ 50% weight)", sets: "1x8-10", rest: "30s", query: "incline dumbbell press form beginner" },
      { name: "Incline Dumbbell Press", sets: "3x10", rest: "90s", query: "incline dumbbell press form beginner" },
      { name: "Flat Dumbbell Bench Press", sets: "3x10", rest: "90s", query: "flat dumbbell bench press form beginner" },
      { name: "Barbell Row", sets: "3x10", rest: "90s", query: "barbell bent over row proper form beginner" },
      { name: "Seated Cable Row", sets: "3x12", rest: "90s", query: "seated cable row form beginner" },
      { name: "Machine Shoulder Press", sets: "3x10", rest: "90s", query: "machine shoulder press form" },
      { name: "Cable Chest Fly", sets: "3x12", rest: "60s", query: "cable chest fly form" },
      { name: "Face Pull", sets: "3x15", rest: "60s", query: "cable face pull form" },
      { name: "Dumbbell Bicep Curl", sets: "3x12", rest: "60s", query: "dumbbell bicep curl form" },
      { name: "Hammer Curl", sets: "2x12", rest: "60s", query: "hammer curl form" },
      { name: "Cardio: Elliptical", sets: "15 min", rest: "Steady Pace", query: "elliptical machine proper form beginner" },
      { name: "Cardio: StairMaster", sets: "15 min", rest: "Steady Pace (Lvl 4-7)", query: "stairmaster proper form beginner fat loss" },
      { name: "Cardio: Stationary Bike", sets: "15 min", rest: "Easy Recovery", query: "stationary bike low impact workout" }
    ]
  },
  thursday: {
    title: "LOWER BODY B, Forearms & Cardio",
    exercises: [
      { name: "Warm-Up: Light Cardio (Treadmill/Bike/Elliptical)", sets: "2 min", rest: "Easy pace", query: "2 minute gym cardio warm up before lifting" },
      { name: "Warm-Up: Leg Swings (fwd/back & side)", sets: "10 each/leg", rest: "No rest", query: "leg swings dynamic warm up form" },
      { name: "Warm-Up: Bodyweight Squats", sets: "1x10 slow", rest: "No rest", query: "bodyweight squat warm up form" },
      { name: "Warm-Up: Glute Bridges (2s hold)", sets: "1x10", rest: "No rest", query: "glute bridge warm up proper form" },
      { name: "Warm-Up: Ankle Circles", sets: "10 each way/foot", rest: "No rest", query: "ankle circles mobility warm up" },
      { name: "Warm-Up: Ramp-Up Set (Goblet Squat @ 50% weight)", sets: "1x8-10", rest: "30s", query: "goblet squat form beginner" },
      { name: "Goblet Squat", sets: "3x12", rest: "90s", query: "goblet squat form beginner" },
      { name: "Hip Thrust", sets: "3x10", rest: "90s", query: "hip thrust form beginner" },
      { name: "Walking Lunges", sets: "3x10 per leg", rest: "90s", query: "dumbbell walking lunge form" },
      { name: "Seated Calf Raise", sets: "3x15", rest: "60s", query: "seated calf raise form" },
      { name: "Cable Crunch", sets: "3x15", rest: "60s", query: "cable crunch form" },
      { name: "Reverse EZ-Bar Curl", sets: "3x12", rest: "60s", query: "reverse ez bar curl forearm form" },
      { name: "Dumbbell Wrist Curl", sets: "3x15", rest: "45s", query: "dumbbell wrist curl proper form" },
      { name: "Cardio: Stationary Bike", sets: "15 min", rest: "Easy Recovery", query: "stationary bike low impact workout" },
      { name: "Cardio: Elliptical", sets: "15 min", rest: "Low Impact", query: "elliptical machine proper form beginner" },
      { name: "Cardio: Treadmill Walk", sets: "15 min", rest: "4-6% incline", query: "treadmill incline walk form beginner" }
    ]
  },
  friday: {
    title: "UPPER BODY C (Shoulders, Arms & Cardio)",
    exercises: [
      { name: "Warm-Up: Light Cardio (Treadmill/Bike/Elliptical)", sets: "2 min", rest: "Easy pace", query: "2 minute gym cardio warm up before lifting" },
      { name: "Warm-Up: Arm Circles", sets: "10 fwd / 10 back", rest: "No rest", query: "arm circles warm up form" },
      { name: "Warm-Up: Band Pull-Aparts (or Chest Openers)", sets: "1x15", rest: "No rest", query: "band pull aparts chest openers warm up" },
      { name: "Warm-Up: Cat-Cow", sets: "1x8-10 slow", rest: "No rest", query: "cat cow stretch proper form" },
      { name: "Warm-Up: Wrist Circles", sets: "10 each way", rest: "No rest", query: "wrist circles warm up mobility" },
      { name: "Warm-Up: Ramp-Up Set (Seated DB Shoulder Press @ 50% weight)", sets: "1x8-10", rest: "30s", query: "seated dumbbell shoulder press form" },
      { name: "Seated Dumbbell Shoulder Press", sets: "3x10", rest: "90s", query: "seated dumbbell shoulder press form" },
      { name: "Push-Ups", sets: "2x10", rest: "60s", query: "push up proper form beginner" },
      { name: "Dumbbell Lateral Raises", sets: "4x15", rest: "60s", query: "dumbbell lateral raise form" },
      { name: "Rear Delt Fly", sets: "3x15", rest: "60s", query: "rear delt fly form" },
      { name: "EZ-Bar Curl", sets: "3x12", rest: "60s", query: "ez bar curl form" },
      { name: "Incline Dumbbell Curl", sets: "2x12", rest: "60s", query: "incline dumbbell curl form" },
      { name: "Triceps Rope Pushdown", sets: "3x12", rest: "60s", query: "triceps rope pushdown form" },
      { name: "Cardio: Treadmill Incline Walk", sets: "15 min", rest: "6-10% incline", query: "treadmill incline walk fat loss form" },
      { name: "Cardio: StairMaster", sets: "15 min", rest: "Steady Pace (Lvl 4-7)", query: "stairmaster proper form beginner fat loss" },
      { name: "Cardio: Elliptical", sets: "15 min", rest: "Steady Pace", query: "elliptical machine proper form beginner" }
    ]
  },
  saturday: {
    title: "LOWER BODY C, Forearms & Cardio",
    exercises: [
      { name: "Warm-Up: Light Cardio (Treadmill/Bike/Elliptical)", sets: "2 min", rest: "Easy pace", query: "2 minute gym cardio warm up before lifting" },
      { name: "Warm-Up: Leg Swings (fwd/back & side)", sets: "10 each/leg", rest: "No rest", query: "leg swings dynamic warm up form" },
      { name: "Warm-Up: Bodyweight Squats", sets: "1x10 slow", rest: "No rest", query: "bodyweight squat warm up form" },
      { name: "Warm-Up: Glute Bridges (2s hold)", sets: "1x10", rest: "No rest", query: "glute bridge warm up proper form" },
      { name: "Warm-Up: Ankle Circles", sets: "10 each way/foot", rest: "No rest", query: "ankle circles mobility warm up" },
      { name: "Warm-Up: Ramp-Up Set (Smith Machine Squat @ 50% weight)", sets: "1x8-10", rest: "30s", query: "smith machine squat form beginner" },
      { name: "Smith Machine Squat", sets: "3x10", rest: "90s", query: "smith machine squat form beginner" },
      { name: "Bulgarian Split Squat", sets: "2x10 per leg", rest: "90s", query: "bulgarian split squat form beginner" },
      { name: "Lying Leg Curl", sets: "3x12", rest: "60s", query: "lying leg curl form" },
      { name: "Standing Calf Raise", sets: "3x15", rest: "60s", query: "standing calf raise form" },
      { name: "Hanging Knee Raise", sets: "3x12", rest: "60s", query: "hanging knee raise form" },
      { name: "Reverse Dumbbell Wrist Curl", sets: "3x15", rest: "45s", query: "reverse dumbbell wrist curl form" },
      { name: "Dead Hang", sets: "3x30 sec", rest: "60s", query: "dead hang bar grip form beginner" },
      { name: "Cardio: Elliptical", sets: "15 min", rest: "Low Impact", query: "elliptical machine proper form beginner" },
      { name: "Cardio: Stationary Bike", sets: "15 min", rest: "Easy Recovery", query: "stationary bike low impact workout" },
      { name: "Cardio: Treadmill Walk", sets: "15 min", rest: "4-6% incline", query: "treadmill incline walk form beginner" }
    ]
  },
  sunday: {
    title: "RECOVERY & CARDIO",
    recovery: true, // recovery day: plain tip list, no videos or checkboxes
    tips: [
      "Cardio (45 min total — max 20 min per machine): 15 min Treadmill + 15 min Elliptical + 15 min Stationary Bike",
      "Keep intensity light (Zone 2 — you should be able to hold a conversation)",
      "Stretch 10 min: hips, hamstrings, shoulders",
      "Drink plenty of water, sleep 7+ hours",
      "No heavy lifting today"
    ]
  }
};
