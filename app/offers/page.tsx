import type {Metadata} from 'next'
import {OffersClient} from './OffersClient'
import {getPublicOffers} from '@/lib/public-offers'
export const dynamic='force-dynamic'
export const metadata:Metadata={
 title:'Offres Internet et mobile au Maroc : tarifs publics comparés | MonForfait.ma',
 description:'Comparez les forfaits fibre, Internet et mobile référencés auprès d’Orange, inwi et Maroc Telecom. Chaque tarif publié indique sa source et sa date.',
 alternates:{canonical:'/offers'},
}
export default async function OffersPage({searchParams}:{searchParams:Promise<{category?:string|string[],tech?:string|string[]}>}){
 const [offers,query]=await Promise.all([getPublicOffers().catch(()=>null),searchParams])
 const category=query.category==='mobile'?'mobile':query.category==='internet'?'internet':'all'
 const technology=query.tech==='fibre'||query.tech==='adsl'||query.tech==='box'?query.tech:''
 return <OffersClient key={category+':'+technology} initialOffers={offers||[]} unavailable={offers===null}/>
}
