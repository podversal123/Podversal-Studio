"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { CheckCircle2, Clock } from "lucide-react";
import Navbar from "@/components/marketing/Navbar";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import axios from "axios";

// This site's own booking routes (src/app/api/studio-booking), not the Render backend.
const api = axios.create({ baseURL: "/api", timeout: 15000 });

interface Service {
  code: string;
  name: string;
  minHours: number;
}
interface Slot {
  startsAt: string;
  label: string;
  maxHours: number;
  nextDay: boolean;
}
interface Availability {
  slots: Slot[];
}
interface Booked {
  ref: string;
  service: string;
  startsAt: string;
  hours: number;
  holdUntil: string;
}

/** The names used elsewhere on the site, so a visitor sees the same words everywhere. */
const SHOWN: Record<string, string> = {
  podcast: "Podcast Studio",
  vfx: "VFX Podcast",
  monologue: "Monologue Shoot",
  news: "News Shoot",
  product: "Product Shoots",
};

const FIELD =
  "w-full rounded-xl border border-white/10 bg-[#1b1b1b] px-4 py-2.5 text-sm text-white placeholder:text-white/35 outline-none transition-all duration-200 focus:border-[#E5312A]/70 focus:ring-2 focus:ring-[#E5312A]/15";
const LABEL = "text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50";
const MAX_DAYS = 180;

const ymd = (d: Date) => d.toLocaleDateString("en-CA");
const problem = (err: any, fallback: string): string => {
  const m = err?.response?.data?.message;
  return Array.isArray(m) ? m.join(" ") : typeof m === "string" ? m : fallback;
};

