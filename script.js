const workouts = [
  {
    day: "Monday - Upper Body A",
    exercises: [
      ["Dumbbell Floor Press", "2.5kg each", "2 x 12"],
      ["One Arm Dumbbell Row", "5kg", "3 x 12 each"],
      ["Shoulder Press", "2.5kg each", "2 x 10"],
      ["Bicep Curls", "2.5kg each", "2 x 12"],
      ["Reverse Fly", "Bodyweight initially", "2 x 10"]
    ]
  },
  {
    day: "Tuesday - Lower Body A",
    exercises: [
      ["Goblet Squat", "5kg", "2 x 12"],
      ["Romanian Deadlift", "5kg each", "2 x 12"],
      ["Reverse Lunges", "Bodyweight initially", "2 x 10 each"],
      ["Glute Bridge", "Bodyweight", "2 x 15"],
      ["Dead Bug", "Bodyweight", "2 x 10 each"]
    ]
  },
  {
    day: "Thursday - Upper Body B",
    exercises: [
      ["Bent Over Row", "5kg each", "3 x 12"],
      ["Dumbbell Floor Press", "2.5kg each", "2 x 12"],
      ["Lateral Raises", "Bodyweight initially", "2 x 10"],
      ["Hammer Curls", "2.5kg each", "2 x 12"],
      ["Prone Y-T-W", "Bodyweight", "2 x 6 each"]
    ]
  },
  {
    day: "Friday - Lower Body B",
    exercises: [
      ["Sumo Squat", "5kg", "2 x 12"],
      ["Step Ups", "Bodyweight", "2 x 10 each"],
      ["Romanian Deadlift", "5kg each", "2 x 12"],
      ["Calf Raises", "5kg", "2 x 15"],
      ["Bird Dog", "Bodyweight", "2 x 10 each"]
    ]
  }
];

const workoutWeekdayIndexes = [1, 2, 4, 5];

const posture = [
  ["Wall Angels", "2 sets x 8-10 reps"],
  ["Chin Tucks", "2 sets x 10 reps, hold 3 seconds"],
  ["Shoulder Blade Squeezes", "2 sets x 10-12 reps, hold 3 seconds"],
  ["Doorway Chest Stretch", "2 sets x 20-30 seconds per side"]
];

const posturePictures = {
  "Wall Angels": "assets/posture/wall-angels.png",
  "Chin Tucks": "assets/posture/chin-tucks.png",
  "Shoulder Blade Squeezes": "assets/posture/shoulder-blade-squeezes.png",
  "Doorway Chest Stretch": "assets/posture/doorway-chest-stretch.png"
};

