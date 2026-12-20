import 'server-only'
import {createClient} from '@supabase/supabase-js'
import type {OfferProps} from '@/components/OfferCard'
import {publicOfferCache} from './public-offer-cache'

const sources=new Set(['boutique.orange.ma','orange.ma','www.orange.ma','inwi.ma','www.inwi.ma','iam.ma','www.iam.ma','www.yoxo.ma'])
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
function official(raw:string){try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&sources.has(u.hostname)}catch{return false}}

async function loadPublicOffers():Promise<OfferProps[]>{
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL?.trim(),key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
 if(!url||!key)throw Error('Configuration catalogue indisponible')
 if(!key.startsWith('sb_publishable_')){
  let role:string|undefined
  try{role=JSON.parse(Buffer.from(key.split('.')[1],'base64url').toString('utf8')).role}catch{}
  if(role!=='anon')throw Error('Clé catalogue non anonyme')
 }
 const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}})
 const result:OfferProps[]=[]
 for(let page=0;page<10;page++){
  const {data,error}=await db.from('plans').select('id,title,category,price_dh,setup_fee_dh,download_speed_mbps,upload_speed_mbps,mobile_data_gb,voice_minutes,technology,highlight_badge,source_url,source_checked_at,target_audience,operators(name)').eq('is_active',true).gt('price_dh',0).not('source_url','is',null).not('source_checked_at','is',null).order('price_dh',{ascending:true}).order('id',{ascending:true}).range(page*100,page*100+99)
  if(error||!data)throw Error('Catalogue indisponible')
  for(const o of data){
   const op=(Array.isArray(o.operators)?o.operators[0]:o.operators) as {name:string}|null,price=Number(o.price_dh)
   if(!uuid.test(o.id)||!o.title||!op?.name||!['internet','mobile'].includes(o.category)||!Number.isFinite(price)||price<=0||!official(o.source_url)||!Number.isFinite(Date.parse(o.source_checked_at)))continue
   result.push({id:o.id,title:o.title,operator_name:op.name,category:o.category,price_dh:price,setup_fee_dh:o.setup_fee_dh==null?undefined:Number(o.setup_fee_dh),download_speed:o.download_speed_mbps??undefined,upload_speed:o.upload_speed_mbps??undefined,mobile_data_gb:o.mobile_data_gb??undefined,voice_minutes:o.voice_minutes??undefined,technology:o.technology??undefined,highlight_badge:o.highlight_badge??undefined,source_url:o.source_url,source_checked_at:o.source_checked_at,target_audience:o.target_audience==='professional'?'professional':'individual'})
  }
  if(data.length<100)return result
 }
 throw Error('Catalogue partiel, publication interrompue')
}

export const getPublicOffers=publicOfferCache(loadPublicOffers)
