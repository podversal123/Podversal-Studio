import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/marketing/Navbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import { CATALOG, STUDIO_SERVICES, type CatalogItem } from "@/lib/catalog";

const PILLAR_LABEL = { tech: "Tech", marketing: "Digital Marketing" } as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** A quiet row for a link: title, a line about it, an arrow that moves on hover. */
function Row({ href, title, note }: { href: string; title: string; note?: string }) {
  return (
    <Link
      href={href}
      className="group flex items-baseline justify-between gap-6 border-t border-white/10 py-5 transition-colors last:border-b hover:border-white/25"
    >
      <span className="min-w-0">
        <span className="block text-lg font-medium text-white transition-colors group-hover:text-[#E5312A] sm:text-xl">{title}</span>
        {note && <span className="mt-1 block text-sm leading-relaxed text-white/50">{note}</span>}
      </span>
      <ArrowUpRight className="h-5 w-5 shrink-0 translate-y-1 text-white/30 transition-all duration-300 group-hover:-translate-y-0 group-hover:translate-x-0.5 group-hover:text-[#E5312A]" />
    </Link>
  );
}

export default function CatalogService({ item }: { item: CatalogItem }) {
  const siblings = CATALOG.filter((c) => c.pillar === item.pillar && c.slug !== item.slug);
  const related = (item.related ?? [])
    .map((slug) => STUDIO_SERVICES.find((s) => s.slug === slug))
    .filter(Boolean) as typeof STUDIO_SERVICES;

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Navbar />

      {/* ── Header: what it is, and the card it came from on the home page ── */}
      <section className="pt-[80px]">
        <div className="site-wrap grid items-center gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-20 lg:pt-20">
          <div>
            <p className="mb-6 flex flex-wrap items-center gap-x-2 text-sm text-white/45">
              <Link href="/#services" className="transition-colors hover:text-white">Services</Link>
              <span aria-hidden>/</span>
              <span className="text-[#E5312A]">{PILLAR_LABEL[item.pillar]}</span>
            </p>
            <h1 className="text-[clamp(40px,6vw,88px)] font-semibold leading-[1.02] tracking-[-0.03em]">{item.title}</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/65 sm:text-xl">{item.tagline}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/contact"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#E5312A] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#cc2a24]"
              >
                Get a quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link href="/contact" className="text-sm font-medium text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline">
                Talk to us first
              </Link>
            </div>
          </div>

          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/services/${item.slug}.webp`}
              alt={item.title}
              width={1440}
              height={960}
              className="aspect-[3/2] w-full rounded-2xl object-cover ring-1 ring-white/10"
              loading="eager"
            />
          </figure>
        </div>
      </section>

      {/* ── Body ── */}
      <section className="border-t border-white/10">
        <div className="site-wrap grid gap-12 py-14 lg:grid-cols-[1fr_340px] lg:gap-20 lg:py-20">
          <div className="min-w-0">
            <p className="max-w-2xl text-xl leading-[1.55] text-white/85 sm:text-2xl sm:leading-[1.5]">{item.summary}</p>

            <h2 className="mb-2 mt-14 text-sm font-medium text-white/45">What is included</h2>
            <ol>
              {item.points.map((pt, i) => (
                <li key={pt} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-2 border-t border-white/10 py-5 last:border-b sm:grid-cols-[3.5rem_1fr]">
                  <span className="text-sm tabular-nums text-[#E5312A]">{pad(i + 1)}</span>
                  <span className="text-base leading-relaxed text-white/85 sm:text-lg">{pt}</span>
                </li>
              ))}
            </ol>

            {related.length > 0 && (
              <>
                <h2 className="mb-2 mt-14 text-sm font-medium text-white/45">Shot in our studio</h2>
                <div>
                  {related.map((r) => (
                    <Row key={r.slug} href={`/services/${r.slug}`} title={r.title} />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* what you receive, and how to start */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="mb-2 text-sm font-medium text-white/45">What you receive</h2>
            <ul className="mb-8">
              {item.deliverables.map((d) => (
                <li key={d} className="border-t border-white/10 py-3 text-base text-white/85 last:border-b">
                  {d}
                </li>
              ))}
            </ul>
            <p className="text-sm leading-relaxed text-white/55">
              Every project is quoted to its size. Tell us what you need and we reply within a few hours.
            </p>
            <a href="tel:+917827882058" className="mt-4 inline-block text-base font-medium text-white transition-colors hover:text-[#E5312A]">
              +91 78278 82058
            </a>
          </aside>
        </div>
      </section>

      {/* ── More in this area ── */}
      {siblings.length > 0 && (
        <section className="border-t border-white/10">
          <div className="site-wrap py-14 lg:py-20">
            <h2 className="mb-6 text-2xl font-semibold tracking-[-0.01em] sm:text-3xl">More in {PILLAR_LABEL[item.pillar]}</h2>
            <div className="grid lg:grid-cols-2 lg:gap-x-16">
              {siblings.map((s) => (
                <Row key={s.slug} href={`/services/${s.slug}`} title={s.title} note={s.tagline} />
              ))}
            </div>
          </div>
        </section>
      )}

      <MarketingFooter />
    </div>
  );
}