export default function BookPage() {
  const today = useMemo(() => ymd(new Date()), []);
  const last = useMemo(() => ymd(new Date(Date.now() + MAX_DAYS * 86_400_000)), []);

  const [services, setServices] = useState<Service[] | null>(null);
  const [unavailable, setUnavailable] = useState<string | null>(null);
  const [service, setService] = useState("");
  const [date, setDate] = useState(today);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [start, setStart] = useState("");
  const [hours, setHours] = useState(1);
  const [busy, setBusy] = useState(false);
  const [booked, setBooked] = useState<Booked | null>(null);

  useEffect(() => {
    api
      .get<Service[]>("/studio-booking/services")
      .then((r) => {
        setServices(r.data);
        setService(r.data[0]?.code ?? "");
      })
      .catch((e) => setUnavailable(problem(e, "Online booking is not available right now. Please contact us.")));
  }, []);

  useEffect(() => {
    if (!service || !date) return;
    let current = true;
    setLoadingSlots(true);
    setStart("");
    api
      .get<Availability>("/studio-booking/availability", { params: { date, service } })
      .then((r) => current && setSlots(r.data.slots))
      .catch((e) => {
        if (!current) return;
        setSlots([]);
        toast.error(problem(e, "Could not load the available times."));
      })
      .finally(() => current && setLoadingSlots(false));
    return () => {
      current = false;
    };
  }, [service, date]);

  const minHours = services?.find((s) => s.code === service)?.minHours ?? 1;
  const picked = slots?.find((s) => s.startsAt === start);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!picked) return;
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const r = await api.post<Booked>("/studio-booking", {
        service,
        startsAt: picked.startsAt,
        hours,
        name: fd.get("name"),
        phone: fd.get("phone"),
        email: fd.get("email"),
        note: fd.get("note"),
      });
      setBooked(r.data);
    } catch (err: any) {
      toast.error(problem(err, "Something went wrong. Please try again."));
      // A taken time means the list is out of date: load it again.
      if (err?.response?.status === 409) {
        setStart("");
        setSlots(null);
        const r = await api
          .get<Availability>("/studio-booking/availability", { params: { date, service } })
          .catch(() => null);
        setSlots(r?.data.slots ?? []);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#111111]">
      <Navbar />
      <section className="site-wrap pb-20 pt-[110px] sm:pt-[130px]">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h1 className="text-4xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-5xl">Book the studio</h1>
          <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
            Pick a service and a time. We hold it for you for 24 hours while our team confirms it.
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/45">
            <Clock className="h-3.5 w-3.5" /> Open 6:00 AM to 2:00 AM, 7 days a week
          </p>
        </div>

        <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-[#161616] p-6 sm:p-8">
          {unavailable ? (
            <div className="text-center">
              <p className="text-sm text-white/70">{unavailable}</p>
              <Link href="/contact" className="glow-btn mt-5 inline-flex">Contact us</Link>
            </div>
          ) : booked ? (
            <div className="flex flex-col items-center gap-3 text-center">
              <CheckCircle2 className="h-10 w-10 text-[#E5312A]" />
              <h2 className="text-xl font-semibold text-white">Request received</h2>
              <p className="text-sm text-white/70">
                {SHOWN[service] ?? booked.service} for {booked.hours} {booked.hours === 1 ? "hour" : "hours"} on{" "}
                {new Date(booked.startsAt).toLocaleString("en-IN", {
                  timeZone: "Asia/Kolkata",
                  dateStyle: "full",
                  timeStyle: "short",
                })}
              </p>
              <p className="text-sm text-white/70">
                Your reference is <span className="font-semibold text-white">{booked.ref}</span>. We will confirm it
                soon, and email you if you gave an address.
              </p>
              <Link href="/" className="glow-btn mt-2 inline-flex">Back to home</Link>
            </div>
          ) : !services ? (
            <p className="text-center text-sm text-white/60">Loading…</p>
          ) : (
            <form onSubmit={(e) => void submit(e)} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="b-service" className={LABEL}>Service</label>
                  <select id="b-service" value={service} onChange={(e) => setService(e.target.value)} className={FIELD}>
                    {services.map((s) => (
                      <option key={s.code} value={s.code}>
                        {SHOWN[s.code] ?? s.name} (min {s.minHours} {s.minHours === 1 ? "hour" : "hours"})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="b-date" className={LABEL}>Date</label>
                  <input
                    id="b-date"
                    type="date"
                    value={date}
                    min={today}
                    max={last}
                    onChange={(e) => e.target.value && setDate(e.target.value)}
                    className={FIELD}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className={LABEL}>Start time</span>
                {loadingSlots || slots === null ? (
                  <p className="text-sm text-white/50">Checking the calendar…</p>
                ) : slots.length === 0 ? (
                  <p className="text-sm text-white/60">Nothing is free for this service on that day. Please try another date.</p>
                ) : (
                  <div className="flex max-h-56 flex-wrap gap-2 overflow-y-auto" role="radiogroup" aria-label="Start time">
                    {slots.map((s) => (
                      <button
                        key={s.startsAt}
                        type="button"
                        role="radio"
                        aria-checked={start === s.startsAt}
                        onClick={() => {
                          setStart(s.startsAt);
                          setHours(minHours);
                        }}
                        className={
                          "rounded-lg border px-3 py-1.5 text-sm transition-colors " +
                          (start === s.startsAt
                            ? "border-[#E5312A] bg-[#E5312A]/15 text-white"
                            : "border-white/10 bg-[#1b1b1b] text-white/75 hover:border-white/30")
                        }
                      >
                        {s.label}
                        {s.nextDay && <span className="ml-1 text-[10px] text-white/45">next day</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {picked && (
                <div className="flex flex-col gap-2 sm:max-w-[240px]">
                  <label htmlFor="b-hours" className={LABEL}>How long</label>
                  <select id="b-hours" value={hours} onChange={(e) => setHours(Number(e.target.value))} className={FIELD}>
                    {Array.from({ length: picked.maxHours - minHours + 1 }, (_, i) => minHours + i).map((h) => (
                      <option key={h} value={h}>
                        {h} {h === 1 ? "hour" : "hours"}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="b-name" className={LABEL}>Name</label>
                  <input id="b-name" name="name" type="text" maxLength={80} className={FIELD} placeholder="Enter name" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="b-phone" className={LABEL}>Phone</label>
                  <input id="b-phone" name="phone" type="tel" className={FIELD} placeholder="Enter phone number" required pattern="[+0-9 \-]{10,16}" title="Enter a 10-digit mobile number" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="b-email" className={LABEL}>Email</label>
                <input id="b-email" name="email" type="email" className={FIELD} placeholder="Enter email" required />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="b-note" className={LABEL}>Anything we should know (optional)</label>
                <textarea id="b-note" name="note" rows={3} maxLength={1000} className={FIELD + " resize-none"} />
              </div>

              <button type="submit" disabled={!picked || busy} className="glow-btn mt-1 self-start disabled:cursor-not-allowed disabled:opacity-50">
                {busy ? "Sending…" : "Request this time"}
              </button>
              <p className="text-xs text-white/40">
                This is a request, not a payment. Our team confirms it, and the time is held for you for 24 hours.
              </p>
            </form>
          )}
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}
