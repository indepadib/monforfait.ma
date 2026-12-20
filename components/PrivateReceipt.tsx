'use client'
import {useState} from 'react'
import {useTranslation} from '@/lib/LocaleContext'

export function PrivateReceipt({reference}:{reference:string}){
 const {isRtl:ar}=useTranslation()
 const [message,setMessage]=useState('')
 async function copy(){
  try{
   await navigator.clipboard.writeText(reference)
   setMessage(ar?'تم نسخ المرجع.':'Référence copiée.')
  }catch{
   setMessage(ar?'يمكنك تحديد المرجع ونسخه يدوياً.':'Sélectionnez la référence pour la copier manuellement.')
  }
 }
 return <div className="mb-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-zinc-900 dark:border-blue-900 dark:bg-blue-950/30 dark:text-white">
  <p className="font-bold">{ar?'مرجع التتبّع الخاص':'Référence privée de suivi'}</p>
  <p className="mt-2 text-xs">{ar?'احتفظ بها للتتبّع من جهاز آخر. لا تشاركها.':'Conservez-la pour suivre la demande depuis un autre appareil. Ne la partagez pas.'}</p>
  <p className="mt-2 select-all break-all font-mono" dir="ltr">{reference}</p>
  <button type="button" onClick={()=>void copy()} className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline dark:text-blue-300">{ar?'نسخ المرجع':'Copier la référence'}</button>
  <p role="status" className="text-xs">{message}</p>
 </div>
}
