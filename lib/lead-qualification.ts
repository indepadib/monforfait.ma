type Details={interest?:string;need?:string;source?:string;lead_source?:string;landing_group?:string;reason?:string;reason_code?:string;installation_timing?:string}
type Evidence={city?:string|null;consent_to_share:boolean;consent_at?:string|null;sales_status?:string;needs_details?:Details}
export function qualificationLabel(lead:Evidence){
 if(lead.sales_status==='invalid')return 'Dossier invalide'
 if(lead.sales_status==='lost')return 'Dossier perdu'
 if(!lead.consent_to_share||!lead.consent_at)return 'Partage interdit'
 if(['qualified','contacted','partner_proposed'].includes(lead.sales_status||''))return 'Revu par l’équipe'
 if(!lead.city?.trim()||!(lead.needs_details?.need||lead.needs_details?.interest))return 'Infos manquantes'
 if(['asap','1_month'].includes(lead.needs_details?.installation_timing||''))return 'Prioritaire · à confirmer'
 return 'Intention à confirmer'
}
export const motiveLabels:Record<string,string>={new_line:'Nouveau raccordement',moving:'Déménagement',better_price:'Réduire la facture',better_speed:'Améliorer le débit'}
export const timingLabels:Record<string,string>={asap:'Dès que possible','1_month':'Dans le mois',checking:'Compare les options'}
