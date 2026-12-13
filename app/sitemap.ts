import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabaseClient';
import { BLOG_POSTS, REVIEWED_TELECOM_GUIDES } from '@/lib/blog-data';
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://monforfait.ma';

  const defaultRoutes = [
    '',
    '/offers',
    '/compare',
    '/forfait-mobile-pas-cher',
    '/fibre-optique-maroc',
    '/operateurs/iam',
    '/operateurs/inwi',
    '/operateurs/orange',
    '/speedtest',
    '/eligibilite',
    '/observatoire',
    '/contact',
    '/confiance',
    '/partenaires',
    '/quiz',
    '/blog'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Prefer verified revisions for these guides without altering DB-authored posts.
  let blogs = BLOG_POSTS.map(post => ({ slug: post.slug, date: post.reviewedOn || post.date }));
  try {
    const { data } = await supabase.from('blogs').select('slug, published_at');
    if (data?.length) {
      const reviewed = REVIEWED_TELECOM_GUIDES.map(post => ({ slug: post.slug, date: post.reviewedOn || post.date }));
      const reviewedSlugs = new Set(reviewed.map(post => post.slug));
      blogs = [...reviewed, ...data.filter(post => !reviewedSlugs.has(post.slug))
        .map(post => ({ slug: post.slug, date: post.published_at }))];
    }
  } catch {}
  const blogRoutes: MetadataRoute.Sitemap = blogs.map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date && Number.isFinite(Date.parse(post.date)) ? new Date(post.date) : undefined,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // Only active, published and sourced tariffs belong in the sitemap.
  // Individual offer pages are routable at /offres/<uuid> and can be crawled.
  let offerRoutes: MetadataRoute.Sitemap = [];
  try {
    const {data:plans,error}=await supabase.from('plans')
      .select('id,source_checked_at,source_url')
      .eq('is_active',true).not('source_url','is',null).limit(300)
    if(!error && plans){
      offerRoutes=plans.filter(plan=>/^[a-f0-9-]{36}$/i.test(plan.id)).map(plan=>({
        url:baseUrl+'/offres/'+plan.id,
        lastModified:plan.source_checked_at && Number.isFinite(Date.parse(plan.source_checked_at))
          ?new Date(plan.source_checked_at):undefined,
        changeFrequency:'weekly' as const,
        priority:0.65
      }))
    }
  }catch{}
  return [...defaultRoutes,...blogRoutes,...offerRoutes];

}
