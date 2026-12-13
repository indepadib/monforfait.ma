import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { compareOffers } from '@/lib/compare-offers'
import { getPublicOffers } from '@/lib/public-offers'

// Fetch through the live catalogue cache, never freeze tariffs at deploy time.
export const dynamic = 'force-dynamic'
const catalogue = '/offers?category=mobile'

export const metadata: Metadata = {
    title: 'Forfaits mobiles pas chers au Maroc | MonForfait.ma',
    description: 'Comparez les forfaits mobiles au Maroc par mensualité, data et appels. Consultez les tarifs publics sourcés sans fournir vos coordonnées.',
    alternates: { canonical: '/forfait-mobile-pas-cher' },
}

export default async function ForfaitPasCherPage() {
    const offers = await getPublicOffers().catch(() => null)
    const mobile = offers && compareOffers(offers, {
        category: 'mobile', search: '', operator: '', budget: null, dataMin: null, sort: 'price_asc'
    }).slice(0, 4)

    return (
        <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <Navigation />
            <header className="bg-zinc-950 pt-24 pb-6 text-white">
                <div className="mx-auto max-w-4xl px-5">
                    <h1 className="text-3xl md:text-5xl font-black">Forfaits mobiles pas chers au Maroc</h1>
                    <p className="mt-3 text-zinc-300">Comparez les tarifs publics du catalogue, sans numéro de téléphone.</p>
                </div>
            </header>
            <section className="mx-auto max-w-4xl px-5 py-6" aria-labelledby="forfaits">
                <h2 id="forfaits" className="text-xl font-bold">Forfaits du catalogue, par prix croissant</h2>
                {!mobile?.length && <p className="mt-4">Aucune offre mobile ne peut être affichée ici pour le moment.</p>}
                <ul className="my-4 space-y-2">
                    {mobile?.map(offer => (
                        <li key={offer.id}>
                            <Link href={'/offres/'+offer.id} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border bg-white p-3 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                                <span><strong className="block">{offer.title}</strong><small>{offer.operator_name}{offer.mobile_data_gb != null ? ' · '+offer.mobile_data_gb+' Go' : ''}</small></span>
                                <span className="shrink-0 font-bold">{offer.price_dh.toLocaleString('fr-MA')} DH/mois</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link href={catalogue} className="inline-flex min-h-12 items-center rounded-xl bg-blue-700 px-5 py-3 font-bold text-white">Toutes les offres mobiles</Link>
                <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">Les prix sont indicatifs. Vérifiez les appels inclus, l’engagement et les frais éventuels sur la fiche de chaque opérateur.</p>
            </section>
        </main>
    )
}
