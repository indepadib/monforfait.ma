import type { Metadata } from 'next'
import { parseCompareIds } from '@/lib/compare-selection'
import { getPublicOffers } from '@/lib/public-offers'
import { CompareView } from './CompareView'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
    alternates: { canonical: '/compare' },
    title: 'Comparer ma sélection de forfaits au Maroc',
    description: 'Comparez jusqu’à trois forfaits mobile ou Internet : mensualités, frais de départ, débit, gigas et sources officielles.',
}

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ ids?: string; retour?: string }> }) {
    const { ids: raw, retour } = await searchParams
    const ids = parseCompareIds(raw)
    const backToOffers = typeof retour === 'string' && /^\/offers(?:\?[\w%+&=.,-]*)?$/.test(retour) ? retour : '/offers'
    const catalogue = ids.length >= 2 ? await getPublicOffers().catch(() => null) : []
    const offers = ids.flatMap(id => (catalogue ?? []).filter(offer => offer.id === id))
    return <CompareView offers={offers} unavailable={catalogue === null} requestedCount={ids.length} backToOffers={backToOffers} />
}