const exerciseInstructions = {
  "Dumbbell Floor Press": [
    "Lie on your back with knees bent and hold the dumbbells above your chest.",
    "Keep elbows angled slightly toward your sides and lower them gently to the floor.",
    "Press the weights back up over your chest with control."
  ],
  "One Arm Dumbbell Row": [
    "Support one hand on a sturdy bench or chair and hinge forward with a flat back.",
    "Let the dumbbell hang below your shoulder, then pull it toward your hip.",
    "Lower slowly and finish the reps before switching sides."
  ],
  "Shoulder Press": [
    "Stand or sit tall with dumbbells at shoulder height and your core gently braced.",
    "Press the weights overhead without arching your lower back.",
    "Lower them slowly to shoulder height."
  ],
  "Bicep Curls": [
    "Stand tall with arms by your sides and palms facing forward.",
    "Bend your elbows to curl the dumbbells toward your shoulders; keep elbows still.",
    "Lower the weights slowly without swinging."
  ],
  "Reverse Fly": [
    "Hinge at your hips with a flat back and a soft bend in your elbows.",
    "Raise your arms out to the sides until near shoulder height.",
    "Squeeze your shoulder blades gently, then lower with control."
  ],
  "Goblet Squat": [
    "Hold one dumbbell close to your chest and stand with feet about shoulder-width apart.",
    "Sit your hips down and back, letting your knees follow the direction of your toes.",
    "Push through your whole foot to stand tall."
  ],
  "Romanian Deadlift": [
    "Stand tall holding dumbbells in front of your thighs, knees softly bent.",
    "Push your hips back and slide the weights down close to your legs; keep your back neutral.",
    "Stand by bringing your hips forward and squeezing your glutes."
  ],
  "Reverse Lunges": [
    "Stand tall with feet hip-width apart; hold a stable support if needed.",
    "Step one foot back and bend both knees only as far as comfortable.",
    "Push through the front foot to return, then switch sides."
  ],
  "Glute Bridge": [
    "Lie on your back with knees bent and feet flat, about hip-width apart.",
    "Gently brace your middle and squeeze your glutes to lift your hips.",
    "Pause briefly, then lower without arching your back."
  ],
  "Dead Bug": [
    "Lie on your back with arms up and knees bent above your hips.",
    "Keep your lower back gently against the floor as you extend one leg and the opposite arm.",
    "Return to the start and alternate sides slowly."
  ],
  "Bent Over Row": [
    "Hold dumbbells and hinge at your hips with knees soft and back flat.",
    "Pull your elbows toward your hips while keeping your torso still.",
    "Lower the weights slowly until your arms are straight."
  ],
  "Lateral Raises": [
    "Stand tall holding light dumbbells at your sides with elbows softly bent.",
    "Raise your arms out to the sides, stopping around shoulder height.",
    "Lower slowly; avoid swinging or shrugging."
  ],
  "Hammer Curls": [
    "Stand tall with dumbbells by your sides and palms facing each other.",
    "Curl the weights toward your shoulders while keeping elbows close to your body.",
    "Lower slowly without swinging."
  ],
  "Prone Y-T-W": [
    "Lie face down with your forehead supported and neck relaxed.",
    "Lift your arms gently into a Y, then a T, then bend elbows into a W shape.",
    "Keep movements small and squeeze your shoulder blades gently."
  ],
  "Sumo Squat": [
    "Stand with feet wider than your shoulders and toes turned slightly outward.",
    "Hold a dumbbell securely and lower your hips, keeping knees in line with toes.",
    "Push through your feet to stand tall."
  ],
  "Step Ups": [
    "Use a low, sturdy step and place your whole lead foot on it.",
    "Press through that foot to step up, keeping your knee aligned with your toes.",
    "Step down slowly and repeat on the other side."
  ],
  "Calf Raises": [
    "Stand with feet hip-width apart near a wall or sturdy support.",
    "Rise onto the balls of your feet, keeping your ankles straight.",
    "Pause briefly and lower your heels slowly."
  ],
  "Bird Dog": [
    "Start on hands and knees with hands under shoulders and knees under hips.",
    "Brace gently and reach one arm forward as you extend the opposite leg.",
    "Keep hips level, return slowly, and switch sides."
  ],
  "Wall Angels": [
    "Stand with your back against a wall, feet slightly forward, and ribs relaxed.",
    "Place your arms in a comfortable goalpost shape against or near the wall.",
    "Slide your arms upward only as far as comfortable, then return slowly."
  ],
  "Chin Tucks": [
    "Sit or stand tall and look straight ahead.",
    "Draw your chin straight back to make a gentle double chin; do not tip your head down.",
    "Hold for 3 seconds, relax, and repeat without forcing the movement."
  ],
  "Shoulder Blade Squeezes": [
    "Sit or stand tall with arms relaxed by your sides.",
    "Gently draw your shoulder blades back and slightly down without shrugging.",
    "Hold for 3 seconds, relax fully, and repeat."
  ],
  "Doorway Chest Stretch": [
    "Place one forearm on a doorway with your elbow around shoulder height.",
    "Step or turn forward gently until you feel a mild stretch across your chest.",
    "Hold without bouncing, then switch sides; stop if you feel pain or pinching."
  ]
};



let completed = JSON.parse(localStorage.getItem("completed") || "{}");
let postureDone = JSON.parse(localStorage.getItem("postureDone") || "{}");
let postureDoneDate = localStorage.getItem("postureDoneDate");
let completedDays = JSON.parse(localStorage.getItem("completedDays") || "{}");
let workoutCompletedDays =
  JSON.parse(localStorage.getItem("workoutCompletedDays") || "{}");
let trainingWeekKey = localStorage.getItem("trainingWeekKey");

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function ensureCurrentPostureDay() {
  const today = toDateKey(new Date());
  if (postureDoneDate === today) return false;

  postureDone = {};
  postureDoneDate = today;
  localStorage.setItem("postureDone", JSON.stringify(postureDone));
  localStorage.setItem("postureDoneDate", postureDoneDate);
  return true;
}

