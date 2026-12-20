-- Fixed subscriptions; national data excludes separately advertised roaming.
-- Verify the new 100 DH setup display is published alongside this catalogue.
with verified(title, price, gb, mins, path) as (values
 ('Yoxo 20 Go + 1 h nationale',50,20,60,'forfait-yoxo-50dh'),
 ('Yoxo 60 Go + 5 h nationales',100,60,300,'forfait-yoxo-100dh'),
 ('Yoxo 80 Go + appels nationaux illimités',200,80,-1,'forfait-yoxo-200dhs'),
 ('Yoxo 120 Go + appels nationaux illimités',250,120,-1,'forfait-yoxo-250dhs')
)
insert into public.plans(operator_id,title,category,target_audience,price_dh,mobile_data_gb,voice_minutes,technology,source_url,source_checked_at,setup_fee_dh,commitment_months,is_active,is_sponsored,features)
select o.id,v.title,'mobile','individual',v.price,v.gb,v.mins,null,
 'https://www.yoxo.ma/'||v.path,'2026-12-20T00:00:00Z',100,0,true,false,
 '{"source":"official","checked_on":"2026-12-20","brand":"Yoxo"}'::jsonb
from verified v join public.operators o on o.name='Orange Morocco'
where not exists (select from public.plans p where p.operator_id=o.id and p.title=v.title and p.target_audience='individual' and p.category='mobile');
