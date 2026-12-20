

import type { Metadata } from 'next';
import BlogIndexClient from './BlogIndexClient';

export const metadata: Metadata = {
  alternates: { canonical: '/blog' },
  title: 'Guides Internet et mobile au Maroc',
  description: 'Guides, comparatifs et astuces pour bien choisir votre forfait internet et mobile au Maroc. Restez informé des dernières promos Orange, Inwi et IAM.',
};

export default function BlogPage() {
  return <BlogIndexClient />;
}
