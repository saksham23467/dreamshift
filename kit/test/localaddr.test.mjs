// The one table of local addresses (lib/localaddr.mjs): the shared cases, and the PAC script says the same.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { isLocalNetwork, isThisMachine, localPacFunction } from '../lib/localaddr.mjs'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const cases = JSON.parse(fs.readFileSync(path.join(ROOT, 'web', 'localaddr.cases.json'), 'utf8'))

test('isThisMachine and isLocalNetwork: the shared cases', () => {
  for (const c of cases.thisMachine) assert.equal(isThisMachine(c.host), c.is, c.host)
  for (const c of cases.localNetwork) assert.equal(isLocalNetwork(c.host), c.is, c.host)
})

test('the PAC function says the same as isLocalNetwork for every host', () => {
  const isLocal = new Function(`${localPacFunction()}; return isLocal;`)()
  for (const c of [...cases.thisMachine, ...cases.localNetwork]) assert.equal(isLocal(c.host), isLocalNetwork(c.host), c.host)
})
