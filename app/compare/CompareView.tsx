'use client'

import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import type { OfferProps } from '@/components/OfferCard'
import { useTranslation } from '@/lib/LocaleContext'
import { mobileCost } from '@/lib/mobile-cost'

export function CompareView({ offers, unavailable, requestedCount, backToOffers }: { offers: OfferProps[]; unavailable: boolean; requestedCount: number; backToOffers: string }) {
    const { isRtl } = useTranslation()
    const tr = (fr: string, ar: string) => isRtl ? ar : fr
    const dh = (n: number) => n.toLocaleString('fr-MA', { maximumFractionDigits: 2 }) + tr(' DH', ' درهم')
    return <main className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Navigation />
        <header className="bg-[#101c36] text-white">
            <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-10">
                <Link href={backToOffers} className="inline-flex min-h-11 items-center text-sm font-semibold text-blue-200 underline underline-offset-4">{tr("Retour aux offres","العودة إلى العروض")}</Link>
                <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">{tr("Mes offres côte à côte","عروضي جنباً إلى جنب")}</h1>
                <p className="mt-2 max-w-xl text-sm text-blue-100">{tr("Mensualité, mise en service, coût sur 12 mois et lien vers la source. Aucun numéro n’est nécessaire.","قارن السعر الشهري ورسوم التفعيل والتكلفة السنوية والمصدر دون إدخال رقم هاتفك.")}</p>
            </div>
        </header>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-9">
            {unavailable ? <p role="alert">{tr("Les tarifs sont momentanément indisponibles. Réessayez plus tard.","الأسعار غير متاحة مؤقتاً. حاول لاحقاً.")}</p> :
                offers.length < 2 ? <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
                    <h2 className="text-xl font-bold">{tr("Choisissez au moins deux offres","اختر عرضين على الأقل")}</h2>
                    <p className="mt-2 text-sm">{requestedCount >= 2 ? 'Une ou plusieurs offres ne sont plus disponibles dans le catalogue vérifié.' : 'Depuis la liste, ajoutez deux ou trois offres à votre comparaison.'}</p>
                    <Link href={backToOffers} className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-4 font-bold text-white">{tr("Choisir mes offres","اختيار عروضي")}</Link>
                </div> : <>
                    {offers.length < requestedCount && <p role="status" className="mb-3 rounded-lg bg-amber-100 px-3 py-2 text-sm text-amber-950">{tr("Une offre a été retirée : elle n’est plus dans le catalogue vérifié.","أزيل عرض لأنه لم يعد ضمن الكتالوج المؤكّد.")}</p>}
                    <ul className={`grid gap-3 md:grid-cols-2 ${offers.length === 3 ? "lg:grid-cols-3" : ""}`} aria-label={tr("Offres comparées","العروض المقارنة")}>
                        {offers.map(offer => {
                            const annual = mobileCost(offer.price_dh, offer.setup_fee_dh)
                            const annualExact = annual.yearlyWithActivation !== null
                            const mobile = offer.category === 'mobile'
                            const voice = offer.voice_minutes === -1 ? 'Illimités selon l’offre' : offer.voice_minutes == null ? 'Non chiffrés' : offer.voice_minutes === 0 ? 'Aucun inclus' : offer.voice_minutes + ' min'
                            return <li key={offer.id} className="flex min-w-0 flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-5">
                                <p className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300">{offer.operator_name === 'Orange Morocco' ? 'Orange Maroc' : offer.operator_name}</p>
                                <h2 className="mt-1 text-lg font-bold">{offer.title}</h2>
                                <p className="my-3 text-3xl font-black tabular-nums">{dh(offer.price_dh)}<span className="text-sm font-medium">{tr("/mois","/شهر")}{offer.target_audience === 'professional' ? ' HT' : ''}</span></p>
                                <dl className="space-y-2 border-y border-zinc-200 py-3 text-sm dark:border-zinc-800">
                                    <div className="flex justify-between gap-2"><dt>{mobile ? tr("Données mobiles","البيانات") : tr("Débit descendant","سرعة التنزيل")}</dt><dd className="text-end font-semibold">{mobile ? (offer.mobile_data_gb == null ? 'Non chiffrées' : offer.mobile_data_gb + ' Go') : (offer.download_speed == null ? 'Non chiffré' : offer.download_speed + ' Mbit/s')}</dd></div>
                                    <div className="flex justify-between gap-2"><dt>{mobile ? tr("Appels","المكالمات") : tr("Débit montant","سرعة الرفع")}</dt><dd className="text-end font-semibold">{mobile ? voice : (offer.upload_speed == null ? 'Non chiffré' : offer.upload_speed + ' Mbit/s')}</dd></div>
                                    <div className="flex justify-between gap-2"><dt>{mobile ? tr("Activation","التفعيل") : tr("Mise en service","التركيب")}</dt><dd className="text-end font-semibold">{annualExact && offer.setup_fee_dh != null ? dh(offer.setup_fee_dh) : 'Non chiffrée'}</dd></div>
                                    <div className="flex justify-between gap-2"><dt>{tr("Engagement","الالتزام")}</dt><dd className="text-end font-semibold">{tr("Vérifier chez l’opérateur","تحقق لدى المشغّل")}</dd></div>
                                </dl>
                                <p className="my-3 rounded-xl bg-blue-50 p-3 text-sm text-blue-950 dark:bg-slate-800 dark:text-blue-100">
                                    <strong className="block tabular-nums">{dh(annual.yearlyWithActivation ?? annual.yearlySubscription)}{offer.target_audience === 'professional' ? ' HT' : ''}{tr(" sur 12 mois"," خلال 12 شهراً")}</strong>
                                    {annualExact ? tr("Frais de mise en service inclus, hors options","تشمل رسوم التفعيل دون الخيارات") : tr("Abonnement seul, frais de mise en service à confirmer","الاشتراك فقط، تحقق من رسوم التفعيل")}
                                </p>
                                <div className="mt-auto">
                                    <Link href={'/offres/'+offer.id} className="flex min-h-11 items-center justify-center rounded-lg bg-blue-700 px-3 text-sm font-bold text-white">{tr("Voir la fiche complète","عرض التفاصيل")}</Link>
                                    {offer.source_url && <p className="mt-2 text-xs"><a className="underline" href={offer.source_url}>{tr("Source opérateur","مصدر المشغّل")}</a>{offer.source_checked_at && <> · <time dateTime={offer.source_checked_at.slice(0,10)}>{new Date(offer.source_checked_at).toLocaleDateString('fr-MA',{timeZone:'UTC'})}</time></>}</p>}
                                </div>
                            </li>
                        })}
                    </ul>
                    <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">{tr("Les données mobiles, appels et tarifs peuvent être soumis à des conditions. Sur 12 mois : tarif mensuel affiché × 12, hors changement de prix, options et frais non chiffrés. Ce n’est pas un devis.","قد تخضع البيانات والمكالمات والأسعار لشروط. تكلفة 12 شهراً هي السعر الشهري المعلن مضروباً في 12، دون تغييرات الأسعار والخيارات والرسوم غير المحددة. وهي ليست عرض سعر.")}</p>
                </>}
        </div>
    </main>
}
