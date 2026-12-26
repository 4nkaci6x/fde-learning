// Aldric Health: average emergency room wait, in minutes.
// Written by an AI assistant. Not reviewed yet.

// Turns "09:30" into minutes since midnight
function toMinutes(time) {
  const parts = time.split(":");
  return Number(parts[0]) * 60 + Number(parts[1]);
}

// Returns the average wait across all visits
export function averageWait(visits) {
  let total = 0;

  // Add up how long each patient waited
  for (const visit of visits) {
    total += toMinutes(visit.seen) - toMinutes(visit.arrived);
  }

  // Divide by the number of visits and round to a whole minute
  return Math.round(total / visits.length);
}
