"use client"

import { useEffect, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { EligibilityChecker } from '@/components/EligibilityChecker';
import { ShieldCheck, Crosshair, Users } from 'lucide-react';
import { useTranslation } from '@/lib/LocaleContext';

export default function EligibilityContent() {
    const { t, isRtl } = useTranslation();
    const [quickFibre, setQuickFibre] = useState(false);
    useEffect(() => {
        const syncIntent = () => {
            if (window.location.hash === '#demande-fibre') setQuickFibre(true);
            else if (window.location.hash === '#demande') setQuickFibre(false);
        };
        syncIntent();
        window.addEventListener('hashchange', syncIntent);
        return () => window.removeEventListener('hashchange', syncIntent);
    }, []);

    return (
        <main className="min-h-screen bg-zinc-50 dark:bg-black font-sans pb-20 selection:bg-blue-500/30 text-start" dir={isRtl ? 'rtl' : 'ltr'}>
            <Navigation />

            {/* Hero Section */}
            <div className="bg-blue-600 dark:bg-zinc-900 text-white pt-24 pb-32 px-4 relative overflow-hidden border-b border-blue-700 dark:border-zinc-800">
                
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,1)_1px,_transparent_1px)] bg-[size:24px_24px]"></div>
                </div>

                <div className="max-w-4xl mx-auto relative z-10 text-center">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-blue-200 mb-6 uppercase tracking-wider backdrop-blur-sm border border-white/10 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <Crosshair className="w-4 h-4" /> {t('elig_page_surtitle')}
                    </div>
                    
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
                        {t('elig_page_title')}
                    </h1>
                    
                    <p className="text-lg md:text-xl text-blue-100 dark:text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        {t('elig_page_desc')}
                    </p>

                    <a href="#demande-fibre" onClick={() => setQuickFibre(true)} className="mb-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 font-bold text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                        {isRtl ? 'طلب ربط جديد بالألياف' : 'Demander un raccordement fibre'}
                    </a>
                    <p className="mb-6 text-sm text-blue-100">
                        {isRtl ? 'طلب مساعدة مجاني، دون اشتراك أو تأكيد فوري للتغطية.' : 'Demande d’aide gratuite, sans abonnement ni confirmation immédiate de couverture.'}
                    </p>

                    <div className={`flex flex-wrap justify-center gap-6 text-sm font-medium text-blue-100 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <span className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}><ShieldCheck className="w-4 h-4 text-green-400" /> {t('elig_page_secure')}</span>
                        <span className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}><Crosshair className="w-4 h-4 text-blue-300" /> {isRtl ? 'التغطية تخضع للتأكيد' : 'Couverture à confirmer'}</span>
                    </div>
                </div>
            </div>

            <section id="fibre-iam" aria-labelledby="fibre-iam-heading" className="max-w-5xl mx-auto px-4 -mt-20 relative z-20 mb-8">
                <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 md:p-7 shadow-sm">
                    <h2 id="fibre-iam-heading" className="text-xl font-black text-zinc-900 dark:text-white">
                        {isRtl ? 'التحقق من توفر ألياف اتصالات المغرب' : 'Vérifier la fibre Maroc Telecom (IAM)'}
                    </h2>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {isRtl ? 'جهّز عنوان التركيب الكامل، مع رقم الهاتف الثابت إن كان لديك. اتصل باتصالات المغرب أو توجّه إلى وكالة لتأكيد إمكانية الربط. التغطية في الحي لا تعني بالضرورة أن المبنى قابل للربط.' : 'Préparez l’adresse complète de raccordement et, si vous en avez un, votre numéro de fixe. Contactez Maroc Telecom ou rendez-vous en agence pour confirmer si votre logement est raccordable. Un quartier couvert ne garantit pas le raccordement de votre immeuble.'}
                    </p>
                    <div className="flex flex-wrap gap-x-5 gap-y-3 mt-4 text-sm font-semibold">
                        <a className="underline underline-offset-4 text-blue-700 dark:text-blue-300" href="tel:124">{isRtl ? 'اتصل بخدمة الألياف: 124' : 'Appeler le service fibre : 124'}</a>
                        <a className="underline underline-offset-4 text-blue-700 dark:text-blue-300" href="https://www.iam.ma/ou-nous-trouver">{isRtl ? 'ابحث عن وكالة اتصالات المغرب' : 'Trouver une agence IAM'}</a>
                        <a className="underline underline-offset-4 text-blue-700 dark:text-blue-300" href="https://www.iam.ma/fibre-optique">{isRtl ? 'عروض الألياف الرسمية' : 'Voir les offres fibre sur iam.ma'}</a>
                        <a className="underline underline-offset-4 text-blue-700 dark:text-blue-300" href="#demande" onClick={() => setQuickFibre(false)}>{isRtl ? 'طلب المساعدة من MonForfait' : 'Demander de l’aide à MonForfait'}</a>
                    </div>
                </div>
            </section>
            <section id="demande" aria-labelledby="demande-heading" className="mx-auto max-w-5xl scroll-mt-24 px-4">
                <div id="demande-fibre" className="scroll-mt-24" aria-hidden="true" />
                <div className="mx-auto mb-4 max-w-2xl px-2">
                    <h2 id="demande-heading" className="text-xl font-black text-zinc-900 dark:text-white">
                        {isRtl ? 'طلب المساعدة من MonForfait' : 'Demander de l’aide à MonForfait'}
                    </h2>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                        {quickFibre ? (isRtl ? 'الألياف محددة مسبقًا. التغطية تحتاج إلى تأكيد.' : 'Fibre présélectionnée. Le raccordement reste à confirmer.') :
                            (isRtl ? 'اختر الخدمة التي تحتاجها. هذا طلب مساعدة، وليس اختبارًا فوريًا للتغطية أو اشتراكًا.' : 'Choisissez le service qui vous intéresse. Vous envoyez une demande d’aide, pas un test instantané de couverture ni un abonnement.')}
                    </p>
                </div>
                {quickFibre && <a className="mx-auto mb-3 flex min-h-11 max-w-2xl items-center px-2 text-sm font-semibold text-blue-700 underline dark:text-blue-300" href="#demande" onClick={() => setQuickFibre(false)}>{isRtl ? 'اختيار خدمة أخرى' : 'Je cherche un autre service'}</a>}
                <EligibilityChecker key={quickFibre ? 'fibre' : 'standard'} quickFibre={quickFibre} />
            </section>

            <section className="mx-auto mt-8 max-w-2xl px-4 text-sm text-zinc-700 dark:text-zinc-200" aria-label={isRtl ? 'أدلة توصيل الألياف' : 'Guides de raccordement fibre'}>
                <ul className="space-y-3">
                    <li><a className="font-medium underline underline-offset-4" href="/blog/migration-adsl-fibre-iam">{isRtl ? 'الانتقال من ADSL إلى ألياف اتصالات المغرب' : 'Passer de l’ADSL à la fibre Maroc Telecom'}</a></li>
                    <li><a className="font-medium underline underline-offset-4" href="/blog/eligibilite-fibre-orange-maroc">{isRtl ? 'التحقق من توفر ألياف Orange المغرب' : 'Éligibilité fibre Orange Maroc : vérifier son adresse'}</a></li>
                    <li><a className="font-medium underline underline-offset-4" href="/blog/eligibilite-fibre-inwi-maroc">{isRtl ? 'التحقق من توفر ألياف إنوي' : 'Éligibilité fibre inwi : vérifier son adresse'}</a></li>
                    <li><a className="font-medium underline underline-offset-4" href="/blog/installer-fibre-immeuble-ancien">{isRtl ? 'تركيب الألياف في مبنى قديم' : 'Installer la fibre dans un immeuble ancien'}</a></li>
                </ul>
            </section>

            {/* SEO Trust Elements */}
            <div className="max-w-4xl mx-auto px-4 py-24 text-center">
                <h2 className="text-2xl font-black text-zinc-900 dark:text-white mb-16">{t('elig_page_why')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="text-start">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center font-bold mb-4">
                            1
                        </div>
                        <h3 className="font-bold text-zinc-900 dark:text-white mb-2">{t('elig_page_reason1_title')}</h3>
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{t('elig_page_reason1_desc')}</p>
                    </div>
                    <div className="text-start">
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-xl flex items-center justify-center font-bold mb-4">
                            2
                        </div>
                        <h3 className="font-bold text-zinc-900 dark:text-white mb-2">{t('elig_page_reason2_title')}</h3>
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{t('elig_page_reason2_desc')}</p>
                    </div>
                    <div className="text-start">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl flex items-center justify-center font-bold mb-4">
                            3
                        </div>
                        <h3 className="font-bold text-zinc-900 dark:text-white mb-2">{t('elig_page_reason3_title')}</h3>
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{t('elig_page_reason3_desc')}</p>
                    </div>
                </div>
            </div>
            
        </main>
    );
}
