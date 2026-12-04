"use client";

import Select from "@/components/ui/select";
import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/marketing/Navbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import StudioGlobe from "@/components/ui/studio-globe";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import toast from "react-hot-toast";
import api from "@/lib/api";

// Animation triggers on mount / page refresh, not on scroll
function useLoadAnim(delay = 0) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return ready;
}

const slide = (ready: boolean, delay = 0): React.CSSProperties => ({
  opacity: ready ? 1 : 0,
  transform: ready ? "translateY(0)" : "translateY(24px)",
  transition: `opacity 0.8s cubic-bezier(.25,.1,.25,1) ${delay}s, transform 0.8s cubic-bezier(.25,.1,.25,1) ${delay}s`,
});

const MAPS_URL = "https://maps.google.com/?q=NX+One+Tower+4+Greater+Noida+West+Uttar+Pradesh";

const REACH = [
  { icon: Phone, label: "Phone", value: "+91 78278 82058", href: "tel:+917827882058" },
  { icon: Mail, label: "Email", value: "Podversalstudio@gmail.com", href: "mailto:Podversalstudio@gmail.com" },
  { icon: MapPin, label: "Address", value: "B 812, 814, Tower 4, NX One, Greater Noida West, UP", href: MAPS_URL, external: true },
  { icon: Clock, label: "Studio hours", value: "6:00 AM to 2:00 AM, 7 days a week", href: null },
] as const;

const FIELD =
  "w-full rounded-xl border border-white/10 bg-[#1b1b1b] px-4 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition-all duration-200 focus:border-[#E5312A]/70 focus:ring-2 focus:ring-[#E5312A]/15";
const LABEL = "text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50";

