const minutesInOneDay = 1440;

function toMinutes(time) {
  const parts = time.split(':');
  return Number(parts[0]) * 60 + Number(parts[1]);
}

// Returns the average wait across all visits
export function averageWait(visits) {
  let total = 0;
  let seenCount = 0;

  // Add up how long each patient waited
  for (const visit of visits) {
    if (visit.seen === '') {
      continue;
    }
    seenCount++;
    total +=
      (toMinutes(visit.seen) - toMinutes(visit.arrived) + minutesInOneDay) %
      minutesInOneDay;
  }

  if (seenCount === 0) {
    return null;
  }
  // Divide by the number of seen patients and round to a whole minute
  return Math.round(total / seenCount);
}
