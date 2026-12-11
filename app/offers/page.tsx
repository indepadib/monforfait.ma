import type {Metadata} from 'next'
import {OffersClient} from './OffersClient'
import {getPublicOffers} from '@/lib/public-offers'
export const dynamic='force-dynamic'
export const metadata:Metadata={
 title:'Offres Internet et mobile au Maroc : tarifs publics comparés | MonForfait.ma',
 description:'Comparez les forfaits fibre, Internet et mobile référencés auprès d’Orange, inwi et Maroc Telecom. Chaque tarif publié indique sa source et sa date.',
 alternates:{canonical:'/offers'},
}
export default async function OffersPage(){
 const offers=await getPublicOffers().catch(()=>null)
 return <OffersClient initialOffers={offers||[]} unavailable={offers===null}/>
}
