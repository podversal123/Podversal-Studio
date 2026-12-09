'use client';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { ArrowUp } from 'lucide-react';type FLink = { label: string; href: string };

const TECH: FLink[] = [
  { label: 'Software Development', href: '/services/software-development' },
  { label: 'Web Development', href: '/services/website-development' },
  { label: 'Ecommerce Website Development', href: '/services/ecommerce-website-development' },
  { label: 'SaaS Development', href: '/services/saas-development' },
  { label: 'Mobile Application Development', href: '/services/mobile-app-development' },
  { label: 'UI/UX Designing', href: '/services/ui-ux-design' },
  { label: 'Figma Designing', href: '/services/figma-design' },
  { label: 'Frontend Development', href: '/services/frontend-development' },
  { label: 'Backend Development', href: '/services/backend-development' },
  { label: 'DevOps', href: '/services/devops' },
];
const MARKETING: FLink[] = [
  { label: 'Search Engine Optimization Service', href: '/services/seo-service' },
  { label: 'Social Media Marketing Service', href: '/services/social-media-management' },
  { label: 'Performance Marketing Service', href: '/services/performance-marketing' },
  { label: 'Email Marketing Service', href: '/services/email-marketing' },
  { label: 'WhatsApp Marketing Service', href: '/services/whatsapp-marketing' },
  { label: 'Content Marketing Service', href: '/services/content-marketing' },
  { label: 'Lead Generation', href: '/services/lead-generation' },
  { label: 'Content Creation', href: '/services/content-creation' },
  { label: 'Shooting', href: '/services/shooting' },
  { label: 'Editing', href: '/services/video-editing' },
];
const CONSULT: FLink[] = [{ label: 'Consultancy', href: '/services/consultancy' }];
const COMPANY: FLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Studio Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];
const LEGAL: FLink[] = [
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Refund Policy', href: '/refund-policy' },
];

const SOCIALS = [
  { label: 'YouTube', href: 'https://studio.youtube.com/channel/UCDpE8P1-l7zT8VyqoA3gRpw',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
  { label: 'Instagram', href: 'https://www.instagram.com/podversalhq?igsh=NGRveGs1ZTc2bWRu',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/podversal-studio/',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1CmPL6rWtj/',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
];

/** Whether the footer has been uncovered yet; the blocks fade in from blur when it is. */
const RevealContext = createContext(true);

function AnimatedContainer({ delay = 0.05, className, children }: { delay?: number; className?: string; children: ReactNode }) {
  const shown = useContext(RevealContext);
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ filter: 'blur(4px)', y: -8, opacity: 0 }}
      animate={shown ? { filter: 'blur(0px)', y: 0, opacity: 1 } : undefined}
      transition={{ delay, duration: 0.8 }}
    >
      {children}
    </motion.div>
  );
}

function FooterCol({ title, links, delay }: { title: string; links: FLink[]; delay: number }) {
  return (
    <AnimatedContainer delay={delay}>
      <h4 className="text-sm lg:text-base font-medium text-white mb-4 lg:mb-6">{title}</h4>
      <ul className="space-y-2.5 lg:space-y-4">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-sm lg:text-[15px] text-white/60 hover:text-white transition-colors">{l.label}</Link>
          </li>
        ))}
      </ul>
    </AnimatedContainer>
  );
}

