import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { compareOffers } from '@/lib/compare-offers'
import { getPublicOffers } from '@/lib/public-offers'
import { mobileCost } from '@/lib/mobile-cost'

// Fetch through the live catalogue cache, never freeze tariffs at deploy time.
export const dynamic = 'force-dynamic'
const catalogue = '/offers?category=mobile'
const budgets = [60, 99, 150] as const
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
            <header className="border-b border-blue-200/30 bg-[#101c36] text-white">
                <div className="mx-auto grid max-w-5xl items-end gap-5 px-5 py-7 sm:py-10 md:grid-cols-[1fr_auto]">
                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-200">MonForfait · Comparatif mobile</p>
                        <h1 className="max-w-[20ch] text-3xl font-black leading-[1.08] tracking-tight sm:text-5xl">Comparer les forfaits mobiles au Maroc</h1>
                        <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">Orange, inwi et Maroc Telecom : comparez les gigas, les appels et le coût sur douze mois. Sans inscription.</p>
                    </div>
                    <div className="rounded-2xl border border-white/20 bg-white/5 p-3 sm:p-4">
                        <p className="mb-2 text-sm font-semibold text-slate-100">Votre budget par mois</p>
                        <nav aria-label="Choisir un budget mensuel" className="grid grid-cols-3 gap-2">
                            {budgets.map(budget => <Link key={budget} href={catalogue + '&budget=' + budget} className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg border border-blue-200/40 bg-white/10 px-2 text-sm font-bold tabular-nums hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-3">{'≤ ' + budget + ' DH'}</Link>)}
                        </nav>
                    </div>
                </div>
            </header>
            <section className="mx-auto max-w-5xl px-5 py-6" aria-labelledby="forfaits">
                <h2 id="forfaits" className="text-xl font-bold">Les premiers prix par opérateur</h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Les forfaits fixes les moins chers de notre catalogue, hors recharges et formules à composer.</p>
                <ul className="my-4 grid gap-3 sm:grid-cols-3">
                    {byOperator.map(({key, name, offer}) => {
                        const year = offer && mobileCost(offer.price_dh, offer.setup_fee_dh)
                        return (
                        <li key={key} className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                            <h3 className="font-bold">{name}</h3>
                            {offer && year ? <>
                                <p className="mt-2 text-2xl font-black tracking-tight tabular-nums text-blue-800 dark:text-blue-200">{offer.price_dh.toLocaleString('fr-MA') + ' DH/mois'}</p>
                                <p className="mt-1 text-sm">{offer.mobile_data_gb == null ? 'Data à confirmer' : offer.mobile_data_gb + ' Go'} · {offer.voice_minutes == null ? 'Appels à vérifier sur la fiche' : offer.voice_minutes === 0 ? 'Aucune minute incluse' : offer.voice_minutes + ' min d’appel'}</p>
                                <p className="mt-1 text-sm">Activation : {year.yearlyWithActivation == null || offer.setup_fee_dh == null ? 'non chiffrée' : offer.setup_fee_dh.toLocaleString('fr-MA') + ' DH'}</p>
                                <p className="mt-2 rounded-lg bg-blue-50 px-2.5 py-2 text-sm text-blue-950 dark:bg-slate-800 dark:text-blue-100"><strong className="block tabular-nums">{format(year.yearlyWithActivation ?? year.yearlySubscription) + ' DH sur 12 mois'}</strong> {year.yearlyWithActivation == null ? 'Abonnement seul, hors activation' : 'Activation incluse, hors options'}</p>
                                <Link href={'/offres/' + offer.id} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline">{offer.title}</Link>
                                {offer.source_url && offer.source_checked_at && <p className="text-xs"><a className="underline" href={offer.source_url}>Source opérateur</a> · <time dateTime={offer.source_checked_at.slice(0, 10)}>{new Date(offer.source_checked_at).toLocaleDateString('fr-MA', { timeZone: 'UTC' })}</time></p>}
                            </> : <p className="mt-2 text-sm">Pas de tarif vérifié disponible ici pour le moment.</p>}
                        </li>
                    )})}
                </ul>
                <Link href={catalogue} className="inline-flex min-h-12 items-center rounded-xl bg-blue-700 px-5 py-3 font-bold text-white">Toutes les offres mobiles</Link>
                <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">Les prix sont indicatifs. Vérifiez les appels inclus, l’engagement et les frais éventuels sur la fiche de chaque opérateur.</p>
            </section>
            <section id="budget-49" className="mx-auto max-w-5xl scroll-mt-24 px-5 pb-10" aria-labelledby="budget-heading">
                <h2 id="budget-heading" className="text-2xl font-black tracking-tight">49 ou 50 DH par mois : regardez le coût sur un an</h2>
                <figure className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/80 p-4 text-blue-950 dark:border-slate-700 dark:bg-slate-900 dark:text-blue-50 sm:p-5">
                    <figcaption className="mb-4 text-sm font-semibold">Deux offres à 20 Go · douze mois, activation incluse</figcaption>
                    <ul className="space-y-3">
                        {[{ name: 'win · 49 DH/mois', cost: winYear }, { name: 'Yoxo · 50 DH/mois', cost: yoxoYear }].map(item => (
                            <li key={item.name}>
                                <div className="mb-1 flex justify-between gap-2 text-sm"><span>{item.name}</span><strong className="tabular-nums">{format(item.cost) + ' DH'}</strong></div>
                                <div aria-hidden="true" className="h-2 rounded-full bg-blue-100 dark:bg-slate-700">
                                    <div className="h-full rounded-full bg-blue-700 dark:bg-blue-400" style={{ width: (100 * item.cost / Math.max(winYear, yoxoYear)) + '%' }} />
                                </div>
                            </li>
                        ))}
                    </ul>
                </figure>
                <p className="mt-2 text-sm">Pour ces deux formules à 20 Go, l’écart est de <strong>{format(yoxoYear - winYear)} DH sur 12 mois</strong>, alors qu’il n’est que de 1 DH par mois. Le coût inclut les frais d’activation publiés, pas les options ni les promotions. Les offres n’incluent pas les mêmes appels.</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    <li className="rounded-xl border p-4"><strong>20 Go et peu d’appels : win ou Yoxo</strong><p className="mt-1 text-sm">win présente un exemple configurable à 49 DH/mois avec 20 Go, sans minutes d’appel incluses et sans frais de mise en service : <strong>{format(winYear)} DH sur 12 mois</strong>. Yoxo 50 DH/mois affiche 20 Go et 1 h nationale, mais ajoute 100 DH à l’activation : <strong>{format(yoxoYear)} DH sur 12 mois</strong>.</p><div className="mt-2 flex flex-wrap gap-x-4"><a className="inline-flex min-h-11 items-center underline" href="https://www.win.ma/offres/forfait-win">Exemples win</a><a className="inline-flex min-h-11 items-center underline" href="https://www.yoxo.ma/forfait-yoxo-50dh">Conditions Yoxo</a></div></li>
                    <li className="rounded-xl border p-4"><strong>Plus d’appels au même budget</strong><p className="mt-1 text-sm">À 49 DH/mois, Orange YO affiche une variante 1 Go + 5 h nationales et inwi FLEXI une variante 2 Go + 4 h nationales. Vérifiez les frais et les destinations sur la fiche opérateur avant de choisir.</p><div className="mt-2 flex flex-wrap gap-x-4"><a className="inline-flex min-h-11 items-center underline" href="https://boutique.orange.ma/produit/forfait-yo-5h-1g">Orange YO</a><a className="inline-flex min-h-11 items-center underline" href="https://inwi.ma/fr/particuliers/offres-mobiles/forfait-mobile">inwi FLEXI</a></div></li>
                </ul>
                <p className="mt-4 text-sm">Côté Maroc Telecom, <a className="underline" href="https://www.iam.ma/applications-maroc-telecom">iNJOY</a> propose de composer un forfait. Le prix exact est à confirmer dans le configurateur en fonction du volume et des appels choisis. Aucun prix iNJOY n’est inclus dans le classement sans vérification.</p>
                <div className="mt-5 border-t border-zinc-200 pt-3 text-sm dark:border-zinc-800">
                    <Link href="/blog/comparatif-forfait-99dh-maroc" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300">Budget suivant : comparer les offres à 99 DH</Link>
                </div>
                <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">Exemples vérifiés le <time dateTime="2026-12-20">20 décembre 2026</time>. Les formules configurables ne sont pas classées comme des forfaits fixes.</p>
            </section>
        </main>
    )
}
