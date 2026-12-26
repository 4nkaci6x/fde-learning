import test from 'node:test';
import assert from 'node:assert/strict';
import { averageWait } from './wait.js';

test('a wait past midnight counts forward', () => {
  assert.equal(averageWait([{ arrived: '23:50', seen: '00:20' }]), 30);
});

test('empty list must return null', () => {
  assert.equal(averageWait([]), null);
});

test('patient not seen', () => {
  assert.equal(averageWait([{ arrived: '18:15', seen: '' }]), null);
});

test('patient seen at once', () => {
  assert.equal(averageWait([{ arrived: '18:15', seen: '18:15' }]), 0);
});

test('patient seen on a normal day', () => {
  assert.equal(averageWait([{ arrived: '09:30', seen: '10:00' }]), 30);
});

test('one patient seen, one still waiting', () => {
  assert.equal(
    averageWait([
      { arrived: '09:30', seen: '10:00' },
      { arrived: '09:40', seen: '' }
    ]),
    30
  );
});
