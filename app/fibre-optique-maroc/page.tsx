import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { compareOffers } from '@/lib/compare-offers'
import { getPublicOffers } from '@/lib/public-offers'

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
