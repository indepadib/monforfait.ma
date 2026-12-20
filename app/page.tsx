import { HomeClient } from './HomeClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'Comparateur internet et mobile au Maroc : fibre et forfaits',
  description: 'Comparez les prix des forfaits mobiles, de la fibre et des box 5G au Maroc. Consultez les offres d’Orange, inwi et Maroc Telecom sans laisser votre numéro.',
};

export default function Home() {
  return <HomeClient />;
}
