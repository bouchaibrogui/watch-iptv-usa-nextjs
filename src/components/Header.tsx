'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import { PlayMark } from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'Watch' },
  { href: '/plans', label: 'Plans' },
  { href: '/install', label: 'Install' },
  { href: '/reseller', label: 'Reseller' },
  { href: '/blog', label: 'Guides' },
  { href: '/contact', label: 'Contact' },
];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex w-full flex-col gap-1.5 sm:w-44">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-extrabold sm:text-sm">
        <PlayMark className="h-3.5 w-3.5" />
        BUY NOW
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="flex items-center justify-center gap-1.5 rounded-full border-2 border-teal/40 bg-white px-4 py-2 text-xs font-extrabold text-charcoal-deep hover:border-teal sm:text-sm"
      >
        FREE TRIAL
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-charcoal-deep px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        <PlayMark className="h-4 w-4 text-accent" />
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold text-accent">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Watch IPTV USA home">
            <Image src="/logo-watch-iptv-usa.svg" alt="Watch IPTV USA logo" width={190} height={43} className="h-9 w-auto sm:h-10" priority />
          </Link>
          <nav className="hidden items-center gap-1 rounded-full bg-teal-pale/70 p-1 lg:flex" aria-label="Main navigation">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-full px-4 py-2 font-display text-sm font-bold ${pathname === n.href ? 'bg-charcoal-deep text-white' : 'text-charcoal hover:bg-white'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden sm:block">
            <HeaderCtas />
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-full border-2 border-teal/30 px-3 py-2 font-bold text-charcoal-deep lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
        {open && (
          <nav className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden" aria-label="Mobile navigation">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 font-display font-bold text-charcoal-deep hover:bg-teal-pale/60">
                {n.label}
              </Link>
            ))}
            <div className="mt-3">
              <HeaderCtas onNavigate={() => setOpen(false)} />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
