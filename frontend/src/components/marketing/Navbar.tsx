'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import dynamic from 'next/dynamic';
import Logo from '@/components/Logo';

const NAV_LINKS = [
  { label: 'Home',     href: '/',          section: null },
  { label: 'Pricing',  href: '/pricing',   section: null },
  { label: 'Our Work', href: '/our-work',  section: null },
  { label: 'Blog',     href: '/blog',      section: null },
  { label: 'About Us', href: '/about',     section: null },
  { label: 'Our Team', href: '/team',      section: null },
  { label: 'Contact',  href: '/contact',   section: null },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname                = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleAnchorClick = (e: React.MouseEvent, section: string | null) => {
    if (!section) return;
    if (pathname === '/') {
      e.preventDefault();
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMenuOpen(false);
    }
  };

  return (
    <nav className={`site-nav ${menuOpen ? 'menu-open' : ''} fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#111111] transition-all duration-300 ${
      scrolled
        ? 'border-b border-[#e5e5e5] dark:border-[#2a2a2a] shadow-[0_1px_16px_rgba(0,0,0,0.07)] dark:shadow-[0_1px_16px_rgba(0,0,0,0.35)]'
        : 'border-b border-transparent'
    }`}>
      <div className="site-wrap">
        <div className="flex items-center justify-between h-[80px]">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo height={50} adaptive />
          </Link>

          {/* Desktop Nav */}
          <div className="nav-pill hidden md:flex items-center">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.section)}
                aria-current={(link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)) ? 'page' : undefined}
                className="nav-link"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">

            <Link
              href="/contact"
              className="glow-btn"
            >
              <span className="glow-dots" aria-hidden />Book Now
            </Link>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <button className="p-2" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen
                ? <X    size={20} className="text-gray-900 dark:text-white" />
                : <Menu size={20} className="text-gray-900 dark:text-white" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <style>{`@keyframes menu-in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}@keyframes menu-item{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.m-menu,.m-menu *{animation:none!important}}`}</style>
      {menuOpen && (
        <>
          <button aria-label="Close menu" onClick={() => setMenuOpen(false)} className="md:hidden fixed inset-x-0 bottom-0 top-[80px] -z-10 bg-black/60 backdrop-blur-sm" />
          <div className="m-menu md:hidden absolute inset-x-0 top-full flex max-h-[calc(100dvh-80px)] flex-col overflow-y-auto border-t border-[#e5e5e5] bg-white px-5 pb-6 pt-3 shadow-[0_24px_48px_rgba(0,0,0,0.25)] dark:border-[#2a2a2a] dark:bg-[#111111]" style={{ animation: 'menu-in .25s ease-out' }}>
            <ul className="flex flex-col">
              {NAV_LINKS.map((link, i) => {
                const current = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <li key={link.href} className="border-b border-[#eee] last:border-0 dark:border-white/[0.07]" style={{ animation: `menu-item .35s ${60 + i * 45}ms ease-out both` }}>
                    <Link
                      href={link.href}
                      onClick={(e) => { handleAnchorClick(e, link.section); setMenuOpen(false); }}
                      aria-current={current ? 'page' : undefined}
                      className={`group flex items-center gap-4 px-1 py-3.5 transition-colors ${current ? 'text-gray-900 dark:text-white' : 'text-[#6b6b6b] hover:text-gray-900 dark:text-[#a0a0a0] dark:hover:text-white'}`}
                    >
                      <span className="flex-1 text-[1.15rem] font-medium tracking-tight">{link.label}</span>
                      {current
                        ? <span className="size-2 rounded-full bg-[#E5312A]" aria-hidden />
                        : <ArrowUpRight size={16} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-60" aria-hidden />}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5" style={{ animation: 'menu-item .35s 400ms ease-out both' }}>
              <Link href="/contact" className="glow-btn w-full" onClick={() => setMenuOpen(false)}>
                <span className="glow-dots" aria-hidden />Book Now
              </Link>
              <p className="mt-4 text-center text-xs text-[#8a8a8a]">Podcast &amp; video studio · Greater Noida West</p>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
