-- Residential monthly subscriptions, verified 20 December 2026.
-- Source lists are live operator storefronts; no equipment promotion is baked into the monthly price.
with verified(op,title,tech,dh,down,go,minutes,source,activation) as (values
 ('Orange Morocco','Dar Box 5G 50 Mbit/s','5G',299,50,null,180,'https://boutique.orange.ma/dar-box-5g',299),
 ('Orange Morocco','Dar Box 5G 100 Mbit/s','5G',349,100,null,240,'https://boutique.orange.ma/dar-box-5g',349),
 ('Orange Morocco','Dar Box 4G+ 199','4G Box',199,null,null,120,'https://boutique.orange.ma/produit/dar-box-4g-250',199),
 ('Orange Morocco','Dar Box 4G+ 249','4G Box',249,null,null,120,'https://boutique.orange.ma/produit/dar-box-4g-249',249),
 ('Inwi','5G i-Box 50 Mbit/s','5G',299,50,null,null,'https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/5g-i-box',null),
 ('Inwi','5G i-Box 100 Mbit/s','5G',349,100,null,null,'https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/5g-i-box',null),
 ('Inwi','i-Dar 199','4G Box',199,null,null,null,'https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/idar-duo',null),
 ('Inwi','i-Dar 249','4G Box',249,null,null,120,'https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/idar-duo',null),
 ('Inwi','i-Dar 349','4G Box',349,null,null,180,'https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/idar-duo',null),
 ('Inwi','ADSL Xtra 149','ADSL',149,20,null,120,'https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/adsl-xtra',null),
 ('Inwi','ADSL Xtra 199','ADSL',199,20,null,300,'https://inwi.ma/fr/particuliers/offres-internet/wifi-a-la-maison/adsl-xtra',null),
 ('Maroc Telecom','El Manzil 5G 100 Mbit/s','5G',400,100,null,null,'https://www.iam.ma/box-el-manzil-5g',null),
 ('Maroc Telecom','Box 4G+ 60 Go','4G Box',199,null,60,60,'https://www.iam.ma/box-4g',null),
 ('Maroc Telecom','Box 4G+ 90 Go','4G Box',350,null,90,120,'https://www.iam.ma/box-4g',null),
 ('Maroc Telecom','ADSL Duo 20 Mbit/s 249','ADSL',249,20,null,180,'https://www.iam.ma/offre-adsl',null),
 ('Maroc Telecom','ADSL Duo 20 Mbit/s 299','ADSL',299,20,null,300,'https://www.iam.ma/offre-adsl',null)
)
insert into public.plans(operator_id,title,technology,category,target_audience,price_dh,download_speed_mbps,mobile_data_gb,voice_minutes,source_url,source_checked_at,setup_fee_dh,commitment_months,is_active,is_sponsored,features)
select o.id,v.title,v.tech::public.technology_type,'internet','individual',v.dh,v.down,v.go,v.minutes,v.source,'2026-12-20T00:00:00Z',v.activation,null,true,false,
 jsonb_build_object('source','official','checked_on','2026-12-20','subject_to_eligibility',true)
from verified v join public.operators o on o.name=v.op
where not exists (select from public.plans p where p.operator_id=o.id and p.title=v.title and p.target_audience='individual');