function getCurrentWeekDates() {
  const today = new Date();
  const day = today.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(today);
  monday.setHours(12, 0, 0, 0);
  monday.setDate(today.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

function ensureCurrentTrainingWeek() {
  const currentWeekKey = toDateKey(getCurrentWeekDates()[0]);
  if (!trainingWeekKey) {
    trainingWeekKey = currentWeekKey;
    localStorage.setItem("trainingWeekKey", trainingWeekKey);
    return false;
  }
  if (trainingWeekKey === currentWeekKey) return false;

  completed = {};
  completedDays = {};
  workoutCompletedDays = {};
  trainingWeekKey = currentWeekKey;
  localStorage.setItem("completed", JSON.stringify(completed));
  localStorage.setItem("completedDays", JSON.stringify(completedDays));
  localStorage.setItem(
    "workoutCompletedDays",
    JSON.stringify(workoutCompletedDays)
  );
  localStorage.setItem("trainingWeekKey", trainingWeekKey);
  return true;
}

ensureCurrentTrainingWeek();

let selectedWorkoutIndex = workoutWeekdayIndexes.indexOf(new Date().getDay());
let workoutViewDate = toDateKey(new Date());

function getWorkoutDate(workoutIndex) {
  const weekdayIndex = workoutWeekdayIndexes[workoutIndex];
  return getCurrentWeekDates().find(date => date.getDay() === weekdayIndex);
}

function isDayCompleted(dateKey) {
  return Boolean(completedDays[dateKey] || workoutCompletedDays[dateKey]);
}

function updateWorkoutDayCompletion(workoutIndex) {
  ensureCurrentTrainingWeek();
  const workoutDate = getWorkoutDate(workoutIndex);
  if (!workoutDate) return;

  const dateKey = toDateKey(workoutDate);
  const allExercisesCompleted = workouts[workoutIndex].exercises.every(
    (_, exerciseIndex) =>
      Boolean(completed[`${workoutIndex}-${exerciseIndex}`])
  );

  if (allExercisesCompleted) {
    workoutCompletedDays[dateKey] = true;
  } else {
    delete workoutCompletedDays[dateKey];
  }
}

const pageTitles = {
  home: "Dashboard",
  workout: "My Workout",
  posture: "Posture Routine",
  progress: "My Progress"
};

function showPage(pageName) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === pageName);
  });

  document.body.classList.toggle("workout-view", pageName === "workout");

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageName);
  });

  document.getElementById("page-heading").textContent =
    pageTitles[pageName];
}

document.querySelectorAll(".nav-btn").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

function saveProgress() {
  localStorage.setItem("completed", JSON.stringify(completed));
  localStorage.setItem("postureDone", JSON.stringify(postureDone));
  localStorage.setItem("postureDoneDate", postureDoneDate);
  localStorage.setItem("completedDays", JSON.stringify(completedDays));
  localStorage.setItem(
    "workoutCompletedDays",
    JSON.stringify(workoutCompletedDays)
  );
  localStorage.setItem("trainingWeekKey", trainingWeekKey);
}

function renderWorkouts() {
  const dayPicker = document.getElementById("workout-day-picker");
  dayPicker.innerHTML = "";

  workouts.forEach((workout, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "workout-day-option";
    button.textContent = workout.day.split(" - ")[0];
    button.setAttribute("aria-pressed", String(index === selectedWorkoutIndex));
    button.classList.toggle("active", index === selectedWorkoutIndex);
    button.addEventListener("click", () => {
      selectedWorkoutIndex = index;
      renderWorkouts();
    });
    dayPicker.appendChild(button);
  });

  const container = document.getElementById("workout-list");
  container.innerHTML = "";

  if (selectedWorkoutIndex < 0) {
    const note = document.createElement("article");
    note.className = "rest-day-note";

    const dayLabel = document.createElement("p");
    dayLabel.className = "eyebrow";
    dayLabel.textContent =
      `TODAY · ${new Date().toLocaleDateString([], { weekday: "long" }).toUpperCase()}`;

    const heading = document.createElement("h3");
    heading.textContent = "No workout scheduled today";

    const description = document.createElement("p");
    description.textContent =
      "Choose another day above if you’d like to view its workout.";

    note.append(dayLabel, heading, description);
    container.appendChild(note);
    return;
  }

  const dayIndex = selectedWorkoutIndex;
  const workout = workouts[dayIndex];
  const card = document.createElement("div");
  card.className = "workout-day";

  const heading = document.createElement("h3");
  heading.textContent = workout.day;
  card.appendChild(heading);

  workout.exercises.forEach((exercise, exerciseIndex) => {
    const key = `${dayIndex}-${exerciseIndex}`;
    const row = document.createElement("div");
    row.className = "exercise";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `exercise-${key}`;
    checkbox.checked = Boolean(completed[key]);

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.innerHTML =
      `<strong>${exercise[0]}</strong><span>${exercise[1]} | ${exercise[2]}</span>`;

    checkbox.addEventListener("change", () => {
      completed[key] = checkbox.checked;
      updateWorkoutDayCompletion(dayIndex);
      saveProgress();
      updateProgress();
      updateWeekTracker();
    });

    const guideButton = document.createElement("button");
    guideButton.type = "button";
    guideButton.className = "exercise-guide-button";
    guideButton.textContent = "▶";
    guideButton.setAttribute(
      "aria-label",
      `Open tutorial for ${exercise[0]}`
    );
    guideButton.title = "View steps and find a video demo";
    guideButton.addEventListener("click", () => {
      openExerciseTutorial(exercise[0], exercise[1]);
    });

    row.append(checkbox, label, guideButton);
    card.appendChild(row);
  });

  container.appendChild(card);
}

