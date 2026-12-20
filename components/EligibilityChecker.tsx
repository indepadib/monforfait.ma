"use client";

import { trackEvent } from '@/lib/analytics';
import { captureLead } from '@/lib/leadGateway'
import { PrivateReceipt } from '@/components/PrivateReceipt'
import { LeadShareConsent } from '@/components/LeadShareConsent'
import React, { useState, useEffect } from 'react';
import { Wifi, Home, MapPin, Phone, User, CheckCircle2, ChevronRight, Activity, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { AddressMapPicker } from '@/components/AddressMapPicker';
import { useTranslation } from '@/lib/LocaleContext';

type Step = 'NEED' | 'REASON' | 'LOCATION' | 'CONTACT' | 'SCANNING' | 'RESULT';

function trackFunnel(stage: 'start' | 'location_confirmed' | 'submit_error' | 'submitted' | 'duplicate', quickFibre: boolean) {
    // Analytics must never interrupt the form; do not send address, phone or account data.
    try { trackEvent('eligibility_' + stage, { entry: quickFibre ? 'fibre_express' : 'guided' }); } catch {}
}

export function EligibilityChecker({ quickFibre = false }: { quickFibre?: boolean } = {}) {
    const { locale, t, isRtl } = useTranslation();
    const [step, setStep] = useState<Step>(quickFibre ? 'LOCATION' : 'NEED');
    const [need, setNeed] = useState(quickFibre ? 'Fibre Optique' : '');
    const [address, setAddress] = useState('');
    const [useMap, setUseMap] = useState(false);
    const [lat, setLat] = useState<number | null>(null);
    const [lon, setLon] = useState<number | null>(null);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [reasonCode, setReasonCode] = useState('');
    const [reason, setReason] = useState('');
    const [city, setCity] = useState('');
    const [timing, setTiming] = useState('checking');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [receipt, setReceipt] = useState<string|null>(null);
    const [alreadySubmitted, setAlreadySubmitted] = useState(false);
  const [consentVoice, setConsentVoice] = useState(false)
  const [consentShare, setConsentShare] = useState(false);
    const [comment, setComment] = useState('');
  const [submitError,setSubmitError] = useState('');


    useEffect(() => {
        if (quickFibre) trackFunnel('start', true);
    }, [quickFibre]);

    const handleNeedSelection = (selectedNeed: string) => {
        if (!quickFibre) trackFunnel('start', false);
        setNeed(selectedNeed);
        setStep('REASON');
    };

    const handleReasonSelection = (selectedReason: string, code: string) => {
        setReason(selectedReason);
        setReasonCode(code);
        setStep('LOCATION');
    };

    const handleLocationSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (address.trim().length > 3 && city.trim().length > 1) {
            trackFunnel('location_confirmed', quickFibre);
            setStep('CONTACT');
        }
    };

    const handleContactSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (name && phone.length >= 10) {
            setIsSubmitting(true);
            
            setSubmitError('');
            let duplicate = false;
            try {
              const result = await captureLead({
                user_name:name,user_phone:phone,address,city:city||'',
                status:'new',consent_to_share:consentShare,consent_voice:consentVoice,
                needs_details:{source:'eligibility_v3',need,reason,reason_code:reasonCode,installation_timing:timing,comment,lat,lon}
              });
              duplicate = result.duplicate;
              setAlreadySubmitted(duplicate);
              setReceipt(duplicate ? null : result.tracking_token);
            } catch (err) {
              trackFunnel('submit_error', quickFibre);
              setSubmitError(err instanceof Error ? err.message : 'Enregistrement impossible');
              setStep('CONTACT');
              setIsSubmitting(false);
              return;
            }

            setIsSubmitting(false);
            trackFunnel(duplicate ? 'duplicate' : 'submitted', quickFibre);
            setStep('RESULT');
        }
    };

    return (
        <div className={`bg-white dark:bg-zinc-900 rounded-3xl p-6 md:p-8 shadow-2xl border border-zinc-200 dark:border-zinc-800 max-w-2xl mx-auto relative overflow-hidden ${isRtl ? 'text-right' : 'text-left'}`}>
            {/* Progress Bar */}
            {step !== 'SCANNING' && step !== 'RESULT' && (
                <div className={`flex gap-2 mb-8 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <div className={`h-2 flex-1 rounded-full ${['NEED', 'REASON', 'LOCATION', 'CONTACT'].includes(step) ? 'bg-blue-600' : 'bg-zinc-100 dark:bg-zinc-800'}`}></div>
                    <div className={`h-2 flex-1 rounded-full ${['REASON', 'LOCATION', 'CONTACT'].includes(step) ? 'bg-blue-600' : 'bg-zinc-100 dark:bg-zinc-800'}`}></div>
                    <div className={`h-2 flex-1 rounded-full ${['LOCATION', 'CONTACT'].includes(step) ? 'bg-blue-600' : 'bg-zinc-100 dark:bg-zinc-800'}`}></div>
                    <div className={`h-2 flex-1 rounded-full ${['CONTACT'].includes(step) ? 'bg-blue-600' : 'bg-zinc-100 dark:bg-zinc-800'}`}></div>
                </div>
            )}

            {step === 'NEED' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-white mb-2">{t('elig_title')}</h3>
                        <p className="text-zinc-500 dark:text-zinc-400">{t('elig_subtitle')}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button onClick={() => handleNeedSelection('Fibre Optique')} className={`p-4 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group ${isRtl ? 'text-right' : 'text-left'}`}>
                            <Wifi className="w-8 h-8 text-blue-600 mb-3 group-hover:scale-110 transition-transform" />
                            <div className="font-bold text-zinc-900 dark:text-white">{t('elig_need_fibre_title')}</div>
                            <div className="text-sm text-zinc-500">{t('elig_need_fibre_desc')}</div>
                        </button>
                        <button onClick={() => handleNeedSelection('ADSL')} className={`p-4 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group ${isRtl ? 'text-right' : 'text-left'}`}>
                            <Home className="w-8 h-8 text-orange-500 mb-3 group-hover:scale-110 transition-transform" />
                            <div className="font-bold text-zinc-900 dark:text-white">{t('elig_need_adsl_title')}</div>
                            <div className="text-sm text-zinc-500">{t('elig_need_adsl_desc')}</div>
                        </button>
                        <button onClick={() => handleNeedSelection('Box 4G/5G')} className={`p-4 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group ${isRtl ? 'text-right' : 'text-left'}`}>
                            <Activity className="w-8 h-8 text-purple-500 mb-3 group-hover:scale-110 transition-transform" />
                            <div className="font-bold text-zinc-900 dark:text-white">{t('elig_need_box_title')}</div>
                            <div className="text-sm text-zinc-500">{t('elig_need_box_desc')}</div>
                        </button>
                        <button onClick={() => handleNeedSelection('Forfait Mobile')} className={`p-4 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group ${isRtl ? 'text-right' : 'text-left'}`}>
                            <Phone className="w-8 h-8 text-green-500 mb-3 group-hover:scale-110 transition-transform" />
                            <div className="font-bold text-zinc-900 dark:text-white">{t('elig_need_mobile_title')}</div>
                            <div className="text-sm text-zinc-500">{t('elig_need_mobile_desc')}</div>
                        </button>
                    </div>
                </div>
            )}

            {step === 'REASON' && (
                <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                    <button onClick={() => setStep('NEED')} className="text-sm text-zinc-500 mb-4 hover:text-zinc-900 dark:hover:text-white">
                        {isRtl ? 'رجوع ←' : '← Retour'}
                    </button>
                    <div className="text-center mb-8">
                        <h3 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-white mb-2">{t('elig_reason_title')}</h3>
                        <p className="text-zinc-500 dark:text-zinc-400">{t('elig_reason_desc')}</p>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                        {[
                            { id: 'moving', label: t('elig_reason_moving'), icon: Home, color: 'text-blue-500' },
                            { id: 'better_price', label: t('elig_reason_cheaper'), icon: ShieldCheck, color: 'text-green-500' },
                            { id: 'better_speed', label: t('elig_reason_faster'), icon: Activity, color: 'text-orange-500' },
                            { id: 'new_line', label: t('elig_reason_new'), icon: Zap, color: 'text-yellow-500' }
                        ].map((item) => (
                            <button 
                                key={item.id}
                                onClick={() => handleReasonSelection(item.label, item.id)}
                                className={`flex items-center gap-4 p-4 rounded-xl border-2 border-zinc-200 dark:border-zinc-800 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}
                            >
                                <item.icon className={`w-6 h-6 ${item.color} group-hover:scale-110 transition-transform`} />
                                <span className="font-bold text-zinc-900 dark:text-white">{item.label}</span>
                                <ChevronRight className={`w-5 h-5 ${isRtl ? 'mr-auto rotate-180' : 'ml-auto'} text-zinc-300 group-hover:text-blue-500 transition-colors`} />
                            </button>
                        ))}
                    </div>
                </div>
            )}


            {step === 'LOCATION' && (
                <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                    <button onClick={() => setStep('REASON')} className="text-sm text-zinc-500 mb-4 hover:text-zinc-900 dark:hover:text-white">
                        {isRtl ? 'رجوع ←' : '← Retour'}
                    </button>
                    <div className="mb-6">
                        <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-2">{t('elig_loc_title')}</h3>
                        <p className="text-zinc-500 dark:text-zinc-400 text-sm">{t('elig_loc_desc')}</p>
                    </div>
                    <form onSubmit={handleLocationSubmit} className="space-y-4">
                        <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-200">
                            {isRtl ? 'عنوان التركيب *' : 'Adresse de raccordement *'}
                            <input type="text" required minLength={4} autoComplete="street-address" value={address}
                              onChange={e => { setAddress(e.target.value); setLat(null); setLon(null); }}
                              placeholder={isRtl ? 'الشارع والرقم' : 'Rue et numéro'} className="mt-2 w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3"/>
                        </label>
                        {quickFibre && <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-200">
                            {isRtl ? 'السبب (اختياري)' : 'Votre raison (facultatif)'}
                            <select value={reasonCode} onChange={e => { setReasonCode(e.target.value); setReason(e.target.selectedOptions[0]?.value ? e.target.selectedOptions[0].text : ''); }}
                              className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-950">
                                <option value="">{isRtl ? 'لم أحدد بعد' : 'Je ne précise pas'}</option>
                                <option value="new_line">{t('elig_reason_new')}</option>
                                <option value="moving">{t('elig_reason_moving')}</option>
                                <option value="better_price">{t('elig_reason_cheaper')}</option>
                                <option value="better_speed">{t('elig_reason_faster')}</option>
                            </select>
                        </label>}
                        <button type="button" onClick={() => setUseMap(v => !v)} aria-expanded={useMap}
                            className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline dark:text-blue-300">
                            <MapPin aria-hidden="true" className="h-4 w-4"/>
                            {isRtl ? (useMap ? 'إخفاء الخريطة' : 'تحديد على الخريطة (اختياري)') : (useMap ? 'Masquer la carte' : 'Préciser sur la carte (facultatif)')}
                        </button>
                        {useMap && <AddressMapPicker
                            onChange={({ address: addr, lat: la, lon: lo }) => {
                                setAddress(addr);
                                setLat(la);
                                setLon(lo);
                            }}
                        />}
                        <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-200">
                            {isRtl ? 'المدينة أو الجماعة *' : 'Ville / commune *'}
                            <input type="text" required minLength={2} value={city} onChange={e=>setCity(e.target.value)}
                              placeholder="Casablanca, Rabat, Tanger…" className="mt-2 w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3"/>
                        </label>
                        <button
                            type="submit"
                            disabled={!address || !city.trim()}
                            className={`w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 ${isRtl ? 'flex-row-reverse' : ''}`}
                        >
                            {t('elig_loc_btn')} <ChevronRight className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
                        </button>
                    </form>
                </div>
            )}

            {step === 'CONTACT' && (
                <div className="animate-in fade-in slide-in-from-right-8 duration-500">
                    <button onClick={() => setStep('LOCATION')} className="text-sm text-zinc-500 mb-4 hover:text-zinc-900 dark:hover:text-white">
                        {isRtl ? 'رجوع ←' : '← Retour'}
                    </button>
                    <div className="mb-6">
                        <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-2">{t('elig_contact_title')}</h3>
                        <p className="text-zinc-500 dark:text-zinc-400">{t('elig_contact_desc')}</p>
                    </div>
                    <div className={`bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 p-3 rounded-lg text-sm mb-6 flex gap-2 items-start ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                        <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <p>{t('elig_contact_secure')}</p>
                    </div>
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="elig-contact-name" className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1">{t('promo_step2_name')}</label>
                            <div className="relative">
                                <User className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400`} />
                                <input
                                    id="elig-contact-name"
                                    type="text"
                                    autoComplete="name"
                                    value={name}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                                    placeholder={t('elig_contact_name_placeholder')}
                                    className={`w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 ${isRtl ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'} focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white`}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="elig-contact-phone" className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1">{t('promo_step2_phone')}</label>
                            <div className="relative">
                                <Phone className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400`} />
                                <input
                                    id="elig-contact-phone"
                                    type="tel"
                                    autoComplete="tel"
                                    value={phone}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                                    placeholder={t('elig_contact_phone_placeholder')}
                                    className={`w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 ${isRtl ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'} focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white`}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1">{t('elig_contact_delay')}</label>
                            <select 
                                value={timing}
                                onChange={(e) => setTiming(e.target.value)}
                                className={`w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white font-bold ${isRtl ? 'text-right' : ''}`}
                            >
                                <option value="asap">{t('elig_delay_asap')}</option>
                                <option value="1_month">{t('elig_delay_1month')}</option>
                                <option value="checking">{t('elig_delay_checking')}</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-1">{t('elig_contact_comment')}</label>
                            <textarea
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder={t('elig_contact_comment_placeholder')}
                                className={`w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white min-h-[80px] ${isRtl ? 'text-right' : ''}`}
                            />
                        </div>

                        <LeadShareConsent checked={consentShare} onChange={setConsentShare} />
                        <button type="submit" disabled={isSubmitting} className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-blue-600/30 ${isRtl ? 'flex-row-reverse' : ''}`}>
                            {isSubmitting ? 'Enregistrement…' : t('elig_contact_btn')} <ArrowRight className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
                        </button>
                    
{submitError && <p role="alert" className="text-red-600 text-sm">{submitError}</p>}

</form>
                </div>
            )}

            {step === 'RESULT' && (
                <div className="py-8 text-center animate-in zoom-in duration-500">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-black text-zinc-900 dark:text-white mb-4">{alreadySubmitted ? (isRtl ? 'تم استلام طلب حديث بالفعل' : 'Une demande récente existe déjà') : (isRtl ? 'تم تسجيل طلبك' : 'Votre demande est enregistrée')}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-md mx-auto">
                        {locale === 'ar' ? 'سيتم تأكيد توفر الخدمة من طرف الشريك بعد التحقق من العنوان.' : 'La disponibilité de la fibre doit encore être vérifiée par un opérateur à votre adresse.'}
                    </p>
                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-900/30 rounded-2xl p-6 mb-8 text-left">
                        <h4 className={`font-bold text-blue-800 dark:text-blue-400 mb-2 flex items-center gap-2 ${isRtl ? 'flex-row-reverse text-right' : ''}`}>
                             {locale === 'ar' ? 'الخطوة القادمة' : 'Prochaine étape'}
                        </h4>
                        <p className={`text-sm text-blue-700/80 dark:text-blue-300/80 italic ${isRtl ? 'text-right' : 'text-left'}`}>
                            {locale === 'ar' ? 'قد يتواصل معك شريك مختص من أجل تأكيد التغطية والعرض.' : 'Un partenaire pourra vous recontacter pour vérifier la couverture et proposer une offre adaptée. Aucun raccordement n’est confirmé à ce stade.'}
                        </p>
                    </div>
                    {receipt ? <PrivateReceipt reference={receipt} /> : <p className="mb-5 text-sm text-zinc-600 dark:text-zinc-300">{alreadySubmitted ? (isRtl ? 'لم يُنشأ طلب جديد. استخدم مرجع طلبك السابق.' : 'Aucun nouveau dossier n’a été créé. Utilisez la référence de votre demande précédente.') : (isRtl ? 'مرجع التتبّع غير متاح الآن.' : 'La référence de suivi n’est pas disponible. Vous pouvez demander de l’aide.')}</p>}
                    <a href={receipt || alreadySubmitted ? '/suivi' : '/contact'} className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-black px-5 py-3 font-bold text-white dark:bg-white dark:text-black">
                        {receipt ? (isRtl ? 'تتبّع طلبي' : 'Suivre ma demande') : alreadySubmitted ? (isRtl ? 'تتبّع طلب سابق' : 'Suivre une demande précédente') : (isRtl ? 'طلب المساعدة' : 'Demander de l’aide')}
                    </a>
                </div>
            )}
        </div>
    );
}
