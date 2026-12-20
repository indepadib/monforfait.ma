-- Monthly offers missing from the MonForfait catalogue; keep existing lead-linked IDs.
-- The official list links each variant to its own order page.
with verified(title,dh,gb,mins,product,tech) as (values
 ('Liberté 11Go + 1H',59,11,60,'387644','5G'),
 ('Liberté 15Go + 1H',79,15,60,'14308385','5G'),
 ('Liberté 20Go + 1H',99,20,60,'79498','5G'),
 ('Liberté 13Go + 4H',99,13,240,'13428427','5G'),
 ('Liberté 15Go + 5H',119,15,300,'2011573','5G'),
 ('Liberté Nouveau 12Go + 12H',120,12,720,'9061602',null)
)
insert into public.plans(operator_id,title,category,target_audience,price_dh,mobile_data_gb,voice_minutes,technology,source_url,source_checked_at,setup_fee_dh,commitment_months,is_active,is_sponsored,features)
select o.id,v.title,'mobile','individual',v.dh,v.gb,v.mins,v.tech::public.technology_type,
 'https://www.iam.ma/offerpurchase?param=' || v.product,'2026-12-20T00:00:00Z',null,null,true,false,
 '{"source":"official","checked_on":"2026-12-20"}'::jsonb
from verified v join public.operators o on o.name='Maroc Telecom'
where not exists (select from public.plans p where p.operator_id=o.id and p.target_audience='individual' and p.category='mobile'
 and (p.title=v.title or (p.is_active and p.price_dh=v.dh and p.mobile_data_gb=v.gb and p.voice_minutes=v.mins)));
