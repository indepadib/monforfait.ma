import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseCompareIds,readCompareIds} from '../../lib/compare-selection.ts'
test('selection is ordered, deduplicated and capped at 3 public ids',()=>{
 const [a,b,c,d]=[1,2,3,4].map(x=>`e123e456-e89b-42d3-a456-42661417400${x}`)
 assert.deepEqual(parseCompareIds(`${a.toUpperCase()},invalid,${a},${d},${b},${c}`),[a,d,b])
 assert.deepEqual(readCompareIds('not json'),[])
 assert.deepEqual(readCompareIds(JSON.stringify([a,b])),[a,b])
})