export default function MarketingFooter() {
  const [showTop, setShowTop] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  // the footer is pinned, so "in view" is judged on its own box as the page scrolls off it
  const shown = useInView(footerRef, { once: true, amount: 0.08 });

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <RevealContext.Provider value={shown}>
      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/917827882058?text=Hi%2C%20I%20would%20like%20to%20book%20a%20studio%20session%20at%20Podversal%20Studio.%20Please%20share%20availability%20and%20pricing."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 group flex items-center gap-2.5"
      >
        <span className="hidden sm:block max-w-0 group-hover:max-w-[160px] overflow-hidden transition-all duration-300 ease-out">
          <span className="whitespace-nowrap bg-[#0a0a0a] text-white text-xs font-semibold px-3 py-1.5 rounded-sm">
            Chat with us
          </span>
        </span>
        <div className="relative w-14 h-14 bg-[#25D366] hover:bg-[#1ebe5d] rounded-full shadow-lg hover:shadow-[0_8px_32px_rgba(37,211,102,0.45)] transition-all duration-300 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white relative z-10" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.002 2.667C8.638 2.667 2.667 8.638 2.667 16c0 2.365.637 4.672 1.846 6.693L2.667 29.333l6.82-1.789A13.28 13.28 0 0016.002 29.333C23.365 29.333 29.333 23.362 29.333 16S23.365 2.667 16.002 2.667zm0 24.267a11.06 11.06 0 01-5.636-1.544l-.403-.24-4.047 1.062 1.08-3.94-.264-.418A11.02 11.02 0 014.987 16c0-6.07 4.945-11.013 11.015-11.013S27.02 9.93 27.02 16s-4.948 10.934-11.018 10.934zm6.05-8.24c-.33-.166-1.957-.966-2.261-1.076-.304-.11-.526-.165-.747.166-.22.33-.855 1.076-1.047 1.296-.193.22-.385.247-.715.083-.33-.165-1.392-.513-2.651-1.637-.98-.874-1.64-1.954-1.833-2.284-.192-.33-.02-.508.145-.672.148-.147.33-.385.496-.578.165-.193.22-.33.33-.55.11-.22.055-.413-.028-.579-.083-.165-.747-1.8-1.023-2.466-.27-.648-.545-.56-.748-.57a13.62 13.62 0 00-.636-.012c-.22 0-.578.083-.882.413-.303.33-1.158 1.132-1.158 2.76 0 1.628 1.186 3.202 1.35 3.422.166.22 2.336 3.566 5.659 4.998.79.342 1.407.546 1.888.699.793.252 1.515.217 2.086.132.636-.096 1.957-.8 2.233-1.572.275-.77.275-1.43.192-1.57-.082-.137-.303-.22-.633-.386z"/>
          </svg>
        </div>
      </a>

      {/* Scroll to top */}
      <button
        onClick={scrollTop}
        aria-label="Back to top"
        className={`group fixed bottom-[92px] right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/[0.07] text-white/80 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E5312A] hover:bg-[#E5312A] hover:text-white hover:shadow-[0_8px_28px_rgba(229,49,42,0.4)] ${
          showTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp size={18} strokeWidth={2.2} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>

      {/*
        Sticky reveal: on desktop the footer stays pinned to the bottom of the screen and the
        page scrolls away to uncover it. The clip-path keeps the fixed layer inside the footer's box.
      */}
      <footer
        ref={footerRef}
        className="relative w-full bg-[#0b0b0c] text-white lg:h-[max(100svh,740px)]"
        style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
      >
        <div className="w-full lg:fixed lg:bottom-0 lg:h-[max(100svh,740px)]">
          <div className="lg:sticky lg:top-[calc(100svh-max(100svh,740px))] lg:h-full">
            <div className="relative flex size-full flex-col justify-between border-t border-white/10">
              {/* Three soft diagonal beams of light behind the content */}
              <div aria-hidden className="absolute inset-0 isolate z-0 overflow-hidden contain-strict">
                <div className="absolute left-0 top-0 h-[1280px] w-[560px] -translate-y-[350px] -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,rgba(255,255,255,.07)_0,rgba(140,140,140,.025)_50%,rgba(255,255,255,.01)_80%)]" />
                <div className="absolute left-0 top-0 h-[1280px] w-[240px] [translate:5%_-50%] -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(255,255,255,.05)_0,rgba(255,255,255,.012)_80%,transparent_100%)]" />
                <div className="absolute left-0 top-0 h-[1280px] w-[240px] -translate-y-[350px] -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(229,49,42,.07)_0,rgba(229,49,42,.015)_80%,transparent_100%)]" />
              </div>
        <div className="site-wrap relative z-10 flex w-full flex-1 flex-col justify-between">

          {/* ── Links ── */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.3fr_1.25fr_1.3fr_0.9fr_1fr] gap-x-8 gap-y-10 py-10 lg:my-auto lg:pt-28 lg:pb-8">
            <AnimatedContainer delay={0.1} className="col-span-2 md:col-span-4 lg:col-span-1">
              <Logo height={52} />
              <p className="mt-6 text-sm lg:text-[15px] text-white/60 leading-relaxed max-w-[300px]">
                A tech and digital marketing team with its own studio in Greater Noida West.
              </p>
              <address className="mt-5 not-italic text-sm lg:text-[15px] text-white/50 leading-relaxed max-w-[280px]">
                NX One, Tower 4, Greater Noida West, Uttar Pradesh, 201306
              </address>
              <div className="mt-7 flex items-center gap-2.5">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 hover:border-[#E5312A] hover:bg-[#E5312A] hover:text-white transition-colors"
                  >
                    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </AnimatedContainer>

            <FooterCol title="IT Services" links={TECH} delay={0.2} />
            <FooterCol title="Digital Marketing" links={MARKETING} delay={0.3} />
            <FooterCol title="Company" links={COMPANY} delay={0.4} />
            <div className="flex flex-col gap-8">
              <FooterCol title="Consultancy" links={CONSULT} delay={0.5} />
              <FooterCol title="Legal" links={LEGAL} delay={0.6} />
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 py-5 pr-16 sm:pr-0 border-t border-white/10">
            <p className="text-xs text-white/45 leading-relaxed">
              © {new Date().getFullYear()} Podversal Studio · A Unit Krishiyug Technologies Pvt. Ltd. All rights reserved.
            </p>
          </div>
        </div>
            </div>
          </div>
        </div>
      </footer>
    </RevealContext.Provider>
  );
}
