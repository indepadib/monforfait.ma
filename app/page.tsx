import { HomeClient } from './HomeClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'Comparateur internet et mobile au Maroc : fibre et forfaits',
  description: 'Trouvez le meilleur forfait internet ou mobile au Maroc. Comparez les offres de Maroc Telecom, Inwi et Orange.',
};

export default function Home() {
  return <HomeClient />;
}
