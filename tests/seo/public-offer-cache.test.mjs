import assert from 'node:assert/strict'
import test from 'node:test'
import {publicOfferCache} from '../../lib/public-offer-cache.ts'

test('twelve reads of the public snapshot share one fetch on a warm instance',async()=>{
 let count=0,ts=0
 const source=async()=>[{price:++count}]
 const get=publicOfferCache(source,60_000,()=>ts)
 const results=await Promise.all(Array.from({length:8},()=>get()))
 for(let i=0;i<4;i++)results.push(await get())
 assert.equal(count,1)
 assert.ok(results.every(rows=>rows[0].price===1))
 ts=59_999; assert.equal((await get())[0].price,1)
 ts=60_000; assert.equal((await get())[0].price,2)
 assert.equal(count,2)
})

test('expired prices are not served on errors and a healthy retry works',async()=>{
 let ts=0,fail=false,count=0
 const get=publicOfferCache(async()=>{count++;if(fail)throw Error('source unavailable');return [count]},60_000,()=>ts)
 assert.deepEqual(await get(),[1])
 ts=60_000;fail=true
 const results=await Promise.allSettled([get(),get(),get()])
 assert.ok(results.every(r=>r.status==='rejected'))
 assert.equal(count,2)
 fail=false;assert.deepEqual(await get(),[3])
})

test('an empty catalogue is never cached',async()=>{
 let count=0
 const get=publicOfferCache(async()=>++count===1?[]:[99])
 assert.deepEqual(await get(),[])
 assert.deepEqual(await get(),[99])
})
