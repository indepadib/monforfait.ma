import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { compareOffers } from '@/lib/compare-offers'
import { getPublicOffers } from '@/lib/public-offers'
import { mobileCost } from '@/lib/mobile-cost'

// Fetch through the live catalogue cache, never freeze tariffs at deploy time.
export const dynamic = 'force-dynamic'
const catalogue = '/offers?category=mobile'
const format = (dh: number) => dh.toLocaleString('fr-MA', { maximumFractionDigits: 2 })
const winYear = mobileCost(49, 0).yearlyWithActivation!
const yoxoYear = mobileCost(50, 100).yearlyWithActivation!

export const metadata: Metadata = {
    title: 'Forfaits mobiles au Maroc : comparez Orange, inwi et IAM',
    description: 'Comparez les prix, gigas, appels et frais d’activation chez Orange, inwi et Maroc Telecom. Offres sourcées, sans inscription.',
    alternates: { canonical: '/forfait-mobile-pas-cher' },
}

export default async function ForfaitPasCherPage() {
    const offers = await getPublicOffers().catch(() => null)
    const mobile = offers && compareOffers(offers, {
        category: 'mobile', search: '', operator: '', budget: null, dataMin: null, sort: 'price_asc'
    }).filter(offer => offer.target_audience === 'individual')
    const byOperator = [
        { key: 'orange', name: 'Orange Maroc', dbName: 'Orange Morocco' },
        { key: 'inwi', name: 'inwi', dbName: 'Inwi' },
        { key: 'iam', name: 'Maroc Telecom', dbName: 'Maroc Telecom' },
    ].map(operator => ({ ...operator, offer: mobile?.find(offer => offer.operator_name.toLowerCase() === operator.dbName.toLowerCase()) }))

    return (
        <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <Navigation />
            <header className="bg-zinc-950 pt-24 pb-6 text-white">
                <div className="mx-auto max-w-4xl px-5">
                    <h1 className="text-3xl md:text-5xl font-black">Comparer les forfaits mobiles au Maroc</h1>
                    <p className="mt-3 text-zinc-300">Orange, inwi et Maroc Telecom : prix, gigas et appels sans laisser votre numéro.</p>
                </div>
            </header>
            <section className="mx-auto max-w-4xl px-5 py-6" aria-labelledby="forfaits">
                <h2 id="forfaits" className="text-xl font-bold">Le forfait le moins cher référencé chez chaque opérateur</h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Forfaits fixes pour particuliers, hors recharges et formules à composer. Le tarif le plus bas n’est pas forcément le plus adapté à vos appels ou à votre consommation.</p>
                <ul className="my-4 grid gap-3 md:grid-cols-3">
                    {byOperator.map(({key, name, offer}) => {
                        const year = offer && mobileCost(offer.price_dh, offer.setup_fee_dh)
                        return (
                        <li key={key} className="min-w-0 rounded-xl border border-zinc-200 bg-white p-4 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                            <h3 className="font-bold">{name}</h3>
                            {offer && year ? <>
                                <p className="mt-2 font-bold">{offer.price_dh.toLocaleString('fr-MA') + ' DH/mois'}</p>
                                <p className="mt-1 text-sm">{offer.mobile_data_gb == null ? 'Data à confirmer' : offer.mobile_data_gb + ' Go'} · {offer.voice_minutes == null ? 'Appels à vérifier sur la fiche' : offer.voice_minutes === 0 ? 'Aucune minute incluse' : offer.voice_minutes + ' min d’appel'}</p>
                                <p className="mt-1 text-sm">Activation : {year.yearlyWithActivation == null || offer.setup_fee_dh == null ? 'non chiffrée' : offer.setup_fee_dh.toLocaleString('fr-MA') + ' DH'}</p>
                                <p className="mt-1 text-sm"><strong>{format(year.yearlyWithActivation ?? year.yearlySubscription)} DH sur 12 mois</strong> {year.yearlyWithActivation == null ? 'pour l’abonnement seul, hors activation' : 'avec activation, hors options'}</p>
                                <Link href={'/offres/' + offer.id} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline">{offer.title}</Link>
                                {offer.source_url && offer.source_checked_at && <p className="text-xs"><a className="underline" href={offer.source_url}>Source opérateur</a> · <time dateTime={offer.source_checked_at.slice(0, 10)}>{new Date(offer.source_checked_at).toLocaleDateString('fr-MA', { timeZone: 'UTC' })}</time></p>}
                            </> : <p className="mt-2 text-sm">Pas de tarif vérifié disponible ici pour le moment.</p>}
                        </li>
                    )})}
                </ul>
                <Link href={catalogue} className="inline-flex min-h-12 items-center rounded-xl bg-blue-700 px-5 py-3 font-bold text-white">Toutes les offres mobiles</Link>
                <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">Les prix sont indicatifs. Vérifiez les appels inclus, l’engagement et les frais éventuels sur la fiche de chaque opérateur.</p>
            </section>
            <section className="mx-auto max-w-4xl px-5 pb-10" aria-labelledby="budget-49">
                <h2 id="budget-49" className="text-xl font-bold">Forfait mobile à 49 ou 50 DH : lequel choisir ?</h2>
                <p className="mt-2 text-sm">Pour ces deux formules à 20 Go, l’écart est de <strong>{format(yoxoYear - winYear)} DH sur 12 mois</strong>, alors qu’il n’est que de 1 DH par mois. Le coût inclut les frais d’activation publiés, pas les options ni les promotions. Les offres n’incluent pas les mêmes appels.</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    <li className="rounded-xl border p-4"><strong>20 Go et peu d’appels : win ou Yoxo</strong><p className="mt-1 text-sm">win présente un exemple configurable à 49 DH/mois avec 20 Go, sans minutes d’appel incluses et sans frais de mise en service : <strong>{format(winYear)} DH sur 12 mois</strong>. Yoxo 50 DH/mois affiche 20 Go et 1 h nationale, mais ajoute 100 DH à l’activation : <strong>{format(yoxoYear)} DH sur 12 mois</strong>.</p><div className="mt-2 flex flex-wrap gap-x-4"><a className="inline-flex min-h-11 items-center underline" href="https://www.win.ma/offres/forfait-win">Exemples win</a><a className="inline-flex min-h-11 items-center underline" href="https://www.yoxo.ma/forfait-yoxo-50dh">Conditions Yoxo</a></div></li>
                    <li className="rounded-xl border p-4"><strong>Plus d’appels au même budget</strong><p className="mt-1 text-sm">À 49 DH/mois, Orange YO affiche une variante 1 Go + 5 h nationales et inwi FLEXI une variante 2 Go + 4 h nationales. Vérifiez les frais et les destinations sur la fiche opérateur avant de choisir.</p><div className="mt-2 flex flex-wrap gap-x-4"><a className="inline-flex min-h-11 items-center underline" href="https://boutique.orange.ma/produit/forfait-yo-5h-1g">Orange YO</a><a className="inline-flex min-h-11 items-center underline" href="https://inwi.ma/fr/particuliers/offres-mobiles/forfait-mobile">inwi FLEXI</a></div></li>
                </ul>
                <p className="mt-4 text-sm">Côté Maroc Telecom, <a className="underline" href="https://www.iam.ma/applications-maroc-telecom">iNJOY</a> propose de composer un forfait. Le prix exact est à confirmer dans le configurateur en fonction du volume et des appels choisis. Aucun prix iNJOY n’est inclus dans le classement sans vérification.</p>
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">Exemples vérifiés le <time dateTime="2026-12-20">20 décembre 2026</time>. Les formules configurables ne sont pas classées comme des forfaits fixes.</p>
            </section>
        </main>
    )
}
