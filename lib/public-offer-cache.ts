// One short cache per warm server instance. It never stores rejected or empty results.
export function publicOfferCache<T>(load:()=>Promise<T[]>, ttlMs=60_000, now=Date.now){
 let snapshot:{rows:T[],expires:number}|undefined
 let pending:Promise<T[]>|undefined
 return function get(){
  if(snapshot && now()<snapshot.expires)return Promise.resolve(snapshot.rows)
  if(pending)return pending
  pending=Promise.resolve().then(load).then(rows=>{
   snapshot=rows.length?{rows,expires:now()+ttlMs}:undefined
   return rows
  }).finally(()=>{pending=undefined})
  return pending
 }
}
