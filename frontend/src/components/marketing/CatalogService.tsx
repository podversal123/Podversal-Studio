import Link from "next/link";
import Navbar from "@/components/marketing/Navbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import { CATALOG, PILLARS, STUDIO_SERVICES, type CatalogItem } from "@/lib/catalog";
import { getServiceDetail } from "@/lib/service-details";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16 first:mt-0">
      <h2 className="text-2xl font-semibold tracking-[-0.01em] text-white">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function CatalogService({ item }: { item: CatalogItem }) {
  const detail = getServiceDetail(item.slug);
  const siblings = CATALOG.filter((c) => c.pillar === item.pillar && c.slug !== item.slug);
  const studio = (item.related ?? [])
    .map((slug) => STUDIO_SERVICES.find((s) => s.slug === slug))
    .filter(Boolean) as typeof STUDIO_SERVICES;

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Navbar />

      {/* ── Header ── */}
      <header className="border-b border-white/10 pt-[80px]">
        <div className="site-wrap pb-6 pt-8 sm:pt-10 lg:pb-8 lg:pt-14">
          <p className="mb-5 text-sm text-white/45">
            <Link href="/#services" className="transition-colors hover:text-white">Services</Link>
            <span className="mx-2" aria-hidden>/</span>
            <span>{PILLARS[item.pillar].label}</span>
          </p>
          <h1 className="text-[clamp(30px,4.4vw,56px)] font-semibold leading-[1.1] tracking-[-0.025em] sm:whitespace-nowrap">{item.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/60">{item.tagline}</p>
        </div>
      </header>

      {/* ── Body ── */}
      <div className="site-wrap grid gap-14 pb-14 pt-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20 lg:pb-20 lg:pt-10">
        <article className="min-w-0">
          <Section title="Overview">
            <div className="max-w-2xl space-y-5 text-base leading-[1.75] text-white/70">
              <p className="text-lg text-white/90">{item.summary}</p>
              {detail?.overview.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Section>

          <Section title="What we cover">
            <dl className="border-t border-white/10">
              {(detail?.scope ?? item.points.map((p) => ({ title: p, text: "" }))).map((s) => (
                <div key={s.title} className="grid gap-1.5 border-b border-white/10 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
                  <dt className="font-medium text-white">{s.title}</dt>
                  {s.text && <dd className="leading-relaxed text-white/60">{s.text}</dd>}
                </div>
              ))}
            </dl>
          </Section>

          {detail && (
            <Section title="How it works">
              <ol className="border-t border-white/10">
                {detail.process.map((s) => (
                  <li key={s.title} className="grid gap-1.5 border-b border-white/10 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
                    <span className="font-medium text-white">{s.title}</span>
                    <span className="leading-relaxed text-white/60">{s.text}</span>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {detail && (
            <Section title="Who it is for">
              <p className="max-w-2xl leading-[1.75] text-white/70">{detail.fit}</p>
            </Section>
          )}

          {studio.length > 0 && (
            <Section title="Studio formats">
              <ul className="border-t border-white/10">
                {studio.map((s) => (
                  <li key={s.slug} className="border-b border-white/10">
                    <Link href={`/services/${s.slug}`} className="flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-[#E5312A]">
                      <span className="font-medium">{s.title}</span>
                      <span className="hidden text-sm text-white/45 sm:block">{s.description.split(". ")[0]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {detail && detail.faqs.length > 0 && (
            <Section title="Questions">
              <div className="border-t border-white/10">
                {detail.faqs.map((f) => (
                  <details key={f.q} className="group border-b border-white/10 py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-medium text-white [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden className="text-xl leading-none text-white/40 transition-transform duration-200 group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 max-w-2xl leading-relaxed text-white/60">{f.a}</p>
                  </details>
                ))}
              </div>
            </Section>
          )}
        </article>

        <aside>
          <h2 className="text-sm font-medium text-white/45">You receive</h2>
          <ul className="mt-3 border-t border-white/10">
            {item.deliverables.map((d) => (
              <li key={d} className="border-b border-white/10 py-3 text-white/85">{d}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-white/50">
            Every project is quoted to its size. Tell us what you need and we reply within a few hours.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full border border-white/20 text-sm font-semibold text-white transition-colors hover:border-[#E5312A] hover:text-[#E5312A]"
          >
            Get a quote
          </Link>
        </aside>
      </div>

      {/* ── More in this area ── */}
      {siblings.length > 0 && (
        <section className="border-t border-white/10">
          <div className="site-wrap py-14 lg:py-16">
            <h2 className="text-sm font-medium text-white/45">More in {PILLARS[item.pillar].label}</h2>
            <ul className="mt-5 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((s) => (
                <li key={s.slug} className="border-t border-white/10">
                  <Link href={`/services/${s.slug}`} className="block py-3.5 text-white/75 transition-colors hover:text-[#E5312A]">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <MarketingFooter />
    </div>
  );
}
