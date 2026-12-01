import Link from "next/link";
import { Check } from "lucide-react";
import Navbar from "@/components/marketing/Navbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import { CATALOG, STUDIO_SERVICES, type CatalogItem } from "@/lib/catalog";

const PILLAR_LABEL = { tech: "Tech", marketing: "Digital Marketing" } as const;
const PILLAR_BG = { tech: "#161513", marketing: "#161513" } as const;

export default function CatalogService({ item }: { item: CatalogItem }) {
  const Icon = item.icon;
  const siblings = CATALOG.filter((c) => c.pillar === item.pillar && c.slug !== item.slug);
  const related = (item.related ?? [])
    .map((slug) => STUDIO_SERVICES.find((s) => s.slug === slug))
    .filter(Boolean) as typeof STUDIO_SERVICES;

  return (
    <div className="min-h-screen bg-white dark:bg-[#111111]">
      <Navbar />

      <section
        className="relative pt-[80px] overflow-hidden min-h-[460px] flex items-end"
        style={{ backgroundColor: PILLAR_BG[item.pillar] }}
      >
        <div className="absolute right-[8%] top-1/2 -translate-y-1/2 hidden md:block opacity-20">
          <Icon size={280} strokeWidth={0.6} className="text-[#efe9de]" />
        </div>
        <div className="relative z-10 site-wrap pb-10 lg:pb-14">
          <p className="text-sm font-medium text-[#E5312A] mb-3">
            {PILLAR_LABEL[item.pillar]}
          </p>
          <h1
            className="font-display font-medium text-[#efe9de] leading-[0.98] tracking-[-0.02em] mb-4"
            style={{ fontSize: "clamp(48px, 7vw, 112px)" }}
          >
            {item.title}
          </h1>
          <p className="text-[#efe9de]/70 text-lg max-w-xl">{item.tagline}</p>
        </div>
      </section>

      <section className="py-10 sm:py-12 lg:py-16 bg-white dark:bg-[#111111]">
        <div className="site-wrap grid lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          <div className="lg:col-span-2 space-y-8">
            <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
              {item.summary}
            </p>

            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                What&apos;s included
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {item.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex gap-3 bg-[#f8f8f8] dark:bg-[#161616] p-4 text-sm text-gray-700 dark:text-gray-200"
                  >
                    <Check size={16} className="mt-0.5 flex-none text-[#E5312A]" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            {related.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Studio formats
                </h2>
                <div className="flex flex-wrap gap-3">
                  {related.map((r) => {
                    const RIcon = r.icon;
                    return (
                      <Link
                        key={r.slug}
                        href={`/services/${r.slug}`}
                        className="flex items-center gap-2 bg-white dark:bg-[#161616] border border-gray-200 dark:border-[#2a2a2a] hover:border-[#E5312A] px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[#E5312A] transition-colors"
                      >
                        <RIcon size={13} className="text-[#E5312A]" />
                        {r.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="bg-[#f8f8f8] dark:bg-[#161616] p-6 sticky top-[100px]">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-300 mb-3">
                Deliverables
              </p>
              <ul className="space-y-2 mb-6 pb-6 border-b border-gray-200 dark:border-[#2a2a2a]">
                {item.deliverables.map((d) => (
                  <li key={d} className="text-sm text-gray-700 dark:text-gray-200 flex gap-2">
                    <span className="text-[#E5312A]">•</span>
                    {d}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="block w-full text-center bg-[#D42B25] hover:bg-[#bd251f] text-white font-medium py-3.5 text-sm transition-colors mb-3 rounded-lg"
              >
                Get a Quote
              </Link>
              <Link
                href="/contact"
                className="block w-full text-center border border-gray-200 dark:border-[#333] hover:border-[#E5312A] text-gray-700 dark:text-gray-200 hover:text-[#E5312A] font-medium py-3.5 text-sm transition-colors rounded-lg"
              >
                Talk to Us
              </Link>
              <p className="text-xs text-gray-500 dark:text-gray-300 text-center mt-4">
                Custom quote · Reply within a few hours
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-4 sm:pt-6 lg:pt-8 pb-8 sm:pb-10 lg:pb-12 bg-[#f8f8f8] dark:bg-[#0e0e0e]">
        <div className="site-wrap flex flex-wrap gap-3">
          {siblings.map((s) => {
            const SIcon = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="flex items-center gap-2 bg-white dark:bg-[#161616] border border-gray-200 dark:border-[#2a2a2a] hover:border-[#E5312A] px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[#E5312A] transition-colors"
              >
                <SIcon size={13} className="text-[#E5312A]" />
                {s.title}
              </Link>
            );
          })}
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
