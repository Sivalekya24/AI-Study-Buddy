export function trackSession() {
  const today = new Date().toDateString();

  // ----- DAY STREAK -----
  const lastDate = localStorage.getItem("lastActiveDate");
  let streak = parseInt(localStorage.getItem("streak") || "0");

  if (lastDate !== today) {
    if (
      lastDate &&
      new Date(today) - new Date(lastDate) === 86400000
    ) {
      streak += 1; // consecutive day
    } else {
      streak = 1; // reset streak
    }
    localStorage.setItem("streak", streak);
    localStorage.setItem("lastActiveDate", today);
  }

  // ----- WEEKLY GOAL -----
  let weekly = parseInt(localStorage.getItem("weeklySessions") || "0");
  weekly += 1;
  localStorage.setItem("weeklySessions", weekly);
}
