import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { compareOffers } from '@/lib/compare-offers'
import { getPublicOffers } from '@/lib/public-offers'
import { reviewedFibreCosts, costForTwelveMonths, fibreCostCheckedOn, fibreCostReviewBy } from '@/lib/fibre-cost-evidence'

export const dynamic = 'force-dynamic'
const canonical = '/fibre-optique-maroc'

export const metadata: Metadata = {
    title: 'Fibre optique au Maroc : comparatif des prix et débits',
    description: 'Comparez les abonnements fibre optique au Maroc : prix par mois, débit annoncé et tarifs sourcés chez inwi, Orange et Maroc Telecom.',
    alternates: { canonical },
}

function speed(value?: number) {
    return value && value > 0 ? `${value.toLocaleString('fr-MA')} Mbit/s` : 'Non indiqué'
}


const formatDh = (value: number) => new Intl.NumberFormat('fr-FR').format(value) + ' DH'

function FibreCostComparison() {
    if (Date.now() > Date.parse(fibreCostReviewBy)) {
        return <p id="cout-fibre" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-6 text-sm">Ce relevé des frais d’entrée n’est plus assez récent. Consultez les fiches opérateurs pour obtenir le coût complet.</p>
    }

    return (
        <section className="mx-auto max-w-5xl px-5 py-8" aria-labelledby="cout-fibre">
            <h2 id="cout-fibre" className="scroll-mt-24 text-2xl font-bold">Fibre 100 ou 200 Mbit/s : que payez-vous sur 12 mois ?</h2>
            <p className="mt-2 text-sm">Tarifs résidentiels relevés le <time dateTime={fibreCostCheckedOn}>13 décembre 2026</time>. Le coût standard couvre douze mensualités et les frais chiffrés ; il ne correspond pas forcément à la première facture. Travaux, promotions et options sont exclus.</p>
            {([100, 200] as const).map(speed => (
                <div key={speed} className="my-5 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
                    <table className="w-full min-w-[44rem] text-left text-sm">
                        <caption className="bg-zinc-100 p-3 text-left text-base font-bold dark:bg-zinc-900">Fibre {speed} Mbit/s</caption>
                        <thead className="bg-zinc-100 dark:bg-zinc-900">
                            <tr><th scope="col" className="p-3">Opérateur</th><th scope="col" className="p-3">Par mois</th><th scope="col" className="p-3">Frais d’entrée</th><th scope="col" className="p-3">Engagement</th><th scope="col" className="p-3">Sur 12 mois</th></tr>
                        </thead>
                        <tbody>
                            {reviewedFibreCosts.filter(row => row.speed === speed).map(row => {
                                const cost = costForTwelveMonths(row)
                                return <tr key={row.operator} className="border-t border-zinc-200 align-top dark:border-zinc-800">
                                    <th scope="row" className="space-y-1 p-3"><span className="block">{row.operator}</span>
                                        <a className="block font-normal underline" href={row.source}>Tarif opérateur</a>
                                        {row.terms && <a className="block font-normal underline" href={row.terms}>Conditions</a>}
                                        {row.equipmentSource && <a className="block font-normal underline" href={row.equipmentSource}>Équipement</a>}
                                    </th>
                                    <td className="whitespace-nowrap p-3">{formatDh(row.monthly)}</td>
                                    <td className="p-3">
                                        <span className="block">Installation : {row.installation === null ? 'non chiffrée' : row.installation === 0 ? 'offerte' : formatDh(row.installation)}</span>
                                        <span className="block">{row.deposit === 'refundable-amount-unconfirmed' ? 'Équipement : frais remboursables, montant non confirmé' :
                                            row.equipment === 0 ? 'Livebox 7 : pas de supplément pour une nouvelle souscription éligible' :
                                            row.equipment === null ? 'Équipement : montant à confirmer' : 'Mise à disposition du routeur : ' + formatDh(row.equipment)}</span>
                                    </td>
                                    <td className="p-3">{row.commitment === null ? 'Non confirmé' : row.commitment + ' mois'}</td>
                                    <td className="p-3"><strong className="whitespace-nowrap">{formatDh(cost.standard ?? cost.subscription)}</strong>
                                        <span className="block">{cost.standard === null ? 'Abonnement seul. Total à confirmer.' : 'Coût standard, routeur et installation inclus.'}</span></td>
                                </tr>
                            })}
                        </tbody>
                    </table>
                </div>
            ))}
            <div className="my-6 grid gap-4 md:grid-cols-2">
                <article className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                    <h3 className="font-bold">Déjà client ADSL ou i-dar chez inwi ?</h3>
                    <p className="mt-2 text-sm">Pour ces migrations, inwi annonce 0 DH de mise en service et de routeur. Avec les mensualités affichées, comptez 4 188 DH à 100 Mbit/s ou 5 388 DH à 200 Mbit/s pour douze mois, hors options. Ne transposez pas ces frais à une nouvelle souscription.</p>
                    <p className="mt-2 flex flex-wrap gap-x-4 text-sm">
                        <a className="inline-flex min-h-11 items-center underline" href="https://inwi.ma/fr/particuliers/offres-internet/migration/adsl-vers-fibre">Conditions de migration ADSL</a>
                        <a className="inline-flex min-h-11 items-center underline" href="https://inwi.ma/fr/particuliers/offres-internet/migration/idar-vers-fibre">Conditions de migration i-dar</a>
                    </p>
                </article>
                <article className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                    <h3 className="font-bold">Pourquoi la première facture Orange peut différer ?</h3>
                    <p className="mt-2 text-sm">Orange calcule le premier abonnement au prorata depuis l’activation. Cette première facture ne permet donc pas, à elle seule, de comparer le coût sur douze mois.</p>
                    <a className="mt-2 inline-flex min-h-11 items-center text-sm underline" href="https://www.orange.ma/Assistance/Equipement-internet/la-fibre">Comprendre la première facture Orange</a>
                </article>
            </div>
            <p className="text-sm">Deux offres au même prix par mois ne coûtent pas nécessairement la même chose. Vérifiez les frais d’entrée, l’engagement et l’éligibilité de votre adresse avant de signer.</p>
            <Link className="mt-4 inline-flex min-h-11 items-center font-bold underline" href="/eligibilite#fibre-iam">Vérifier mon adresse auprès de Maroc Telecom</Link>
        </section>
    )
}

