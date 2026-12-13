import test from 'node:test'
import assert from 'node:assert/strict'
import { costForTwelveMonths, reviewedFibreCosts } from '../../lib/fibre-cost-evidence.ts'

test('confirmed standard cost adds the published setup and equipment fees', () => {
 const rows = reviewedFibreCosts.filter(x => x.operator === 'Maroc Telecom')
 assert.deepEqual(rows.map(row => costForTwelveMonths(row).standard), [5200, 6400])
})
test('unknown fee never equals free; equipment included is not free installation', () => {
 const rows = reviewedFibreCosts.filter(x => x.operator !== 'Maroc Telecom')
 assert.deepEqual(rows.map(row => costForTwelveMonths(row).subscription), [4188, 4188, 5388, 5388])
 assert.ok(rows.every(row => costForTwelveMonths(row).standard === null))
 assert.ok(rows.some(row => row.equipment===0 && row.installation===null))
})
