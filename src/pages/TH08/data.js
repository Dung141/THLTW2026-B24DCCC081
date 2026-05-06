export const workouts = [
  { id: 1, date: "2026-04-01", type: "Cardio", duration: 30, calories: 200, note: "Chạy bộ buổi sáng", status: "Done" },
  { id: 2, date: "2026-04-03", type: "Gym", duration: 45, calories: 350, note: "Tạ tay", status: "Done" },
  { id: 3, date: "2026-04-05", type: "HIIT", duration: 25, calories: 280, note: "Circuit", status: "Missed" },
  { id: 4, date: "2026-04-07", type: "Yoga", duration: 40, calories: 150, note: "Giãn cơ", status: "Done" },
  { id: 5, date: "2026-04-08", type: "Cardio", duration: 35, calories: 240, note: "Đạp xe", status: "Planned" },
];

export const healthData = [
  { id: 1, date: "2026-04-01", weight: 70, height: 170, pulse: 72, sleep: 7 },
  { id: 2, date: "2026-04-03", weight: 69.5, height: 170, pulse: 70, sleep: 7.5 },
  { id: 3, date: "2026-04-05", weight: 69, height: 170, pulse: 68, sleep: 8 },
];

export const goals = [
  { id: 1, name: "Giảm 3kg", type: "Giảm cân", target: 65, current: 68, status: "Doing" },
  { id: 2, name: "Tăng cơ tay", type: "Tăng cơ", target: 5, current: 2, status: "Doing" },
  { id: 3, name: "Chạy 5km", type: "Khác", target: 1, current: 1, status: "Done" },
];

export const exercises = [
  { id: 1, name: "Push up", group: "Chest", level: "Easy", desc: "Hít đất, rèn cơ ngực và tay.", calo: 300 },
  { id: 2, name: "Squat", group: "Legs", level: "Medium", desc: "Squat cơ bản giúp tăng sức mạnh chân.", calo: 250 },
  { id: 3, name: "Plank", group: "Core", level: "Easy", desc: "Giữ thăng bằng và tập cơ bụng.", calo: 120 },
  { id: 4, name: "Burpees", group: "Full Body", level: "Hard", desc: "Bài tập toàn thân tăng nhịp tim.", calo: 420 },
  { id: 5, name: "Jumping Jacks", group: "Cardio", level: "Easy", desc: "Khởi động toàn thân và cải thiện độ bền.", calo: 180 },
];