export default async function FibreMaroc() {
    const catalogue = await getPublicOffers().catch(() => null)
    const offers = catalogue && compareOffers(catalogue, {
        category: 'internet', tech: 'fibre', search: '', operator: '', budget: null, dataMin: null, sort: 'price_asc',
    }).filter(offer => offer.target_audience !== 'professional')

    return (
        <main className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-white">
            <Navigation />
            <header className="bg-zinc-950 px-5 pb-10 pt-24 text-white">
                <div className="mx-auto max-w-5xl">
                    <h1 className="text-4xl font-black md:text-5xl">Fibre optique au Maroc : comparez prix et débits</h1>
                    <p className="mt-4 max-w-2xl text-zinc-300">Abonnements grand public, classés par mensualité. Les tarifs proviennent des opérateurs et se comparent sans numéro de téléphone.</p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
                        <a className="inline-flex min-h-11 items-center rounded-xl bg-blue-700 px-4 font-bold text-white" href="#cout-fibre">Voir le coût sur 12 mois</a>
                        <Link className="inline-flex min-h-11 items-center underline" href="/eligibilite#demande-fibre">Demander de l’aide pour ma fibre</Link>
                    </div>
                </div>
            </header>
            <section className="mx-auto max-w-5xl px-5 py-8" aria-labelledby="tarifs">
                <h2 id="tarifs" className="text-2xl font-bold">Tarifs fibre référencés</h2>
                <p className="mt-2 text-sm">Le débit annoncé n’est pas une mesure chez vous. Éligibilité, installation et engagement se vérifient séparément.</p>
                {!offers?.length ? <p className="mt-5">Aucun tarif fibre ne peut être affiché ici pour le moment.</p> : (
                    <div className="my-5 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
                        <table className="w-full min-w-[28rem] text-left text-sm">
                            <thead className="bg-zinc-100 dark:bg-zinc-900">
                                <tr><th scope="col" className="p-3">Offre et opérateur</th><th scope="col" className="p-3">Débit descendant</th><th scope="col" className="p-3">Mensualité</th></tr>
                            </thead>
                            <tbody>
                                {offers.map(offer => (
                                    <tr key={offer.id} className="border-t border-zinc-200 dark:border-zinc-800">
                                        <td className="p-3"><Link className="font-semibold underline" href={`/offres/${offer.id}`}>{offer.title}</Link><span className="block">{offer.operator_name}</span></td>
                                        <td className="p-3">{speed(offer.download_speed)}</td>
                                        <td className="p-3 font-bold">{offer.price_dh.toLocaleString('fr-MA')} DH/mois</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <div className="mt-5 flex flex-wrap gap-4">
                    <Link className="inline-flex min-h-12 items-center rounded-xl bg-blue-700 px-5 py-3 font-bold text-white" href="/offers?category=internet&tech=fibre">Filtrer les offres fibre</Link>
                    <Link className="inline-flex min-h-12 items-center px-2 underline" href="/forfait-mobile-pas-cher">Comparer aussi les forfaits mobiles</Link>
                </div>
            </section>
            <FibreCostComparison />
            <section className="mx-auto max-w-5xl space-y-4 px-5 pb-16" aria-labelledby="conditions">
                <h2 id="conditions" className="text-2xl font-bold">Que vérifier avant de choisir ?</h2>
                <ol className="list-decimal space-y-2 pl-5 text-sm">
                    <li>Demandez à l’opérateur si votre adresse est raccordable. La présence du réseau dans la ville ne suffit pas.</li>
                    <li>Comparez le coût total sur la durée qui vous intéresse : mensualités, mise en service, location et éventuelle promotion.</li>
                    <li>Vérifiez le débit montant si vous télétravaillez ou envoyez souvent des fichiers. Il peut différer du débit descendant.</li>
                </ol>
                <p className="text-sm">Les liens des fiches indiquent la source et la date de vérification. Une donnée manquante n’est pas une gratuité.</p>
            </section>
        </main>
    )
}
