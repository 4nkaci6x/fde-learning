// waitlist.js: tonight's waitlist at Juniper

const parties = [
  { name: 'Okafor', size: 4, minutesWaiting: 25, status: 'waiting' },
  { name: 'Ymmie', size: 4, minutesWaiting: 0, status: 'seated' },
  { name: 'Maria', size: 2, minutesWaiting: 0, status: 'seated' },
  { name: 'Jenny', size: 6, minutesWaiting: 15, status: 'waiting' },
  { name: 'Luke', size: 2, minutesWaiting: 10, status: 'waiting' }
];

function plural(count, one, many) {
  return count === 1 ? one : many;
}
// Running totals, so let (they change inside the loop)
let waitingParties = 0;
let waitingGuests = 0;

for (const party of parties) {
  const { name, size, minutesWaiting, status } = party;
  if (status === 'waiting') {
    console.log(`${name}, party of ${size}, waiting ${minutesWaiting} min`);
    waitingParties++;
    waitingGuests += size;
  }
}
// print the summary, for example:
// 3 parties waiting, 9 guests
console.log(
  `${waitingParties} ${plural(waitingParties, 'party', 'parties')} waiting, ${waitingGuests} ${plural(waitingGuests, 'guest', 'guests')}`
);
