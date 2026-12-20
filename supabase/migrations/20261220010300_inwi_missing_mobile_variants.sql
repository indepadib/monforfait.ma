-- Exact offer cards from the official mobile catalogue. Roaming is not counted as national data.
with verified(title,dh,gb,mins) as (values
 ('FLEXI Réseaux Sociaux 2Go + 1H',49,2,60),
 ('FLEXI 2Go + 4H',49,2,240),
 ('Réseaux Sociaux 10Go + 1H',69,10,60),
 ('Réseaux Sociaux 15Go + 2H',99,15,120),
 ('18Go + 5H WhatsApp',99,18,300),
 ('24Go + 1H et 1Go roaming',99,24,60),
 ('12Go + 12H',99,12,720),
 ('35Go + 2H national et international',119,35,120),
 ('18Go + 18H WhatsApp',149,18,1080),
 ('55Go + 5H et 1Go roaming Z1',199,55,300),
 ('51Go + 10H et 1Go roaming',199,51,600),
 ('Appels illimités + 75Go',349,75,-1),
 ('Appels illimités + 125Go',549,125,-1),
 ('Appels illimités + 150Go',649,150,-1)
)
insert into public.plans(operator_id,title,category,target_audience,price_dh,mobile_data_gb,voice_minutes,technology,source_url,source_checked_at,setup_fee_dh,commitment_months,is_active,is_sponsored,features)
select o.id,v.title,'mobile','individual',v.dh,v.gb,v.mins,null,
 'https://inwi.ma/fr/particuliers/offres-mobiles/forfait-mobile','2026-12-20T00:00:00Z',null,null,true,false,
 '{"source":"official","checked_on":"2026-12-20"}'::jsonb
from verified v join public.operators o on o.name='Inwi'
where not exists (select from public.plans p where p.operator_id=o.id and p.target_audience='individual' and p.category='mobile'
 and (p.title=v.title or (p.is_active and p.price_dh=v.dh and p.mobile_data_gb=v.gb and p.voice_minutes=v.mins)));
