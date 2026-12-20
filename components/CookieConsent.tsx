'use client'
import {useEffect,useState} from 'react'
import {Cookie} from 'lucide-react'
import Link from 'next/link'
import {useTranslation} from '@/lib/LocaleContext'

export function CookieConsent(){
 const {isRtl}=useTranslation()
 const tr=(fr:string,ar:string)=>isRtl?ar:fr
 const [show,setShow]=useState(false)
 useEffect(()=>{
  const previous=window.localStorage.getItem('monforfait_cookie_consent')
  if(previous!=='accepted'&&previous!=='refused')setShow(true)
  const open=()=>setShow(true)
  window.addEventListener('monforfait:open-cookie-settings',open)
  return()=>window.removeEventListener('monforfait:open-cookie-settings',open)
 },[])
 function choose(value:'accepted'|'refused'){
  const before=window.localStorage.getItem('monforfait_cookie_consent')
  window.localStorage.setItem('monforfait_cookie_consent',value)
  window.dispatchEvent(new Event('monforfait:analytics-consent-changed'))
  setShow(false)
  if(before==='accepted'&&value==='refused')window.location.reload()
 }
 if(!show)return null
 return <aside aria-label={tr("Préférences de confidentialité","إعدادات الخصوصية")} className={`fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-6 ${isRtl?'left-3':'right-3'} z-[95] w-[calc(100%-1.5rem)] sm:max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-4 shadow-2xl`} dir={isRtl?'rtl':'ltr'}>
  <div className="flex items-center gap-3"><Cookie className="w-5 h-5 text-blue-600"/><h2 className="font-bold text-base text-zinc-900 dark:text-white">{tr("Vos choix de confidentialité","خيارات الخصوصية")}</h2></div>
  <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-2 leading-snug">{tr("Les cookies de mesure d’audience et de publicité sont facultatifs. Comparez les offres même en les refusant.","ملفات تعريف الارتباط الخاصة بالإحصاءات والإعلانات اختيارية. يمكنك مقارنة العروض حتى عند رفضها.")}</p>
  <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-300"><Link href="/legal/privacy" className="underline">{tr("En savoir plus","المزيد عن الخصوصية")}</Link> · {tr("Choix modifiable en bas de page.","يمكنك تغيير اختيارك أسفل الصفحة.")}</p>
  <div className="mt-3 grid grid-cols-2 gap-3">
   <button type="button" onClick={()=>choose('refused')} className="min-h-11 rounded-xl border border-zinc-500 px-2 py-2 text-sm font-semibold text-zinc-900 dark:text-white">{tr("Tout refuser","رفض الكل")}</button>
   <button type="button" onClick={()=>choose('accepted')} className="min-h-11 rounded-xl border border-zinc-500 px-2 py-2 text-sm font-semibold text-zinc-900 dark:text-white">{tr("Tout accepter","قبول الكل")}</button>
  </div>
 </aside>
}
