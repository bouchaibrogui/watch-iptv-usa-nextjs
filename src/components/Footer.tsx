import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { PlayMark } from '@/components/CtaPair';

export default function Footer() {
  return (
    <footer className="bg-charcoal-deep text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center lg:flex-row lg:justify-between lg:text-left">
        <div className="max-w-xl">
          <p className="flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-[0.25em] text-teal-light lg:justify-start">
            <PlayMark className="h-4 w-4 text-accent" /> Try before you pay
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white">Watch it tonight, free. Decide after.</h2>
          <p className="mt-2 text-slate-300">
            Test every channel, every movie and every game free for 24 hours — no card details needed. Pay only when you are 100% convinced.
          </p>
        </div>
        <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="w-full max-w-sm" />
      </div>
      <p className="border-t border-white/10 px-4 pb-2 pt-4 text-center text-xs text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ WhatsApp support</p>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-2xl bg-white px-3 py-2">
            <Image src="/logo-watch-iptv-usa.svg" alt="Watch IPTV USA logo" width={190} height={43} className="h-10 w-auto" loading="lazy" />
          </span>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Watch IPTV in the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
        </div>
        <nav aria-label="Watch">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Watch</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/install" className="hover:text-white">How to install</Link></li>
            <li><Link href="/blog" className="hover:text-white">Watch guides</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Support</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="font-bold text-teal-light hover:text-white">Start your free 24-hour trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/about" className="hover:text-white">About Watch IPTV USA</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Legal &amp; contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of service</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><a href={waLink('hello watch-iptv-usa.com, I need help.')} className="hover:text-white">WhatsApp — free trial &amp; support</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-slate-400">
        © 2026 Watch IPTV USA. All rights reserved. Watch IPTV USA is a general IPTV guide website and is not affiliated with, endorsed by, or connected to any IPTV provider, channel owner, or streaming service. All trademarks belong to their respective owners.
      </div>
    </footer>
  );
}