function openExerciseTutorial(exerciseName, guidance) {
  const dialog = document.getElementById("exercise-tutorial");
  const picture = document.getElementById("tutorial-picture");
  const steps = document.getElementById("tutorial-steps");
  const videoLink = document.getElementById("tutorial-video");
  const picturePath = posturePictures[exerciseName];

  document.getElementById("tutorial-title").textContent = exerciseName;
  document.getElementById("tutorial-info").textContent = guidance;
  picture.hidden = !picturePath;
  videoLink.hidden = Boolean(picturePath);
  if (picturePath) {
    picture.src = picturePath;
    picture.alt = `${exerciseName} exercise picture`;
  } else {
    picture.removeAttribute("src");
    picture.alt = "";
  }
  steps.innerHTML = "";

  exerciseInstructions[exerciseName].forEach(instruction => {
    const item = document.createElement("li");
    item.textContent = instruction;
    steps.appendChild(item);
  });

  videoLink.href =
    `https://www.youtube.com/results?search_query=${encodeURIComponent(
      `${exerciseName} exercise demonstration proper form`
    )}`;
  dialog.showModal();
}

document.getElementById("close-tutorial")
  .addEventListener("click", () => {
    document.getElementById("exercise-tutorial").close();
  });

function renderPosture() {
  ensureCurrentPostureDay();
  const container = document.getElementById("posture-list");
  container.innerHTML = "";

  posture.forEach((exercise, index) => {
    const card = document.createElement("article");
    card.className = "posture-exercise-card";

    const image = document.createElement("img");
    image.className = "posture-picture";
    image.src = posturePictures[exercise[0]];
    image.alt = `${exercise[0]} exercise picture`;
    image.loading = "lazy";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `posture-${index}`;
    checkbox.checked = Boolean(postureDone[index]);

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.innerHTML =
      `<strong>${exercise[0]}</strong><span>${exercise[1]}</span>`;

    checkbox.addEventListener("change", () => {
      const checked = checkbox.checked;
      if (ensureCurrentPostureDay()) renderPosture();

      postureDone[index] = checked;
      document.getElementById(checkbox.id).checked = checked;
      saveProgress();
    });

    const details = document.createElement("div");
    details.className = "posture-exercise-details";

    const guideButton = document.createElement("button");
    guideButton.type = "button";
    guideButton.className = "exercise-guide-button";
    guideButton.textContent = "Steps";
    guideButton.setAttribute(
      "aria-label",
      `Open tutorial for ${exercise[0]}`
    );
    guideButton.title = "View exercise steps";
    guideButton.addEventListener("click", () => {
      openExerciseTutorial(exercise[0], exercise[1]);
    });

    details.append(checkbox, label, guideButton);
    card.append(image, details);
    container.appendChild(card);
  });
}

function updateProgress() {
  const total = workouts.reduce(
    (sum, workout) => sum + workout.exercises.length,
    0
  );
  const done = workouts.reduce(
    (sum, workout, dayIndex) =>
      sum +
      workout.exercises.filter((_, exerciseIndex) =>
        Boolean(completed[`${dayIndex}-${exerciseIndex}`])
      ).length,
    0
  );
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  document.getElementById("progress-count").textContent = `${done} / ${total}`;
  document.getElementById("progress-bar").style.width = `${percent}%`;
  document.getElementById("progress-percent").textContent =
    `${percent}% completed`;
  document.getElementById("home-progress").textContent = `${percent}%`;
}

