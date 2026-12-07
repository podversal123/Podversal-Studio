'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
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
            <Logo height={72} adaptive />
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
            <button className="p-2" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen
                ? <X    size={20} className="text-gray-900 dark:text-white" />
                : <Menu size={20} className="text-gray-900 dark:text-white" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-[#111111] border-t border-[#e5e5e5] dark:border-[#2a2a2a]">
          <div className="px-4 py-3 space-y-0.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => { handleAnchorClick(e, link.section); setMenuOpen(false); }}
                className="block px-3 py-2.5 text-sm font-medium text-[#6b6b6b] dark:text-[#b0b0b0] hover:text-gray-900 dark:hover:text-white hover:bg-[#f5f5f5] dark:hover:bg-[#181818] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-[#e5e5e5] dark:border-[#2a2a2a] mt-1">
              <Link href="/contact" className="glow-btn w-full" onClick={() => setMenuOpen(false)}>
                <span className="glow-dots" aria-hidden />Book Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
