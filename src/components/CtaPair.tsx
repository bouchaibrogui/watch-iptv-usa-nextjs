import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

export function PlayMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.53.85l10.2-6.5a1 1 0 0 0 0-1.7L9.53 4.65A1 1 0 0 0 8 5.5z" />
    </svg>
  );
}
export const BoltMark = PlayMark;

/**
 * Stacked Buy + Free Trial CTA pair — Buy ALWAYS on top, Trial directly
 * underneath, same width. Used by every CTA group on the site (hero,
 * pricing, footer, article CTAs, install/reseller pages). The sticky
 * banner stays trial-only. buyHref lets pricing/reseller pass a
 * plan-specific WhatsApp message.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  buyHref,
  dark = false,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  buyHref?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={buyHref || BUY_LINK} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-extrabold">
        <PlayMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-extrabold transition ${
          dark
            ? 'border-2 border-white/50 text-white hover:border-white hover:bg-white/10'
            : 'border-2 border-teal/40 bg-white text-charcoal-deep hover:border-teal'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
