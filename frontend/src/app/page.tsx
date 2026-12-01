"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/marketing/Navbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import {
  Mic,
  Video,
  MonitorPlay,
  Newspaper,
  Laptop,
  Camera,
  Calendar,
} from "lucide-react";
import api from "@/lib/api";
import { useRefetchOnFocus } from "@/lib/use-refetch-on-focus";
import { useFadeIn, anim } from "@/lib/use-fade-in";
import { FEATURED_VIDEOS } from "@/lib/featured-videos";
import CampaignGate from "@/components/founders/CampaignGate";
import HomeHero from "@/components/home/HomeHero";
import FeaturedProductions from "@/components/home/FeaturedProductions";
import TubesCta from "@/components/home/TubesCta";
import StudioInventory from "@/components/home/StudioInventory";
import EmberField from "@/components/ui/ember-field";

// ── Static data ───────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Ankita Ramvir Singh",
    role: "Content Creator",
    photo: "/ankita.jpg",
    quote:
      "Booked my first session with zero prior experience. The team made it completely stress-free. Sound quality was better than anything I had recorded before.",
  },
  {
    name: "Devendra Sharma",
    role: "President, Delhi University",
    photo: "/du-president.jpg",
    quote:
      "We shot 30 modules over three days. The lighting stayed consistent, the teleprompter saved us hours, and every recording looked broadcast-quality straight out of the studio.",
  },
  {
    name: "Sandeep Verma",
    role: "Business Professional",
    photo: "/sandeep-verma.jpg",
    quote:
      "Our product launch visuals came out exactly how we imagined them. Professional setup, no guesswork, and the team understood what our brand needed.",
  },
];

interface StudioVideo {
  id: string;
  title: string;
  description: string | null;
  youtubeId: string | null;
  cloudinaryUrl: string | null;
  thumbnailUrl: string | null;
  videoUrl?: string | null;
  category: string;
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  category: string;
  publishedAt: string | null;
  author: { name: string };
}

// ── Page ──────────────────────────────────────────────
export default function HomePage() {
  const [videos, setVideos] = useState<StudioVideo[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);

  const bookHref = "/contact";

  const fetchPublicData = () => {
    api
      .get<StudioVideo[]>("/studio-videos/public")
      .then((r) => setVideos(r.data))
      .catch(() => {});
    api
      .get<BlogPost[]>("/blogs/public")
      .then((r) => setPosts(r.data))
      .catch(() => {});
  };

  useEffect(() => {
    fetchPublicData();
  }, []);
  useRefetchOnFocus(fetchPublicData);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const timer = setTimeout(() => {
      document
        .getElementById(hash)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => clearTimeout(timer);
  }, []);

  const testAnim = useFadeIn();
  const blogAnim = useFadeIn();

  const allVideos = [...FEATURED_VIDEOS, ...videos];

  return (
    <div className="min-h-screen bg-white dark:bg-[#111111]">
      <CampaignGate />
      <Navbar />

      {/* ════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════ */}
      <HomeHero />

      {/* ════════════════════════════════════════════════════
          SERVICES
      ════════════════════════════════════════════════════ */}


      {/* ════════════════════════════════════════════════════
          FEATURED PRODUCTIONS
      ════════════════════════════════════════════════════ */}
      <FeaturedProductions videos={allVideos} />

      {/* ════════════════════════════════════════════════════
          TESTIMONIALS  large photo top, quote below, red name
      ════════════════════════════════════════════════════ */}
      <section className="pt-6 sm:pt-8 lg:pt-10 pb-10 sm:pb-14 lg:pb-20 bg-[#f8f8f8] dark:bg-[#0a0a0a]">
        <div className="site-wrap">
          <div
            ref={testAnim.ref}
            className="mb-6 sm:mb-8 lg:mb-12"
            style={anim(testAnim.visible)}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Testimonials
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className="bg-white dark:bg-[#141414] flex flex-col border border-[#e8e8e8] dark:border-transparent"
                style={anim(testAnim.visible, 0.1 + i * 0.1)}
              >
                {/* Large photo */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                {/* Quote + name */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-sm text-gray-600 dark:text-white/70 leading-relaxed flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-gray-100 dark:border-white/10">
                    <p className="font-bold text-[#E5312A] text-sm">{t.name}</p>
                    <p className="text-gray-500 dark:text-white/60 text-xs mt-0.5">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative dark bg-[#0c0b0a] overflow-clip">
        {/* viewport-sized canvas that stays put behind both sections while you scroll through them */}
        <div className="sticky top-0 z-0 h-screen -mb-[100vh] pointer-events-none">
          <EmberField className="h-full w-full" />
        </div>
        <div className="relative z-10">
      <StudioInventory />

      {/* ════════════════════════════════════════════════════
          BLOG
      ════════════════════════════════════════════════════ */}
      <section className="pt-6 sm:pt-8 lg:pt-10 pb-10 sm:pb-14 lg:pb-20 bg-transparent">
        <div className="site-wrap">
          <div ref={blogAnim.ref}>
            <div
              className="flex items-end justify-between mb-6 sm:mb-8 lg:mb-10"
              style={anim(blogAnim.visible)}
            >
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                  Blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="hidden sm:flex items-center gap-2 text-sm font-bold text-[#E5312A] hover:underline"
              >
                All Posts
              </Link>
            </div>

            {posts.length === 0 ? (
              <div
                className="text-center py-16 border border-[#e5e5e5] dark:border-[#2a2a2a]"
                style={anim(blogAnim.visible, 0.1)}
              >
                <p className="text-[#6b6b6b] dark:text-[#b0b0b0] text-sm">
                  Blog posts coming soon.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
                  {posts.slice(0, 3).map((post, i) => (
                    <Link
                      key={post.id}
                      href={`/blog/${post.slug}`}
                      className="group flex flex-col overflow-hidden rounded-xl bg-white dark:bg-[#161616] border border-[#e8e8e8] dark:border-[#222] transition-all duration-300"
                      style={anim(blogAnim.visible, 0.1 + i * 0.1)}
                    >
                      <div className="aspect-[16/9] overflow-hidden bg-[#f5f5f5] dark:bg-[#1a1a1a]">
                        {post.coverImage ? (
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#f5f5f5] dark:bg-[#1a1a1a] flex items-center justify-center">
                            <span className="text-5xl font-black text-[#e5e5e5] dark:text-[#2a2a2a]">
                              {post.title.charAt(0)}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col flex-1 p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-[10px] font-black tracking-[0.15em] uppercase text-[#E5312A] bg-[#E5312A]/8 dark:bg-[#E5312A]/15 px-2.5 py-1">
                            {post.category}
                          </span>
                          {post.publishedAt && (
                            <span className="flex items-center gap-1 text-xs text-[#888] dark:text-[#999]">
                              <Calendar size={10} />
                              {new Date(post.publishedAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                },
                              )}
                            </span>
                          )}
                        </div>

                        <h3 className="font-bold text-gray-900 dark:text-white text-base line-clamp-2 group-hover:text-[#E5312A] transition-colors leading-snug flex-1">
                          {post.title}
                        </h3>

                        <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#f0f0f0] dark:border-[#222]">
                          <span className="text-xs text-[#888] dark:text-[#999]">
                            By {post.author?.name}
                          </span>
                          <span className="text-xs font-bold text-[#E5312A] group-hover:underline">
                            Read
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="flex sm:hidden justify-center mt-6">
                  <Link
                    href="/blog"
                    className="text-sm font-bold text-[#E5312A]"
                  >
                    All Posts
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

        </div>
      </div>

      <TubesCta />

      <MarketingFooter />
    </div>
  );
}
