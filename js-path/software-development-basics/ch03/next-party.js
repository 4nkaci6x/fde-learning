// next-party.js: who gets the next table at Juniper?

const parties = [
  { name: 'Okafor', size: 4, minutesWaiting: 25, status: 'waiting' },
  { name: 'Ymmie', size: 4, minutesWaiting: 0, status: 'seated' },
  { name: 'Maria', size: 2, minutesWaiting: 0, status: 'seated' },
  { name: 'Jenny', size: 6, minutesWaiting: 15, status: 'waiting' },
  { name: 'Luke', size: 2, minutesWaiting: 10, status: 'waiting' }
];
// Returns the first waiting party that fits a table with `seats` seats,
// or null if no one fits.
function nextPartyFor(seats, parties) {
  for (const party of parties) {
    const { size, status } = party;
    if (status === 'waiting' && size <= seats) {
      // return the party right here. return ends the whole function,
      return party;
    }
  }
  // if the loop finished, nobody matched. Return null.
  return null;
}

// Prints one line for a table size, using nextPartyFor.
function announce(seats) {
  const party = nextPartyFor(seats, parties);
  if (party === null) {
    console.log(`Table for ${seats}: no one fits`);
  } else {
    console.log(`Table for ${seats}: ${party.name}, party of ${party.size}`);
    party.status = 'seated';
  }
}

announce(2);
announce(4);
announce(2);
announce(8);
