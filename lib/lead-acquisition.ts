// Keep attribution useful without recording a raw referrer, arbitrary UTM value or visitor identifier.
export function acquisitionChannel(referrer: string, query: string, siteOrigin: string) {
    const medium = new URLSearchParams(query).get('utm_medium')?.toLowerCase()
    if (medium === 'cpc' || medium === 'ppc' || medium === 'paid_search') return 'paid_search'
    if (medium === 'paid_social') return 'paid_social'
    if (!referrer) return 'direct_or_unknown'
    try {
        const { hostname, origin } = new URL(referrer)
        if (origin === siteOrigin) return 'internal'
        if (/^(www\.)?google\.(?:com|ma|fr|co\.uk)$/.test(hostname)) return 'google_organic'
        if (/^(www\.)?(?:bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(hostname)) return 'other_search'
        return 'referral'
    } catch { return 'direct_or_unknown' }
}

export function currentAcquisitionChannel() {
    return typeof window === 'undefined' ? 'direct_or_unknown' :
        acquisitionChannel(document.referrer, window.location.search, window.location.origin)
}
