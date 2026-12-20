import { SpeedTestClient } from './SpeedTestClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/speedtest' },
  title: 'Test de débit Internet au Maroc : mesurer ma connexion',
  description: 'Ouvrez un test de débit réel sans inscription. Comparez débit descendant, montant et latence pour distinguer un souci Wi-Fi d’une ligne lente.',
}

export default function SpeedTestPage() {
    return <SpeedTestClient />
}