function updateWeekTracker() {
  ensureCurrentTrainingWeek();
  const weekDates = getCurrentWeekDates();
  const finished = weekDates.filter(date =>
    isDayCompleted(toDateKey(date))
  ).length;

  document.getElementById("weekly-count").textContent =
    `${finished} / ${weekDates.length}`;

  weekDates.forEach(date => {
    const dateKey = toDateKey(date);
    const checkbox = document.getElementById(`day-${dateKey}`);
    checkbox.checked = isDayCompleted(dateKey);

    const label = checkbox.closest("label");
    label.classList.toggle("finished", checkbox.checked);
    label.classList.toggle("today",
      dateKey === toDateKey(new Date())
    );
  });
}

function renderWeekTracker() {
  ensureCurrentTrainingWeek();
  const container = document.getElementById("week-tracker");
  container.innerHTML = "";
  const weekDates = getCurrentWeekDates();

  weekDates.forEach(date => {
    const dateKey = toDateKey(date);
    const label = document.createElement("label");
    label.className = "week-day";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `day-${dateKey}`;
    checkbox.checked = isDayCompleted(dateKey);

    const text = document.createElement("span");
    text.innerHTML =
      `<strong>${date.toLocaleDateString([], { weekday: "short" })}</strong>` +
      `<small>${date.toLocaleDateString([], { month: "short", day: "numeric" })}</small>`;

    if (dateKey === toDateKey(new Date())) {
      label.classList.add("today");
    }

    checkbox.addEventListener("change", () => {
      completedDays[dateKey] = checkbox.checked;
      saveProgress();
      updateWeekTracker();
    });

    label.append(checkbox, text);
    container.appendChild(label);
  });

  updateWeekTracker();
}

document.getElementById("reset-progress").addEventListener("click", () => {
  if (!confirm("Reset all workout progress?")) return;

  completed = {};
  postureDone = {};
  completedDays = {};
  workoutCompletedDays = {};
  saveProgress();
  renderWorkouts();
  renderPosture();
  renderWeekTracker();
  updateProgress();
});

function updateClock() {
  const now = new Date();
  if (ensureCurrentPostureDay()) renderPosture();
  if (ensureCurrentTrainingWeek()) {
    renderWorkouts();
    renderWeekTracker();
    updateProgress();
  }

  const todayKey = toDateKey(now);
  if (todayKey !== workoutViewDate) {
    workoutViewDate = todayKey;
    selectedWorkoutIndex = workoutWeekdayIndexes.indexOf(now.getDay());
    renderWorkouts();
  }

  document.getElementById("live-clock").textContent =
    now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  document.getElementById("live-date").textContent =
    now.toLocaleDateString([], {
      weekday: "long",
      month: "short",
      day: "numeric"
    });

  const progressLiveDate = document.getElementById("progress-live-date");
  if (progressLiveDate) {
    progressLiveDate.textContent =
      `Today: ${now.toLocaleDateString([], {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      })}`;
  }
}

let timerDuration = 60;
let timerRemaining = 60;
let timerInterval = null;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderTimer() {
  document.getElementById("timer-display").textContent =
    formatTime(timerRemaining);
}

function stopTimer(statusText) {
  clearInterval(timerInterval);
  timerInterval = null;
  document.getElementById("timer-status").textContent = statusText;
}

function startTimer() {
  if (timerInterval) return;
  if (timerRemaining <= 0) timerRemaining = timerDuration;

  document.getElementById("timer-status").textContent = "Timer running...";
  timerInterval = setInterval(() => {
    timerRemaining -= 1;
    renderTimer();

    if (timerRemaining <= 0) {
      timerRemaining = 0;
      stopTimer("Time is up!");
    }
  }, 1000);
}

function pauseTimer() {
  if (!timerInterval) return;
  stopTimer("Timer paused.");
}

function resetTimer() {
  stopTimer("Ready to start!");
  timerRemaining = timerDuration;
  renderTimer();
}

document.querySelectorAll(".timer-options .light-btn").forEach(button => {
  button.addEventListener("click", () => {
    stopTimer("Ready to start!");
    timerDuration = Number(button.dataset.seconds);
    timerRemaining = timerDuration;

    document.querySelectorAll(".timer-options .light-btn").forEach(option => {
      option.classList.toggle("selected", option === button);
    });
    renderTimer();
  });
});

document.getElementById("start-timer").addEventListener("click", startTimer);
document.getElementById("pause-timer").addEventListener("click", pauseTimer);
document.getElementById("reset-timer").addEventListener("click", resetTimer);

renderWorkouts();
renderPosture();
renderWeekTracker();
updateProgress();
renderTimer();
updateClock();
setInterval(updateClock, 1000);
