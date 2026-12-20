"use client";

import { ComparisonSection } from '@/components/ComparisonSection';
import { FAQ } from '@/components/FAQ';
import { Navigation } from '@/components/Navigation';
import Link from 'next/link';
import { mobileOffersHref, fibreOffersHref } from '@/lib/offer-entry';
import { Target, Shield, Clock, Sparkles, ChevronRight, Smartphone, Wifi, LockKeyhole } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/blog-data';
import { TrustBadges } from '@/components/TrustBadges';
import { B2BBanner } from '@/components/B2BBanner';
import { ScamDetector } from '@/components/ScamDetector';
import { PartnerLogos } from '@/components/PartnerLogos';
import { useTranslation } from '@/lib/LocaleContext';

export function HomeClient() {
  const { t, isRtl } = useTranslation();
  const tr = (fr: string, ar: string) => isRtl ? ar : fr;
  const choices = [
    {
      href: mobileOffersHref, icon: Smartphone, label: tr('Comparer les forfaits mobiles', 'قارن عروض الهاتف المحمول'),
      title: tr('Forfait mobile', 'اشتراك الهاتف المحمول'), detail: tr('Gigas, appels et prix par mois', 'البيانات والمكالمات والسعر الشهري'),
      intent: tr('POUR MON TÉLÉPHONE', 'لهاتفي'), accent: 'text-blue-100', iconClass: 'bg-blue-500/25 text-blue-100'
    },
    {
      href: fibreOffersHref, icon: Wifi, label: tr('Comparer les offres fibre', 'قارن عروض الألياف'),
      title: tr('Fibre à la maison', 'الألياف في المنزل'), detail: tr('Débit et prix par mois', 'السرعة والسعر الشهري'),
      intent: tr('POUR MON LOGEMENT', 'لمنزلي'), accent: 'text-teal-100', iconClass: 'bg-teal-500/25 text-teal-100'
    }
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-black font-sans">
      {/* Navigation */}
      <Navigation />

      <section className="relative overflow-hidden bg-[#0A0F1C] text-white" dir={isRtl ? 'rtl' : 'ltr'} aria-labelledby="home-offers-title">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#1d418b_0%,transparent_65%)] opacity-55" />
        <div className="relative mx-auto grid max-w-6xl gap-6 px-5 pb-7 pt-8 sm:px-8 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:gap-16 lg:py-19">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-blue-200">
              {tr('Comparateur indépendant · Maroc', 'مقارنة مستقلة · المغرب')}
            </p>
            <h1 id="home-offers-title" className="max-w-[19ch] text-[clamp(2.05rem,5.9vw,4.25rem)] font-black leading-[1.06] tracking-[-0.045em]">
              {tr('Comparez les forfaits et Internet au Maroc', 'قارن اشتراكات الهاتف والإنترنت في المغرب')}
            </h1>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-slate-200 md:text-base">
              {tr('Orange, inwi et Maroc Telecom : consultez les prix sans laisser votre numéro.', 'أورنج وإنوي واتصالات المغرب: اطّلع على الأسعار دون إدخال رقم هاتفك.')}
            </p>
          </div>

          <div className="grid gap-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.13em] text-slate-300">{tr('Que cherchez-vous ?', 'عمّ تبحث؟')}</p>
            {choices.map(({ href, label, title, detail, intent, icon: Icon, accent, iconClass }) => (
              <Link key={href} href={href} aria-label={label} className="group grid min-h-[5.5rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-white/20 bg-slate-900/90 px-3.5 py-3 text-start shadow-[0_7px_22px_#00000025] hover:border-blue-300 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 motion-safe:transition-colors sm:gap-4 sm:px-4">
                <span aria-hidden="true" className={`grid h-11 w-11 place-items-center rounded-xl ${iconClass}`}><Icon className="h-5 w-5" /></span>
                <span className="min-w-0">
                  <span className={`block text-[0.63rem] font-bold tracking-wide ${accent}`}>{intent}</span>
                  <span className="block text-lg font-black leading-tight sm:text-xl">{title}</span>
                  <span className="block text-xs leading-snug text-slate-300 sm:text-sm">{detail}</span>
                </span>
                <ChevronRight aria-hidden="true" className={`h-5 w-5 text-blue-200 ${isRtl ? 'rotate-180' : ''}`} />
              </Link>
            ))}
            <div className="mt-2 flex items-start gap-2 text-xs text-slate-300">
              <LockKeyhole aria-hidden="true" className="mt-px h-4 w-4 shrink-0 text-blue-200" />
              <span>{tr('Tarifs publics indicatifs. Contact uniquement à votre demande.', 'الأسعار المعلنة استرشادية، والتواصل فقط بطلب منك.')}</span>
            </div>
            <nav aria-label={tr('Autres besoins Internet', 'خيارات أخرى للإنترنت')} className="flex flex-wrap gap-x-4 text-sm font-semibold text-blue-200">
              <Link href="/eligibilite#demande-fibre" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300">
                {tr('Vérifier ma couverture fibre', 'التحقق من تغطية الألياف')}
              </Link>
              <Link href="/box-5g-maroc" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300">
                {tr('Voir les box 5G', 'عروض الإنترنت المنزلي 5G')}
              </Link>
              <Link href="/speedtest" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300">
                {tr('Tester mon débit', 'اختبار سرعة الإنترنت')}
              </Link>
            </nav>
          </div>
        </div>
      </section>

      <nav aria-label={tr('Comparatifs par abonnement', 'مقارنات حسب الاشتراك')} className="mx-auto flex max-w-3xl flex-wrap gap-5 px-5 py-7 text-sm font-semibold text-blue-700 dark:text-blue-300 sm:px-8">
        <Link className="underline underline-offset-4" href="/fibre-optique-maroc">{tr('Prix et débits de la fibre au Maroc', 'أسعار وسرعات الألياف في المغرب')}</Link>
        <Link className="underline underline-offset-4" href="/forfait-mobile-pas-cher">{tr('Forfaits mobiles par prix', 'اشتراكات الهاتف حسب السعر')}</Link>
      </nav>

      <section className="mx-auto w-full max-w-3xl px-5 pt-6 sm:px-8 sm:pt-10">
        <ScamDetector />
      </section>

      <PartnerLogos />


      {/* Value Props - Trust Signals */}
      <section aria-labelledby="features-heading" className="max-w-6xl mx-auto px-4 py-16 border-b border-zinc-100 dark:border-zinc-800">
        <h2 id="features-heading" className="sr-only">Pourquoi choisir MonForfait.ma pour comparer les offres internet et mobile</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-zinc-900 dark:text-white">Recommandations personnalisées</h3>
            <p className="text-zinc-600 dark:text-zinc-400">Notre quiz vous aide à préciser vos besoins en fibre ou en mobile et à comparer les tarifs publiés.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-green-600">
              <Shield className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-zinc-900 dark:text-white">100% gratuit et sans engagement</h3>
            <p className="text-zinc-600 dark:text-zinc-400">Aucun frais caché. Comparez librement les offres d'Orange, Maroc Telecom et Inwi.</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-purple-600">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-zinc-900 dark:text-white">Tarifs publics sourcés</h3>
            <p className="text-zinc-600 dark:text-zinc-400">Chaque offre active dispose d'une source officielle et d'une date de vérification. Les conditions peuvent évoluer.</p>
          </div>
        </div>
      </section>

      {/* B2B Banner Offer */}
      <section aria-label="Offre Entreprise" className="max-w-6xl mx-auto px-4 py-8">
        <B2BBanner />
      </section>

      {/* Blog Teaser Section */}
      <section aria-labelledby="blog-heading" className="max-w-6xl mx-auto px-4 py-16 bg-zinc-50 dark:bg-zinc-900/50 rounded-[3rem] my-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4 px-4 sm:px-8">
          <div>
            <h2 id="blog-heading" className="text-3xl font-black mb-2 dark:text-white">Derniers Articles & Guides</h2>
            <p className="text-zinc-600 dark:text-zinc-400">Actualités, comparatifs et astuces pour faire le bon choix.</p>
          </div>
          <Link href="/blog" className="hidden sm:inline-flex text-blue-600 font-bold hover:text-blue-700 items-center gap-1 group">
            Voir tout le blog <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 sm:px-8">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col rounded-2xl overflow-hidden shadow-sm border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="aspect-[16/9] w-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden relative">
                <img src={post.coverImage} alt={post.title} width="800" height="450" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-blue-600 dark:text-blue-400">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-bold text-lg mb-2 dark:text-white line-clamp-2 group-hover:text-blue-600 transition-colors">{post.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-4 flex-grow">{post.excerpt}</p>
                <div className="flex items-center gap-2 mt-auto">
                  <img src={post.author.avatar} alt={post.author.name} width="32" height="32" className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 border-2 border-white dark:border-zinc-900" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold dark:text-white">{post.author.name}</span>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">{new Date(post.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center px-4 sm:hidden">
          <Link href="/blog" className="inline-flex w-full justify-center px-6 py-4 bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 font-bold rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700 active:scale-95 transition-all">
            Voir tous les articles
          </Link>
        </div>
      </section>

      {/* Comparison Engine */}
      <section aria-label="Outil de comparaison" id="comparateur">
         <ComparisonSection />
      </section>

      {/* FAQ Section */}
      <section aria-label="Questions Fréquentes">
          <FAQ />
      </section>

      {/* CTA Banner Before Footer */}
      <section aria-labelledby="cta-heading" className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 id="cta-heading" className="text-3xl md:text-4xl font-black mb-4">
            {t('cta_ready')}
          </h2>
          <p className="text-xl text-white/90 mb-8">
            {t('cta_ready_desc')}
          </p>
          <Link
            href="/quiz"
            className={`inline-flex items-center gap-2 px-10 py-5 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all shadow-2xl transform hover:-translate-y-1 text-lg ${isRtl ? 'flex-row-reverse' : ''}`}
          >
            <Sparkles className="w-6 h-6" />
            {t('cta_btn')}
          </Link>
        </div>
      </section>

      {/* Trust Badges */}
      <section aria-label="Transparence de la comparaison" className="max-w-6xl mx-auto px-4">
        <TrustBadges />
      </section>




    </main>
  );
}
