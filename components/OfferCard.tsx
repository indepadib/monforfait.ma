"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUp, Wifi, Smartphone, Phone, MessageSquare, Briefcase, User, Star, GitCompare, Check } from 'lucide-react';
import { event } from '@/lib/analytics';
import { LeadModal } from './LeadModal';
import { useTranslation } from '@/lib/LocaleContext';
import { readCompareIds } from '@/lib/compare-selection';

export interface OfferProps {
    id?: string;
    operator_name: string;
    title: string;
    price_dh: number;
    setup_fee_dh?: number;
    // Internet specific
    download_speed?: number;
    upload_speed?: number;
    technology?: string;
    // Mobile specific
    mobile_data_gb?: number;
    voice_minutes?: number; // -1 = Unlimited
    sms_count?: number;
    // Common
    category: 'internet' | 'mobile';
    target_audience: 'individual' | 'professional';
    features?: any;
    is_sponsored?: boolean;
    highlight_badge?: string;
    source_url?: string;
    source_checked_at?: string;
    affiliate_link?: string;
}

export function OfferCard({ offer, onSelect, detailsHref }: { offer: OfferProps, onSelect?: () => void, detailsHref?: string }) {
    const { locale, t, isRtl } = useTranslation();
    const [isInComparison, setIsInComparison] = useState(false)
    const [showLeadModal,setShowLeadModal] = useState(false)

    useEffect(() => {
        // Check if this offer is in comparison
        const saved = localStorage.getItem('compare_offers')
        if (saved && offer.id) {
            const offers = readCompareIds(saved)
            setIsInComparison(offers.includes(offer.id))
        }

        // Listen for comparison updates
        const handleUpdate = () => {
            const saved = localStorage.getItem('compare_offers')
            if (saved && offer.id) {
                const offers = readCompareIds(saved)
                setIsInComparison(offers.includes(offer.id))
            } else {
                setIsInComparison(false)
            }
        }

        window.addEventListener('compare-updated', handleUpdate)
        return () => window.removeEventListener('compare-updated', handleUpdate)
    }, [offer.id])

    function toggleComparison(e: React.MouseEvent) {
        e.stopPropagation()
        if (!offer.id) return

        const saved = localStorage.getItem('compare_offers')
        const current = readCompareIds(saved)

        if (isInComparison) {
            // Remove from comparison
            const updated = current.filter((id: string) => id !== offer.id)
            localStorage.setItem('compare_offers', JSON.stringify(updated))
            setIsInComparison(false)
        } else {
            // Add to comparison
            if (current.length >= 3) {
                alert(t('card_max_compare_alert'))
                return
            }
            const updated = [...current, offer.id]
            localStorage.setItem('compare_offers', JSON.stringify(updated))
            setIsInComparison(true)

            event({
                action: 'add_to_compare',
                category: 'engagement',
                label: offer.title,
                value: offer.price_dh
            })
        }

        window.dispatchEvent(new Event('compare-updated'))
    }

    // Save to recently viewed on mount
    useEffect(() => {
        if (!offer.id) return

        const saved = localStorage.getItem('recently_viewed_offers')
        let current: OfferProps[] = saved ? JSON.parse(saved) : []

        // Remove existing if present (to bumping to top)
        current = current.filter(o => o.id !== offer.id)

        // Add to front
        current.unshift(offer)

        // Limit to 10
        if (current.length > 10) current = current.slice(0, 10)

        localStorage.setItem('recently_viewed_offers', JSON.stringify(current))
    }, [offer])

    const isOrange = offer.operator_name.toLowerCase().includes('orange');
    const isInwi = offer.operator_name.toLowerCase().includes('inwi');
    const isIam = offer.operator_name.toLowerCase().includes('maroc telecom') || offer.operator_name.toLowerCase().includes('iam');

    let borderColor = 'border-gray-200';
    if (isOrange) borderColor = 'hover:border-orange-500';
    if (isInwi) borderColor = 'hover:border-purple-500';
    if (isIam) borderColor = 'hover:border-blue-500';

    if (offer.is_sponsored) {
        borderColor = 'border-yellow-400 ring-1 ring-yellow-400';
    }

    const isPro = offer.target_audience === 'professional';

    return (
      <>
        <div className={`group border-2 border-transparent ${borderColor} rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 bg-white dark:bg-zinc-950 relative overflow-hidden ${isRtl ? 'text-right' : 'text-left'}`}>
            {/* Badges */}
            <div className={`absolute top-0 ${isRtl ? 'left-0' : 'right-0'} flex flex-col items-end`}>
                <div className={`text-white text-[10px] font-bold px-3 py-1 ${isRtl ? 'rounded-br-lg' : 'rounded-bl-lg'} uppercase tracking-wider
                ${isOrange ? 'bg-orange-500' : ''}
                ${isInwi ? 'bg-purple-600' : ''}
                ${isIam ? 'bg-blue-600' : ''}
                ${!isOrange && !isInwi && !isIam ? 'bg-zinc-800' : ''}
            `}>
                    {locale === 'ar' ? (isOrange ? 'أورنج' : isInwi ? 'إنوي' : isIam ? 'اتصالات المغرب' : offer.operator_name) : offer.operator_name}
                </div>
                {offer.highlight_badge && (
                    <div className={`bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-[10px] font-bold px-3 py-1 ${isRtl ? 'rounded-br-lg' : 'rounded-bl-lg'} shadow-md uppercase tracking-wider flex items-center gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <Star className="w-3 h-3 fill-white" /> {locale === 'ar' ? 'أفضل خيار' : offer.highlight_badge}
                    </div>
                )}
                {isPro && (
                    <div className={`bg-zinc-800 text-white text-[10px] font-bold px-3 py-1 ${isRtl ? 'rounded-br-lg' : 'rounded-bl-lg'} uppercase tracking-wider flex items-center gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                        <Briefcase className="w-3 h-3" /> PRO
                    </div>
                )}
            </div>

            <div className="flex flex-col mt-4">
                <h3 className={`text-lg font-bold mb-2 text-zinc-800 dark:text-zinc-100 line-clamp-2 min-h-[3.5rem] ${isRtl ? 'pl-8 pr-2' : 'pr-8 pl-2'}`}>{offer.title}</h3>

                <div className={`flex items-baseline ${(offer.setup_fee_dh ?? 0) > 0 ? 'mb-1' : 'mb-6'} ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className="text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight">{offer.price_dh}</span>
                    <span className={`text-sm font-medium text-zinc-500 ${isRtl ? 'mr-2' : 'ml-2'}`}>DH {isPro ? 'HT' : ''} / {t('card_per_month')}</span>
                </div>

                {(offer.setup_fee_dh ?? 0) > 0 && <p className="mb-5 text-sm text-zinc-600 dark:text-zinc-300">{locale === 'ar' ? 'رسوم التفعيل' : 'Mise en service'} : {offer.setup_fee_dh} DH</p>}
                {/* Dynamic Specs Grid based on Category */}
                <div className="grid grid-cols-2 gap-3 mb-4 bg-zinc-50 dark:bg-zinc-900/50 p-3 rounded-xl border border-zinc-100 dark:border-zinc-800/50">

                    {offer.category === 'internet' && (
                        <>
                            <div className="flex flex-col items-center justify-center text-center">
                                <div className={`flex items-center text-green-600 mb-1 gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                    <ArrowDown className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">{!offer.download_speed && offer.mobile_data_gb ? t('card_data') : locale === 'ar' ? 'سرعة التحميل' : 'Débit'}</span>
                                </div>
                                <span className="font-bold text-lg leading-none">{offer.download_speed ? offer.download_speed + ' Mbit/s' : offer.mobile_data_gb ? offer.mobile_data_gb + (locale === 'ar' ? ' جيجا' : ' Go') : locale === 'ar' ? 'غير محدد' : 'Non indiqué'}</span>
                            </div>
                            <div className="flex flex-col items-center justify-center text-center border-s border-zinc-200 dark:border-zinc-800 ps-3">
                                <div className={`flex items-center text-blue-600 mb-1 gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                    <Wifi className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">{t('card_techno')}</span>
                                </div>
                                <span className="font-bold text-lg leading-none">{offer.technology}</span>
                            </div>
                        </>
                    )}

                    {offer.category === 'mobile' && (
                        <>
                            <div className="flex flex-col items-center justify-center text-center">
                                <div className={`flex items-center text-green-600 mb-1 gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                    <Smartphone className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">{t('card_data')}</span>
                                </div>
                                <span className="font-bold text-lg leading-none">{offer.mobile_data_gb} <span className="text-xs font-normal text-zinc-400">{locale === 'ar' ? 'جيجا' : 'Go'}</span></span>
                            </div>
                            <div className="flex flex-col items-center justify-center text-center border-s border-zinc-200 dark:border-zinc-800 ps-3">
                                <div className={`flex items-center text-blue-600 mb-1 gap-1 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                    <Phone className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">{t('card_calls')}</span>
                                </div>
                                <span className="font-bold text-lg leading-none">
                                    {offer.voice_minutes === -1 ? t('card_unlimited') : typeof offer.voice_minutes === 'number' ? `${Math.floor(offer.voice_minutes / 60)}h${offer.voice_minutes % 60 ? String(offer.voice_minutes % 60).padStart(2,'0') : ''}` : '—'}
                                </span>
                            </div>
                        </>
                    )}
                </div>

                <div className="mt-auto space-y-2">
                    {detailsHref ? (
                        <Link href={detailsHref} aria-label={isRtl ? 'تفاصيل العرض: '+ offer.title : 'Voir le détail : '+ offer.title}
                            className="flex min-h-11 w-full items-center justify-center rounded-xl bg-blue-700 px-3 py-2 font-bold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                            {isRtl ? 'تفاصيل العرض' : 'Voir le détail'}
                        </Link>
                    ) : offer.affiliate_link ? (
                        <a
                            href={offer.affiliate_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`block text-center w-full py-3 px-4 rounded-xl font-bold text-white shadow-md transform transition-all group-hover:-translate-y-0.5
                                ${isOrange ? 'bg-orange-500 hover:bg-orange-600 shadow-orange-500/20' : ''}
                                ${isInwi ? 'bg-purple-600 hover:bg-purple-700 shadow-purple-600/20' : ''}
                                ${isIam ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20' : ''}
                                ${!isOrange && !isInwi && !isIam ? 'bg-zinc-900 hover:bg-zinc-800' : ''}
                            `}
                        >
                            {isPro ? t('card_pro_quote') : t('card_view_offer')}
                        </a>
                    ) : (
                        <button
                            onClick={() => onSelect ? onSelect() : setShowLeadModal(true)}
                            className={`w-full py-3 px-4 rounded-xl font-bold text-white shadow-md transform transition-all group-hover:-translate-y-0.5
                                ${isOrange ? 'bg-orange-500 hover:bg-orange-600 shadow-orange-500/20' : ''}
                                ${isInwi ? 'bg-purple-600 hover:bg-purple-700 shadow-purple-600/20' : ''}
                                ${isIam ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20' : ''}
                                ${!isOrange && !isInwi && !isIam ? 'bg-zinc-900 hover:bg-zinc-800' : ''}
                            `}
                        >
                            {isPro ? 'Demander un devis' : 'Demander une mise en relation'}
                        </button>
                    )}

                    {/* Compare Button */}
                    {offer.id && (
                        <button
                            type="button"
                            aria-pressed={isInComparison}
                            onClick={toggleComparison}
                            className={`w-full min-h-11 py-2.5 px-4 rounded-xl font-medium transition-all border-2 flex items-center justify-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}
                                ${isInComparison
                                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-600 text-blue-600 dark:text-blue-400'
                                    : 'bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-blue-600 hover:text-blue-600'
                                }
                            `}
                        >
                            {isInComparison ? (
                                <>
                                    <Check className="w-4 h-4" />
                                    <span>{t('card_added_compare')}</span>
                                </>
                            ) : (
                                <>
                                    <GitCompare className="w-4 h-4" />
                                    <span>{t('card_compare')}</span>
                                </>
                            )}
                        </button>
                    )}
                </div>
            </div>
            {offer.source_url && <div className="mt-3 text-xs text-zinc-600 dark:text-zinc-400"><a href={offer.source_url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Source officielle</a>{offer.source_checked_at && <> · <time dateTime={offer.source_checked_at.slice(0,10)}>{new Date(offer.source_checked_at).toLocaleDateString('fr-MA',{timeZone:'UTC'})}</time></>}</div>}
        </div>
        {showLeadModal && <LeadModal offer={offer} onClose={() => setShowLeadModal(false)} />}
      </>
    );
}
