import { ResultsClient } from './ResultsClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/results' },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  title: 'Résultats - MonForfait.ma',
  description: 'Vos résultats personnalisés.',
}

export default function ResultsPage() {
    return <ResultsClient />
}
