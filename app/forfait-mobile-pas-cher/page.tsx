import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { compareOffers } from '@/lib/compare-offers'
import { getPublicOffers } from '@/lib/public-offers'

// Fetch through the live catalogue cache, never freeze tariffs at deploy time.
export const dynamic = 'force-dynamic'
const catalogue = '/offers?category=mobile'

export const metadata: Metadata = {
    title: 'Forfaits mobiles pas chers au Maroc',
    description: 'Comparez les forfaits mobiles au Maroc autour de 49 DH : Go, appels et frais d’activation. Offres inwi, Orange, Maroc Telecom, Yoxo, win et iNJOY.',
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
            <section className="mx-auto max-w-4xl px-5 pb-10" aria-labelledby="budget-49">
                <h2 id="budget-49" className="text-xl font-bold">Forfait mobile à 49 ou 50 DH : lequel choisir ?</h2>
                <p className="mt-2 text-sm">Le bon choix dépend des appels et des frais au départ, pas seulement du nombre de Go.</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    <li className="rounded-xl border p-4"><strong>20 Go et peu d’appels : win ou Yoxo</strong><p className="mt-1 text-sm">win présente un exemple configurable à 49 DH/mois avec 20 Go, sans minutes d’appel incluses et sans frais de mise en service. Yoxo 50 DH/mois affiche 20 Go et 1 h nationale, mais ajoute 100 DH à l’activation : 700 DH pour douze mois au tarif relevé, hors options.</p><div className="mt-2 flex flex-wrap gap-x-4"><a className="inline-flex min-h-11 items-center underline" href="https://www.win.ma/offres/forfait-win">Exemples win</a><a className="inline-flex min-h-11 items-center underline" href="https://www.yoxo.ma/forfait-yoxo-50dh">Conditions Yoxo</a></div></li>
                    <li className="rounded-xl border p-4"><strong>Plus d’appels au même budget</strong><p className="mt-1 text-sm">À 49 DH/mois, Orange YO affiche une variante 1 Go + 5 h nationales et inwi FLEXI une variante 2 Go + 4 h nationales. Vérifiez les frais et les destinations sur la fiche opérateur avant de choisir.</p><div className="mt-2 flex flex-wrap gap-x-4"><a className="inline-flex min-h-11 items-center underline" href="https://boutique.orange.ma/produit/forfait-yo-5h-1g">Orange YO</a><a className="inline-flex min-h-11 items-center underline" href="https://inwi.ma/fr/particuliers/offres-mobiles/forfait-mobile">inwi FLEXI</a></div></li>
                </ul>
                <p className="mt-4 text-sm">Côté Maroc Telecom, <a className="underline" href="https://www.iam.ma/applications-maroc-telecom">iNJOY</a> propose de composer un forfait. Le prix exact est à confirmer dans le configurateur en fonction du volume et des appels choisis. Aucun prix iNJOY n’est inclus dans le classement sans vérification.</p>
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">Exemples vérifiés le <time dateTime="2026-12-20">20 décembre 2026</time>. Les formules configurables ne sont pas classées comme des forfaits fixes.</p>
            </section>
        </main>
    )
}
