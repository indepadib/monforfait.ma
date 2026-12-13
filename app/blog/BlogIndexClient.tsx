"use client";

import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BLOG_POSTS, REVIEWED_TELECOM_GUIDES } from '@/lib/blog-data';
import { supabase } from '@/lib/supabaseClient';

export default function BlogIndexClient() {
  const [posts, setPosts] = useState(BLOG_POSTS);

  useEffect(() => {
    async function loadBlogs() {
      try {
        const { data, error } = await supabase
          .from('blogs')
          .select('*')
          .order('published_at', { ascending: false });
        
        if (!error && data && data.length > 0) {
          // Format data to match BLOG_POSTS structure
          const formattedPosts = data.map((dbPost: any) => ({
            slug: dbPost.slug,
            title: dbPost.title,
            excerpt: dbPost.excerpt,
            content: dbPost.content || "",
            coverImage: dbPost.cover_image,
            category: dbPost.category as any,
            date: dbPost.published_at,
            author: { 
              name: dbPost.author_name,
              avatar: dbPost.author_avatar || "",
              role: dbPost.author_role || ""
            },
            tags: dbPost.tags || []
          }));
          const reviewedSlugs = new Set(REVIEWED_TELECOM_GUIDES.map(post => post.slug));
          setPosts([...REVIEWED_TELECOM_GUIDES, ...formattedPosts.filter(post => !reviewedSlugs.has(post.slug))]);
        }
      } catch (err) {
        console.error("Error fetching blogs from DB", err);
      }
    }
    loadBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 pt-8">
        <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }]} />
      </div>

      {/* Header */}
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black mb-4 text-zinc-900 dark:text-white">
            Le Blog Telecom
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Décryptez les offres, comparez les débits et économisez sur vos factures avec nos experts.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-zinc-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.reviewedOn || post.date).toLocaleDateString('fr-MA', { timeZone: 'UTC' })}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {post.author.name}
                  </div>
                </div>

                <h2 className="text-xl font-bold mb-3 text-zinc-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center text-blue-600 font-bold text-sm group-hover:translate-x-1 transition-transform">
                  Lire l'article
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
