"use client"

import { useState, useEffect, Suspense } from 'react'
import { Navigation } from '@/components/Navigation'
import { HeroQuickFilter } from '@/components/HeroQuickFilter'
import { OfferCard, OfferProps } from '@/components/OfferCard'
import Link from 'next/link'
import {compareOffers,positiveFilter} from '@/lib/compare-offers'
import { Filter, Search, ArrowUpDown, ChevronDown } from 'lucide-react'
import { useTranslation } from '@/lib/LocaleContext'
import { useSearchParams } from 'next/navigation'


type OfferPageProps={initialOffers:OfferProps[],unavailable:boolean}
function OffersContent({initialOffers:offers,unavailable}:OfferPageProps) {
    const { locale, t, isRtl } = useTranslation()
    const searchParams = useSearchParams()

    const rawCategory = searchParams.get('category') || searchParams.get('type') || 'all'
    const initialCategory = rawCategory === 'mobile' ? 'mobile' :
      ['fibre','adsl','box','internet','ftth','4g','5g'].includes(rawCategory.toLowerCase()) ? 'internet' : 'all'
    const initialSort = ['price_asc','price_desc','data_desc','speed_desc'].includes(searchParams.get('sort')||'') ? searchParams.get('sort')! : 'price_asc'

    const [category, setCategory] = useState(initialCategory)
    const [sort, setSort] = useState(initialSort)
    const [showMobileFilters, setShowMobileFilters] = useState(false)
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q')||'')
    const [budget,setBudget] = useState(positiveFilter(searchParams.get('budget')))
    const [operator,setOperator] = useState((searchParams.get('operator')||'').slice(0,60))
    const [dataMin,setDataMin] = useState(positiveFilter(searchParams.get('dataMin')))
    const [tech,setTech] = useState(['fibre','adsl','box'].includes(searchParams.get('tech')||'')?searchParams.get('tech')!:'')
    const operators = [...new Set(offers.map(o=>o.operator_name))].sort()

    useEffect(() => {
        const params = new URLSearchParams()
        if (category !== 'all') params.set('category', category)
        if (sort !== 'price_asc') params.set('sort', sort)
        if (searchQuery.trim()) params.set('q',searchQuery.trim())
        if(budget!==null)params.set('budget',String(budget))
        if(operator)params.set('operator',operator)
        if(category==='internet'&&tech)params.set('tech',tech)
        if(category==='mobile'&&dataMin!==null)params.set('dataMin',String(dataMin))

        const newPath = `/offers${params.toString() ? `?${params.toString()}` : ''}${window.location.hash}`
        if(window.location.pathname+window.location.search+window.location.hash!==newPath)window.history.replaceState(null,'',newPath)
    }, [category, sort, searchQuery, budget, operator, dataMin, tech])

    const filteredOffers = compareOffers(offers,{category,search:searchQuery,operator,budget,dataMin:category==='mobile'?dataMin:null,sort,tech:category==='internet'?tech:undefined})

    return (
        <div className={`min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans ${isRtl ? 'text-right' : 'text-left'}`}>
            <Navigation />

            {/* Header & Quick Filter */}
            <div className="bg-[#0A0F1C] pt-24 pb-6 md:pt-32 md:pb-16 relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]"></div>
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="text-center md:mb-12">
                        <h1 className="text-3xl md:text-5xl font-black text-white mb-2 md:mb-4">
                            {t('offers_title_all')}
                        </h1>
                        <p className="text-base md:text-xl text-zinc-400">
                            {t('offers_subtitle')}
                        </p>
                    </div>

                    <div className="hidden md:block max-w-4xl mx-auto">
                        <HeroQuickFilter onFilter={(filters) => {
                            if (filters.category) setCategory(filters.category)
                            setBudget(positiveFilter(filters.maxPrice))
                            setTech(filters.tech||'')
                        }} />
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-4 md:py-12">
                <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
                    <div className="flex flex-wrap items-center gap-2 lg:hidden" aria-label={isRtl?'خيارات المقارنة':'Options de comparaison'}>
                        {[{id:'mobile',label:isRtl?'الهاتف المحمول':'Mobile'},{id:'internet',label:isRtl?'الإنترنت':'Internet'}].map(tab => (
                            <button type="button" key={tab.id} aria-pressed={category===tab.id} onClick={()=>{setCategory(tab.id);setTech('')}}
                              className={`min-h-11 rounded-lg border px-3 text-sm font-semibold ${category===tab.id?'bg-blue-700 text-white':'bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white'}`}>{tab.label}</button>
                        ))}
                        <button type="button" aria-expanded={showMobileFilters} aria-controls="filtres-offres" onClick={()=>setShowMobileFilters(v=>!v)}
                          className="min-h-11 rounded-lg border px-3 text-sm font-semibold">{t('offers_filters')}</button>
                    </div>
                    {/* Sidebar Filters */}
                    <div id="filtres-offres" className={`${showMobileFilters?'block':'hidden'} lg:block w-full lg:w-64 shrink-0`}>
                        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 sticky top-24">
                            <div className={`flex items-center gap-2 mb-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                <Filter className="w-5 h-5 text-blue-600" />
                                <h2 className="font-bold text-lg text-zinc-900 dark:text-white">{t('offers_filters')}</h2>
                            </div>

                            {/* Search */}
                            <div className="mb-6 relative">
                                <Search className={`absolute top-3 ${isRtl ? 'right-3' : 'left-3'} w-4 h-4 text-zinc-400`} />
                                <input
                                    type="text"
                                    placeholder={t('offers_search_placeholder')}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className={`w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl py-2 ${isRtl ? 'pr-10 pl-3' : 'pl-10 pr-3'} text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                />
                            </div>

                            <div className="mb-6 grid gap-3 text-sm">
                                <label className="grid gap-1 font-semibold">{isRtl?'شركة الاتصال':'Opérateur'}
                                    <select value={operator} onChange={e=>setOperator(e.target.value)} className="w-full rounded-lg border p-2 bg-transparent">
                                        <option value="">{isRtl?'جميع الشركات':'Tous les opérateurs'}</option>
                                        {operators.map(name=><option key={name} value={name}>{name}</option>)}
                                    </select>
                                </label>
                                <label className="grid gap-1 font-semibold">{isRtl?'الميزانية القصوى (درهم)':'Budget maximal affiché (DH)'}
                                    <input type="number" min="1" max="10000" value={budget??''} onChange={e=>setBudget(positiveFilter(e.target.value))} className="w-full rounded-lg border p-2 bg-transparent"/>
                                </label>
                                {category==='internet'&&<label className="grid gap-1 font-semibold">{isRtl?'التقنية':'Technologie'}
                                    <select value={tech} onChange={e=>setTech(e.target.value)} className="w-full rounded-lg border p-2 bg-transparent">
                                        <option value="">{isRtl?'كل التقنيات':'Toutes les technologies'}</option><option value="fibre">Fibre</option><option value="adsl">ADSL</option><option value="box">Box 4G / 5G</option>
                                    </select>
                                </label>}
                                {category==='mobile'&&<label className="grid gap-1 font-semibold">{isRtl?'الحد الأدنى للإنترنت (GB)':'Data minimale (Go)'}
                                    <input type="number" min="1" max="10000" value={dataMin??''} onChange={e=>setDataMin(positiveFilter(e.target.value))} className="w-full rounded-lg border p-2 bg-transparent"/>
                                </label>}
                            </div>
                            {/* Categories */}
                            <div className="mb-6">
                                <h3 className={`text-sm font-bold text-zinc-500 mb-3 uppercase tracking-wider ${isRtl ? 'text-right' : 'text-left'}`}>
                                    {t('offers_category')}
                                </h3>
                                <div className="space-y-2">
                                    {[
                                        { id: 'all', label: t('offers_all') },
                                        { id: 'mobile', label: t('offers_mobile_only') },
                                        { id: 'internet', label: t('offers_internet_only') }
                                    ].map(cat => (
                                        <button
                                            key={cat.id}
                                            onClick={() => {setCategory(cat.id);setTech('')}}
                                            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${category === cat.id
                                                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold'
                                                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                                                } ${isRtl ? 'flex-row-reverse' : ''}`}
                                        >
                                            <span>{cat.label}</span>
                                            {category === cat.id && <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Results Area */}
                    <div className="flex-1">
                        {/* Results Header */}
                        <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 ${isRtl ? 'sm:flex-row-reverse' : ''}`}>
                            <div className="text-zinc-600 dark:text-zinc-400">
                                {!unavailable && t('offers_results_count').replace('{count}', filteredOffers.length.toString())}
                            </div>

                            <div className={`flex items-center gap-2 ${isRtl ? 'flex-row-reverse' : ''}`}>
                                <ArrowUpDown className="w-4 h-4 text-zinc-400" />
                                <select
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                    className={`bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer ${isRtl ? 'pr-4 pl-8' : 'pl-4 pr-8'}`}
                                >
                                    <option value="recommended">{t('offers_sort_recommended')}</option>
                                    <option value="price_asc">{t('offers_sort_price_asc')}</option>
                                    <option value="price_desc">{t('offers_sort_price_desc')}</option>
                                    <option value="data_desc">{t('offers_sort_data_desc')}</option>
                                    <option value="speed_desc">{t('offers_sort_speed_desc')}</option>
                                </select>
                            </div>
                        </div>

                        <p className="mb-5 text-sm text-zinc-500 dark:text-zinc-400">Tarifs affichés selon les sources et dates de vérification de chaque offre. Les prix et les conditions de raccordement doivent être confirmés auprès de l’opérateur.</p>
                        {/* Loading / Grid */}
                        {unavailable ? (
                            <p role="alert" className="rounded-2xl border p-5">Les tarifs publics sont momentanément indisponibles. Consultez les pages des opérateurs.</p>
                        ) : filteredOffers.length === 0 ? (
                            <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                                <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-400">
                                    <Search className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">{t('offers_no_results')}</h3>
                                <p className="text-zinc-500 mb-6">{t('offers_adjust_filters')}</p>
                                <button
                                    onClick={() => { setCategory('all'); setSearchQuery(''); setOperator(''); setBudget(null); setDataMin(null); setTech(''); }}
                                    className="text-blue-600 font-bold hover:underline"
                                >
                                    {t('offers_reset_filters')}
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredOffers.map(offer => (
                                    <div key={offer.id}><OfferCard offer={offer} /><Link className="mt-2 inline-block text-blue-600 underline" href={`/offres/${offer.id}`}>Fiche complète : {offer.title}</Link></div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export function OffersClient(props:OfferPageProps) {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        }>
            <OffersContent {...props} />
        </Suspense>
    )
}
