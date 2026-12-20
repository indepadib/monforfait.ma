'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { event } from '@/lib/analytics'
import { useTranslation } from '@/lib/LocaleContext'
import { readCompareIds } from '@/lib/compare-selection'

export function CompareBar() {
    const { t, isRtl } = useTranslation()
    const [selected, setSelected] = useState<string[]>([])
    const pathname = usePathname()
    const router = useRouter()
    useEffect(() => {
        const sync = () => setSelected(readCompareIds(localStorage.getItem('compare_offers')))
        sync()
        window.addEventListener('storage', sync)
        window.addEventListener('compare-updated', sync)
        return () => {
            window.removeEventListener('storage', sync)
            window.removeEventListener('compare-updated', sync)
        }
    }, [])

    if (!selected.length) return null
    const openComparison = () => {
        const backToOffers = pathname === '/offers' ? pathname + window.location.search : '/offers'
        event({action:'compare_started',category:'engagement',label:'offer selection',value:selected.length})
        router.push('/compare?' + new URLSearchParams({ids: selected.join(','), retour: backToOffers}))
    }

    return <aside aria-label={isRtl ? 'العروض المختارة للمقارنة' : 'Sélection à comparer'} dir={isRtl ? 'rtl' : 'ltr'}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-300 bg-white shadow-xl dark:border-zinc-700 dark:bg-zinc-900 [padding-bottom:env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-5">
            <div role="status" className="min-w-0 text-sm font-bold text-zinc-900 dark:text-white">
                {t('compbar_selected').replace('{count}', String(selected.length))}
                {selected.length === 1 && <span className="block text-xs font-normal text-zinc-600 dark:text-zinc-300">{isRtl ? 'أضف عرضاً آخر' : 'Ajoutez une autre offre'}</span>}
            </div>
            <div className="flex items-center gap-2">
                <button type="button" className="min-h-11 rounded-lg px-2 text-sm underline focus-visible:outline-2"
                    onClick={() => { localStorage.removeItem('compare_offers'); window.dispatchEvent(new Event('compare-updated')) }}>
                    {t('compbar_clear')}
                </button>
                {selected.length >= 2 ? <button type="button" onClick={openComparison}
                    className="inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-3 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2">
                    {isRtl ? 'قارن العروض' : 'Comparer les offres'}
                </button> : <button disabled className="min-h-11 rounded-lg bg-zinc-200 px-3 text-sm font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {isRtl ? 'مقارنة' : 'Comparer'}
                </button>}
            </div>
        </div>
    </aside>
}
