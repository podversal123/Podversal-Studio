"use client";

import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import { ContainerTextScroll } from "@/components/ui/container-text-scroll";
import VideoThumbnail from "@/components/VideoThumbnail";

export interface ProductionVideo {
  id: string;
  title: string;
  description: string | null;
  youtubeId: string | null;
  cloudinaryUrl: string | null;
  thumbnailUrl: string | null;
  videoUrl?: string | null;
  category: string;
  duration?: string;
}

const src = (v: ProductionVideo) => v.videoUrl ?? v.cloudinaryUrl ?? null;

export default function FeaturedProductions({ videos }: { videos: ProductionVideo[] }) {
  const items = videos.slice(0, 4);
  const feature = items.length === 3;
  const [open, setOpen] = useState<ProductionVideo | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <section id="videos" className="bg-[#111111] py-12 sm:py-16 lg:py-24 overflow-x-clip">
      <ContainerTextScroll
        titleComponent={
          <div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-white">Featured Productions</h2>
            <p className="mt-3 text-sm sm:text-base text-white/60 max-w-xl mx-auto">
              A few of the shoots, podcasts and edits we have made. Tap one to watch it.
            </p>
          </div>
        }
      >
        {/* Three videos: one large banner and two beside it. Every banner is 16:9, like the videos. */}
        <div
          className={
            "grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 " +
            (feature ? "lg:grid-cols-3" : "")
          }
        >
          {items.map((v, i) => {
            const big = feature && i === 0;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setOpen(v)}
                aria-label={"Play " + v.title}
                className={
                  "group relative aspect-video overflow-hidden rounded-2xl bg-black text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5312A] " +
                  (big ? "md:col-span-2 lg:row-span-2 " : feature ? "lg:aspect-auto " : "")
                }
              >
                {v.thumbnailUrl || v.youtubeId ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={v.thumbnailUrl ?? `https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`}
                    alt={v.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    draggable={false}
                  />
                ) : src(v) ? (
                  <VideoThumbnail
                    src={src(v) as string}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : null}

                {/* a soft shade only where the text sits, so the picture stays clean */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent to-55%" />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />

                <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md sm:left-4 sm:top-4">
                  {v.category}
                </span>

                <span
                  className={
                    "absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-gray-900 shadow-[0_8px_30px_rgba(0,0,0,.45)] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E5312A] group-hover:text-white " +
                    (big ? "h-16 w-16 sm:h-20 sm:w-20" : "h-12 w-12 sm:h-14 sm:w-14")
                  }
                >
                  <Play size={big ? 24 : 18} fill="currentColor" className="ml-0.5" />
                </span>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div className="min-w-0">
                    <h3 className={"truncate font-semibold text-white " + (big ? "text-xl sm:text-2xl" : "text-base sm:text-lg")}>{v.title}</h3>
                    {v.description && <p className="mt-1 line-clamp-2 text-xs text-white/70">{v.description}</p>}
                  </div>
                  {v.duration && (
                    <span className="shrink-0 rounded-md bg-black/55 px-2 py-1 text-xs font-medium tabular-nums text-white/90 backdrop-blur-md">
                      {v.duration}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </ContainerTextScroll>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setOpen(null)}
          >
            <X size={20} />
          </button>
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              {src(open) ? (
                // eslint-disable-next-line jsx-a11y/media-has-caption
                <video src={src(open) as string} poster={open.thumbnailUrl ?? undefined} className="h-full w-full" controls autoPlay playsInline />
              ) : open.youtubeId ? (
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${open.youtubeId}?autoplay=1`}
                  title={open.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : null}
            </div>
            <p className="mt-3 text-sm font-medium text-white">{open.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}
