export function positiveFilter(raw:unknown,max=10_000):number|null{
 if(typeof raw==='string'&&!/^\d{1,5}$/.test(raw))return null
 const n=Number(raw)
 return Number.isInteger(n)&&n>0&&n<=max?n:null
}
type Row={id?:string;title:string;operator_name:string;category:string;price_dh:number;mobile_data_gb?:number;download_speed?:number;technology?:string}
type Filters={category:string;search:string;operator:string;budget:number|null;dataMin:number|null;sort:string;tech?:string}
const normalize=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
export function compareOffers<T extends Row>(rows:readonly T[],options:Filters):T[]{
 const q=normalize(options.search),operator=normalize(options.operator)
 return rows.filter(o=>{
  if(!(Number.isFinite(o.price_dh)&&o.price_dh>0))return false
  if(options.category!=='all'&&o.category!==options.category)return false
  if(operator&&normalize(o.operator_name)!==operator)return false
  if(options.tech){
   const tech=normalize(o.technology||'')
   const known=options.tech==='fibre'?/fibr|ftth/.test(tech):options.tech==='adsl'?/adsl|xdsl/.test(tech):options.tech==='box'?/4g|5g|lte/.test(tech):true
   if(o.category!=='internet'||!known)return false
  }
  if(options.budget!==null&&o.price_dh>options.budget)return false
  if(options.dataMin!==null&&(o.category!=='mobile'||o.mobile_data_gb==null||o.mobile_data_gb<options.dataMin))return false
  return !q||normalize(o.title+' '+o.operator_name).includes(q)
 }).sort((a,b)=>{
  const price=a.price_dh-b.price_dh
  const measure=options.sort==='data_desc'?(b.mobile_data_gb??-1)-(a.mobile_data_gb??-1):options.sort==='speed_desc'?(b.download_speed??-1)-(a.download_speed??-1):options.sort==='price_desc'?-price:price
  return measure||price||(a.id??'').localeCompare(b.id??'')
 })
}
