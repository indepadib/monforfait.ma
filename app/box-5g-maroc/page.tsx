import type { Metadata } from 'next'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { getPublicOffers } from '@/lib/public-offers'
import { compareOffers } from '@/lib/compare-offers'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
    title: 'Box 5G au Maroc : comparez inwi, Orange et Maroc Telecom',
    description: 'Comparez les mensualités et les débits des box 5G résidentielles : i-Box inwi, Dar Box Orange et El Manzil Maroc Telecom.',
    alternates: { canonical: '/box-5g-maroc' },
}

export default async function Box5GMaroc() {
    const catalogue = await getPublicOffers().catch(() => null)
    const offers = catalogue ? compareOffers(catalogue, {
        category: 'internet', tech: 'box', search: '', operator: '', budget: null, dataMin: null, sort: 'price_asc',
    }).filter(row => row.technology === '5G' && row.target_audience === 'individual') : []
    return <main className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-white">
        <Navigation />
        <header className="bg-zinc-950 px-5 pb-10 pt-24 text-white">
            <div className="mx-auto max-w-5xl">
                <h1 className="text-4xl font-black">Box 5G au Maroc : prix et débits par opérateur</h1>
                <p className="mt-4 max-w-2xl text-zinc-300">Comparez i-Box, Dar Box et El Manzil sans laisser votre numéro. La mensualité n’inclut pas forcément le routeur ni les frais de mise en service.</p>
            </div>
        </header>
        <section className="mx-auto max-w-5xl px-5 py-8" aria-labelledby="prix">
            <h2 id="prix" className="text-2xl font-bold">Offres résidentielles vérifiées</h2>
            {offers.length > 0 ? <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {offers.map(offer => <li key={offer.id} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                    <p className="text-sm">{offer.operator_name}</p>
                    <Link className="font-bold underline" href={'/offres/' + offer.id}>{offer.title}</Link>
                    <p className="mt-2">{offer.price_dh} DH/mois{offer.download_speed ? ' · jusqu’à ' + offer.download_speed + ' Mbit/s' : ''}</p>
                    <a className="mt-2 inline-flex min-h-11 items-center text-sm underline" href={offer.source_url}>Vérifier chez l’opérateur</a>
                </li>)}
            </ul> : <p className="mt-3">Le comparatif est temporairement indisponible. Utilisez les liens opérateurs ci-dessous.</p>}
            <p className="mt-5 text-sm">Vérifiez la réception 5G à votre adresse et le coût de la première facture. Un débit annoncé n’est pas un débit garanti chez vous.</p>
            <ul className="mt-2 flex flex-wrap gap-x-5">
                <li><a className="inline-flex min-h-11 items-center underline" href="https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/5g-i-box">inwi i-Box</a></li>
                <li><a className="inline-flex min-h-11 items-center underline" href="https://boutique.orange.ma/dar-box-5g">Orange Dar Box</a></li>
                <li><a className="inline-flex min-h-11 items-center underline" href="https://www.iam.ma/box-el-manzil-5g">Maroc Telecom El Manzil</a></li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-5">
                <Link className="inline-flex min-h-11 items-center font-bold underline" href="/offers?category=internet&tech=box">Comparer aussi les box 4G</Link>
                <Link className="inline-flex min-h-11 items-center underline" href="/fibre-optique-maroc">Comparer avec la fibre</Link>
            </div>
        </section>
    </main>
}
