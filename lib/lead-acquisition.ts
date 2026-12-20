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

const originKey = 'monforfait_session_origin'
const channelNames: Record<string,string> = {
    google_organic:'Recherche Google', other_search:'Autre moteur', paid_search:'Recherche payante',
    paid_social:'Réseau social payant', referral:'Lien externe', direct_or_unknown:'Direct ou inconnu',
    internal:'Navigation interne', not_measured:'Non mesuré',
}
export function acquisitionLabel(channel?: string) {
    return channel && Object.hasOwn(channelNames,channel) ? channelNames[channel] : channelNames.not_measured
}

export function landingGroup(path: string) {
    if (path === '/') return 'accueil'
    if (path.startsWith('/blog/')) return 'guide'
    if (path.startsWith('/offres/')) return 'fiche_offre'
    if (path.startsWith('/operateurs/')) return 'operateur'
    if (path === '/eligibilite') return 'eligibilite'
    if (path === '/quiz') return 'quiz'
    if (['/offers','/compare','/fibre-optique-maroc','/box-5g-maroc','/forfait-mobile-pas-cher'].includes(path)) return 'comparatif'
    return 'autre'
}

export function sessionAcquisition(){
    const unknown = {lead_source:'not_measured',landing_group:'non_mesure'}
    if (typeof window === 'undefined') return unknown
    try {
        if (localStorage.getItem('monforfait_cookie_consent') !== 'accepted') {
            sessionStorage.removeItem(originKey)
            return unknown
        }
        const raw=sessionStorage.getItem(originKey)
        if(raw){
            const [channel,group]=raw.split('|')
            if(Object.hasOwn(channelNames,channel) && ['accueil','guide','fiche_offre','operateur','eligibilite','quiz','comparatif','autre'].includes(group))
                return {lead_source:channel,landing_group:group}
        }
        const channel=currentAcquisitionChannel()
        const group=landingGroup(window.location.pathname)
        sessionStorage.setItem(originKey,channel+'|'+group)
        return {lead_source:channel,landing_group:group}
    }catch{return unknown}
}