/** A row of fine dots, used as a quiet divider inside the form card. */
function Dots() {
  return (
    <div
      aria-hidden
      className="h-4 w-full text-white/25"
      style={{
        backgroundImage: "radial-gradient(circle, currentColor 0.8px, transparent 0.8px)",
        backgroundSize: "6px 100%",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
    />
  );
}

function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSubmitting(true);
    try {
      await api.post("/notifications/contact", {
        name: fd.get("name"),
        phone: fd.get("phone"),
        email: fd.get("email"),
        message: fd.get("interest")
          ? `Interested in: ${fd.get("interest")}

${fd.get("message")}`
          : fd.get("message"),
      });
      setSent(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="rounded-xl border border-[#E5312A]/30 bg-[#E5312A]/10 px-6 py-8 text-center text-base leading-relaxed text-white sm:text-lg">
        Thank you. Your enquiry has been received. Our team will get back to you within a few hours.
      </div>
    );
  }

  return (
    <form ref={formRef} className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="c-name" className={LABEL}>Name</label>
          <input id="c-name" name="name" type="text" placeholder="Enter name" className={FIELD} required />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="c-phone" className={LABEL}>Phone</label>
          <input id="c-phone" name="phone" type="tel" placeholder="Enter phone number" className={FIELD} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="c-email" className={LABEL}>Email</label>
        <input id="c-email" name="email" type="email" placeholder="Enter email" className={FIELD} required />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="c-interest" className={LABEL}>I&apos;m interested in</label>
        <Select id="c-interest" name="interest" className={FIELD} defaultValue="">
          <option value="">Select a service (optional)</option>
          <optgroup label="Studio">
            <option>Podcast Studio</option>
            <option>VFX Podcast</option>
            <option>Monologue Shoot</option>
            <option>News Shoot</option>
            <option>Product Shoots</option>
          </optgroup>
          <optgroup label="IT Services">
            <option>Software Development</option>
            <option>Web Development</option>
            <option>Ecommerce Website Development</option>
            <option>SaaS Development</option>
            <option>Mobile Application Development</option>
            <option>UI/UX Designing</option>
            <option>Figma Designing</option>
            <option>Frontend Development</option>
            <option>Backend Development</option>
            <option>DevOps</option>
          </optgroup>
          <optgroup label="Digital Marketing">
            <option>Search Engine Optimization Service</option>
            <option>Social Media Marketing Service</option>
            <option>Performance Marketing Service</option>
            <option>Email Marketing Service</option>
            <option>WhatsApp Marketing Service</option>
            <option>Content Marketing Service</option>
            <option>Lead Generation</option>
            <option>Content Creation</option>
            <option>Shooting</option>
            <option>Editing</option>
          </optgroup>
          <optgroup label="Consultancy">
            <option>Consultancy</option>
          </optgroup>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="c-message" className={LABEL}>Message</label>
        <textarea
          id="c-message"
          name="message"
          placeholder="Enter message"
          rows={4}
          className={FIELD + " min-h-[110px] resize-none"}
          required
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group mt-1 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#E5312A] px-8 text-sm font-semibold text-white transition-colors hover:bg-[#cc2a24] disabled:cursor-not-allowed disabled:opacity-50 sm:w-fit"
      >
        {submitting ? "Sending…" : "Send Message"}
        {!submitting && <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />}
      </button>
    </form>
  );
}

export default function ContactPage() {
  const ready = useLoadAnim(60);
  // the map slips over the globe once the fly-in reaches the studio
  const [atStudio, setAtStudio] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [rewind, setRewind] = useState(0);

  return (
    <div className="min-h-screen bg-[#111111]">
      <Navbar />

      <section className="relative overflow-hidden pt-[80px]">
        {/* a low red glow, in the site's colour, behind the globe */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[-10%] left-0 h-[520px] w-[min(760px,100%)] rounded-full bg-[radial-gradient(closest-side,rgba(229,49,42,.14),transparent)]"
        />

        <div className="site-wrap relative pb-16 pt-10 sm:pb-24 sm:pt-14">
          {/* ── Heading ── */}
          <div className="mx-auto mb-14 flex max-w-2xl flex-col items-center gap-4 text-center sm:mb-16" style={slide(ready, 0)}>
            <h1 className="text-4xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-5xl">Get in touch</h1>
            <p className="max-w-xl text-balance text-sm leading-relaxed text-white/60 sm:text-base">
              Have a project in mind or want to book the studio?<br />Send us a message and we will reply within a few hours.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl items-start gap-x-12 gap-y-10 lg:grid-cols-2">
            {/* ── Reach us ── */}
            <div className="flex flex-col gap-6" style={slide(ready, 0.12)}>
              <h2 className="text-xl font-semibold text-white">Reach us</h2>

              <ul className="flex flex-col gap-4">
                {REACH.map(({ icon: Icon, label, value, href, ...rest }) => {
                  const body = (
                    <>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] transition-colors group-hover:border-[#E5312A]/40 group-hover:bg-[#E5312A]/10">
                        <Icon className="h-4 w-4 text-white/55 transition-colors group-hover:text-[#E5312A]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">{label}</span>
                        <span className="mt-0.5 block break-words text-sm font-medium leading-snug text-white">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          className="group flex items-start gap-3.5"
                          {...("external" in rest && rest.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-start gap-3.5">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* ── Form ── (sits right of both left blocks on wide screens, after "Reach us" on phones) */}
            <div
              className="rounded-2xl border border-white/10 bg-[#161616] p-6 sm:p-8 lg:row-span-2 lg:row-start-1 lg:col-start-2"
              style={slide(ready, 0.24)}
            >
              <div className="mb-5">
                <h2 className="text-lg font-semibold text-white">Send a message</h2>
              </div>
              <Dots />
              <div className="mt-5">
                <ContactForm />
              </div>
            </div>

            {/* ── Globe ── flies from the world to the studio as the page scrolls; its lower edge fades out */}
            <div className="relative mx-auto aspect-[16/10] w-full max-w-[580px] lg:mx-0" style={slide(ready, 0.36)}>
              <div
                className="absolute inset-0 overflow-hidden"
                // every edge fades out, so the map never ends in a hard line when it is zoomed in
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent), linear-gradient(to bottom, transparent, #000 8%, #000 68%, transparent)",
                  maskImage:
                    "linear-gradient(to right, transparent, #000 9%, #000 91%, transparent), linear-gradient(to bottom, transparent, #000 8%, #000 68%, transparent)",
                  WebkitMaskComposite: "source-in",
                  maskComposite: "intersect",
                }}
              >
                <StudioGlobe
                  className="absolute left-0 top-0"
                  rewindKey={rewind}
                  onStage={(st) => {
                    const at = st >= 4;
                    setAtStudio(at);
                    if (at) setMapLoaded(true);
                  }}
                />
              </div>
              {/* the real map, over the globe once we have flown in */}
              <div
                className={"absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-[#161616] transition-opacity duration-700 " + (atStudio ? "opacity-100" : "pointer-events-none opacity-0")}
                aria-hidden={!atStudio}
              >
                {mapLoaded && (
                  <iframe
                    title="Podversal Studio on the map"
                    src="https://maps.google.com/maps?q=NX+One+Tower+4+Greater+Noida+West+Uttar+Pradesh&output=embed&z=17"
                    className="h-full w-full border-0 [@media(pointer:coarse)]:pointer-events-none"
                    style={{ filter: "grayscale(1) invert(0.92) contrast(0.9)" }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    tabIndex={atStudio ? 0 : -1}
                  />
                )}
                <button
                  type="button"
                  onClick={() => setRewind((n) => n + 1)}
                  className="absolute left-3 top-3 inline-flex [@media(pointer:coarse)]:hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md transition-colors hover:bg-white/10"
                >
                  Back to globe
                </button>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md transition-colors hover:bg-white/10"
              >
                Get directions
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
