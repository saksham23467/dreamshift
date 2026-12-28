// The desktop app's port of isThisMachine (thismachine.cjs) against the shared cases of kit/lib/localaddr.mjs.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { isThisMachine } = require('./thismachine.cjs');

test('isThisMachine: the shared cases (web/localaddr.cases.json)', () => {
  for (const c of require(path.join(__dirname, '..', 'web', 'localaddr.cases.json')).thisMachine) assert.equal(isThisMachine(c.host), c.is, c.host);
});
