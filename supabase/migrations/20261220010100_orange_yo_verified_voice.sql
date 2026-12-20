-- Exact storefront variants. No price or full-coverage verification date changed.
with expected(id, gb, dh, source_slug, mins) as (values
 ('52fb3078-bdde-5458-8fc6-baed6fcf0dd7'::uuid,2,49,'forfait-yo-49',60),
 ('5ca23b58-4a88-50ef-8851-758664484f70',11,49,'forfait-yo-11go-1h-49-dh',60),
 ('fcb526b9-4713-5881-a21f-e20093f4bd86',3,49,'forfait-yo-49-dhs',180),
 ('8130fc1a-ce9d-56ea-b3b7-ae7622555ed0',20,99,'forfait-yo-99',60),
 ('b77fc21f-4c5f-578a-aa97-dad78cbc179b',30,99,'forfait-yo-30go-1h-99dh',60),
 ('24bb4de1-2473-560f-8945-ea5e50f15709',18,149,'forfait-yo-149dh',1080),
 ('d8407216-1515-5830-82a3-68e5bba21d75',40,149,'forfait-yo-40go-4h-149dh',240),
 ('f15c95e4-ca85-5756-b7d7-6cacb7a1174d',35,199,'forfait-yo-199-dh',-1)
)
update public.plans p set voice_minutes=e.mins
from expected e
where p.id=e.id and p.category='mobile' and p.is_active
  and p.mobile_data_gb=e.gb and p.price_dh=e.dh and p.voice_minutes is null
  and p.source_checked_at is not null
  and split_part(split_part(p.source_url,'#',1),'?',1) in (
    'https://boutique.orange.ma/produit/'||e.source_slug,
    'https://boutique.orange.ma/fr/produit/'||e.source_slug,
    'https://boutique.orange.ma/en/produit/'||e.source_slug
  );
