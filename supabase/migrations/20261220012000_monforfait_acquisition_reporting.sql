-- Keep the existing admin.analytics contract. Entry surface and acquisition channel
-- are separate; never expose the old free-form referrer as an attribution bucket.
create or replace view public.monforfait_source_metrics with (security_invoker=true) as
select case when needs_details->>'lead_source' in ('google_organic','other_search','paid_search','paid_social','referral','direct_or_unknown','internal')
            then needs_details->>'lead_source' else 'not_measured' end as source,
       count(*)::integer as leads,
       count(*) filter(where consent_to_share is true and consent_at is not null and consent_withdrawn_at is null)::integer as consented,
       count(*) filter(where is_pro is true)::integer as professional
from public.leads where created_at>=now()-interval '30 days' group by 1;

create or replace view public.monforfait_daily_metrics with (security_invoker=true) as
select date_trunc('day',created_at)::date as day,
       count(*)::integer as leads,
       count(*) filter(where consent_to_share is true and consent_at is not null and consent_withdrawn_at is null)::integer as consented,
       count(*) filter(where is_pro is true)::integer as professional,
       count(*) filter(where sales_status in ('qualified','contacted','partner_proposed'))::integer as in_progress
from public.leads where created_at is not null group by 1;

revoke all on public.monforfait_source_metrics,public.monforfait_daily_metrics from public,anon,authenticated;
grant select on public.monforfait_source_metrics,public.monforfait_daily_metrics to service_role;
