import assert from 'node:assert/strict'
import {test} from 'node:test'
import {mobileCost} from '../../lib/mobile-cost.ts'

test('compare douze mensualités, avec les frais à part',()=>{
 assert.deepEqual(mobileCost(49,0),{yearlySubscription:588,yearlyWithActivation:588})
 assert.deepEqual(mobileCost(50,100),{yearlySubscription:600,yearlyWithActivation:700})
 assert.equal(mobileCost(50,100).yearlyWithActivation-mobileCost(49,0).yearlyWithActivation,112)
})
test('les frais inconnus, invalides ou négatifs ne deviennent pas des frais gratuits',()=>{
 for (const fee of [null,undefined,NaN,-1]) {
   assert.deepEqual(mobileCost(49,fee),{yearlySubscription:588,yearlyWithActivation:null})
 }
 assert.deepEqual(mobileCost(49.99,9.99),{yearlySubscription:599.88,yearlyWithActivation:609.87})
})
