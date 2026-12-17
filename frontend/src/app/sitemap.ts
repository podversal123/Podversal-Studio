import type { MetadataRoute } from 'next';
import { crmContentStrict } from "@/lib/crm-content";
import { ALL_CATALOG_PAGES } from '@/lib/catalog';

interface PublicBlogPost {
  slug: string;
  publishedAt: string | null;
}

async function getBlogPosts(): Promise<PublicBlogPost[]> {
  return (await crmContentStrict<PublicBlogPost[]>('blogs', { revalidate: 86400 })) ?? [];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://www.podversal.com';
  const now  = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base,                                   lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/pricing`,                      lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/our-work`,                     lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${base}/blog`,                         lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${base}/about`,                        lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/contact`,                      lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/services/podcast-studio`,      lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/services/vfx-podcast`,         lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/services/monologue-shoot`,     lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/services/news-shoot`,          lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/services/product-shoots`,      lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    ...ALL_CATALOG_PAGES.map((c) => ({ url: `${base}/services/${c.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];

  const posts = await getBlogPosts();
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
