"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/marketing/Navbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import VideoThumbnail from "@/components/VideoThumbnail";
import {
  Mic,
  Video,
  MonitorPlay,
  Newspaper,
  Laptop,
  Camera,
  CheckCircle,
  Play,
  Pause,
  Calendar,
} from "lucide-react";
import api from "@/lib/api";
import { useRefetchOnFocus } from "@/lib/use-refetch-on-focus";
import { useFadeIn, anim } from "@/lib/use-fade-in";
import { FEATURED_VIDEOS } from "@/lib/featured-videos";
import CampaignGate from "@/components/founders/CampaignGate";
import HomeHero from "@/components/home/HomeHero";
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
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const videosRef = useRef<HTMLElement>(null);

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

  // Pause all videos when section scrolls out of view
  useEffect(() => {
    const onScroll = () => {
      const el = videosRef.current;
      if (!el) return;
      const { top, bottom } = el.getBoundingClientRect();
      const outOfView = bottom < 0 || top > window.innerHeight;
      if (outOfView) {
        el.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
          if (!v.paused) v.pause();
        });
        setActiveVideo(null);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const prodAnim = useFadeIn();
  const testAnim = useFadeIn();
  const whyAnim = useFadeIn();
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
      <section
        id="videos"
        ref={videosRef}
        className="pt-6 pb-8 sm:pb-10 lg:pb-14 bg-white dark:bg-[#111111] overflow-hidden"
      >
        <div className="site-wrap">
          <div
            ref={prodAnim.ref}
            className="mb-6 sm:mb-8 lg:mb-10"
            style={anim(prodAnim.visible)}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              Featured Productions
            </h2>
          </div>
        </div>

        {/* Just double (not pad-then-double)  with large local video files, every
            extra copy is another full video element loading concurrently, which
            was starving bandwidth and leaving some thumbnails stuck black. */}
        {(() => {
          const strip = [...allVideos, ...allVideos];
          return (
            <div
              className="w-full overflow-hidden group/strip pl-4 sm:pl-6 lg:pl-8"
              style={anim(prodAnim.visible, 0.15)}
            >
              <div
                className="animate-marquee-left group-hover/strip:[animation-play-state:paused] flex gap-6"
                style={
                  {
                    "--dur": "55s",
                    width: "max-content",
                  } as React.CSSProperties
                }
              >
                {strip.map((video, i) => {
                  const key = `${video.id}-${i}`;
                  return (
                    <div
                      key={key}
                      className="flex-none w-[75vw] sm:w-[44vw] lg:w-[38vw] max-w-[600px] group"
                    >
                      <div className="relative aspect-video bg-black overflow-hidden">
                        {video.videoUrl || video.cloudinaryUrl ? (
                          <>
                            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                            <video
                              ref={(el) => {
                                videoRefs.current[key] = el;
                              }}
                              src={video.videoUrl ?? video.cloudinaryUrl ?? ""}
                              poster={video.thumbnailUrl ?? undefined}
                              preload={
                                i < allVideos.length ? "metadata" : "none"
                              }
                              playsInline
                              className="w-full h-full object-cover"
                              onPlay={() => setPlayingKey(key)}
                              onPause={() =>
                                setPlayingKey((p) => (p === key ? null : p))
                              }
                              onEnded={(e) => {
                                // load() resets the element so the poster image reappears
                                // instead of the video sitting on its last/black frame
                                e.currentTarget.load();
                                setPlayingKey((p) => (p === key ? null : p));
                              }}
                            />
                            {/* Play/pause only appears on hover  hidden during playback and after pausing */}
                            <button
                              type="button"
                              aria-label={
                                playingKey === key
                                  ? "Pause video"
                                  : "Play video"
                              }
                              className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 focus:opacity-100 bg-black/0 hover:bg-black/20 transition-opacity"
                              onClick={() => {
                                const el = videoRefs.current[key];
                                if (!el) return;
                                if (el.paused) el.play();
                                else el.pause();
                              }}
                            >
                              <div className="w-12 h-12 bg-white flex items-center justify-center shadow-lg">
                                {playingKey === key ? (
                                  <Pause
                                    size={16}
                                    className="text-gray-900"
                                    fill="currentColor"
                                  />
                                ) : (
                                  <Play
                                    size={16}
                                    className="text-gray-900 ml-1"
                                    fill="currentColor"
                                  />
                                )}
                              </div>
                            </button>
                          </>
                        ) : video.youtubeId ? (
                          activeVideo === video.id ? (
                            <iframe
                              className="w-full h-full"
                              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                              title={video.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          ) : (
                            <button
                              className="relative w-full h-full"
                              onClick={() => setActiveVideo(video.id)}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                                alt={video.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  (e.currentTarget as HTMLImageElement).src =
                                    `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
                                }}
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/20 transition-colors">
                                <div className="w-12 h-12 bg-white flex items-center justify-center shadow-lg">
                                  <Play
                                    size={16}
                                    className="text-gray-900 ml-1"
                                    fill="currentColor"
                                  />
                                </div>
                              </div>
                            </button>
                          )
                        ) : null}
                        <span className="absolute top-3 left-3 z-10 bg-[#E5312A] text-white text-[10px] font-semibold px-2 py-1 uppercase tracking-wide pointer-events-none">
                          {video.category}
                        </span>
                      </div>
                      <div className="py-3 px-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                          {video.title}
                        </h3>
                        {video.description && (
                          <p className="text-xs text-gray-500 dark:text-gray-300 mt-1 line-clamp-1">
                            {video.description}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </section>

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

      {/* ════════════════════════════════════════════════════
          WHY PODVERSAL
      ════════════════════════════════════════════════════ */}
      <section className="py-14 lg:py-20 bg-[#f7f4ee] text-[#1f1b16]">
        <div className="site-wrap">
          <div
            ref={whyAnim.ref}
            className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start"
          >
            <div style={anim(whyAnim.visible)}>
              <h2 className="text-4xl sm:text-5xl leading-[1.02] mb-8">
                Why teams
                <br />
                choose us
              </h2>
              <ul className="border-t border-[#1f1b16]/10 mb-8">
                {[
                  "Websites, apps, design and content come from one team, so nothing gets lost between agencies",
                  "Our own studio in Greater Noida West handles shooting and editing in-house",
                  "Clear scope and a custom quote, with a reply within a few hours",
                  "Quotations and GST invoices arrive by email",
                  "We run content for clients and for ourselves, so we know what works",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 py-4 border-b border-[#1f1b16]/10"
                  >
                    <CheckCircle
                      size={16}
                      className="text-[#E5312A] flex-shrink-0 mt-1"
                    />
                    <p className="text-[15px] leading-relaxed">{point}</p>
                  </li>
                ))}
              </ul>
              <Link
                href={bookHref}
                className="inline-flex items-center bg-[#D42B25] hover:bg-[#bd251f] text-white font-medium px-6 h-12 rounded-lg transition-colors text-sm"
              >
                Send an enquiry
              </Link>
            </div>
            <div
              className="grid grid-cols-2 gap-px bg-[#1f1b16]/10 border border-[#1f1b16]/10"
              style={anim(whyAnim.visible, 0.15)}
            >
              {[
                { value: "10", label: "Tech and marketing services" },
                { value: "6 AM – 2 AM", label: "Studio hours, seven days" },
                { value: "1 team", label: "Design, build and content" },
                { value: "GST", label: "Compliant invoicing" },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#f7f4ee] p-6 sm:p-8">
                  <p className="font-display text-3xl sm:text-4xl tracking-[-0.02em] mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm opacity-65">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="relative dark bg-[#0c0b0a]">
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
