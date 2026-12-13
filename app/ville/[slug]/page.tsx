import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { ScamDetector } from '@/components/ScamDetector'

const cities = {
    casablanca: 'Casablanca', rabat: 'Rabat', marrakech: 'Marrakech', tanger: 'Tanger',
    agadir: 'Agadir', fes: 'Fès', meknes: 'Meknès', oujda: 'Oujda',
    kenitra: 'Kénitra', tetouan: 'Tétouan', safi: 'Safi',
} as const

type Props = { params: Promise<{ slug: string }> }

async function getCity({ params }: Props) {
    const { slug } = await params
    if (!Object.hasOwn(cities, slug)) notFound()
    return { slug, city: cities[slug as keyof typeof cities] }
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const { slug, city } = await getCity(props)
    return {
        title: `Fibre et forfaits mobiles à ${city}`,
        description: 'Comparez les tarifs publics nationaux puis vérifiez la couverture et l’éligibilité de votre adresse auprès de l’opérateur.',
        alternates: { canonical: `/ville/${slug}` },
        // These pages use the national catalogue until verified local evidence is available.
        robots: { index: false, follow: true },
    }
}

export default async function VillePage(props: Props) {
    const { city } = await getCity(props)
    return (
        <main className="min-h-screen bg-zinc-50 dark:bg-black pb-20">
            <Navigation />
            <section className="bg-zinc-950 px-5 pb-14 pt-24 text-white">
                <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
                    <div>
                        <h1 className="text-4xl font-black md:text-5xl">Fibre et forfaits mobiles à {city}</h1>
                        <p className="mt-5 text-lg text-zinc-300">Comparez les tarifs publics nationaux. Le comparateur ne confirme ni la couverture de votre quartier ni le raccordement de votre immeuble.</p>
                        <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-blue-300">
                            <Link href="/fibre-optique-maroc">Comparer la fibre au Maroc</Link>
                            <Link href="/forfait-mobile-pas-cher">Comparer les forfaits mobiles</Link>
                        </div>
                    </div>
                    <ScamDetector />
                </div>
            </section>
        </main>
    )
}
