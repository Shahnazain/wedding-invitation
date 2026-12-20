import React from 'react';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { LaceOvalBackdrop, StarDivider, TulipCornerSpray } from '../components/FloralOrnaments';

/**
 * Page 1 (after envelope) — Deep oxblood-burgundy velvet hero.
 * Preserves the tall portrait lace oval shape around Afzal AND Afeefa,
 * with Bismillah, lead line, invitation message, and scroll cue outside it.
 */
export function CoverPage({ onScrollNext }) {
  const { couple, cover } = weddingConfig;

  return (
    <article className="hero-oxblood-card" aria-label="Opening wedding invitation cover">
      <div className="hero-oxblood-glow" aria-hidden="true" />

      <TulipCornerSpray className="hero-tulip hero-tulip--tr" />
      <TulipCornerSpray className="hero-tulip hero-tulip--bl" />

      <div className="hero-oxblood-content">
        <header className="hero-outside-top reveal reveal-1">
          <p className="bismillah-text hero-bismillah" lang="ar" dir="rtl">
            {cover.bismillah}
          </p>
          <p className="hero-lead">{cover.lead}</p>
        </header>

        {/* Names exclusively inside the original tall portrait lace oval */}
        <div className="hero-oval-wrap reveal reveal-2">
          <LaceOvalBackdrop className="hero-oval-svg" />
          <h1 className="hero-names" aria-label={`${couple.groomShort} and ${couple.brideShort}`}>
            <span className="hero-name hero-name--groom">{couple.groomShort}</span>
            <span className="hero-and" aria-hidden="true">AND</span>
            <span className="hero-name hero-name--bride">{couple.brideShort}</span>
          </h1>
        </div>

        <div className="hero-outside-bottom">
          <div className="reveal reveal-3 hero-divider-wrap">
            <StarDivider tone="dark" compact />
          </div>

          <p className="hero-copy reveal reveal-4">
            {cover.invitationLine1}
            <br />
            {cover.invitationLine2}
          </p>

          <button
            type="button"
            className="scroll-cue reveal reveal-5"
            onClick={onScrollNext}
            aria-label="Scroll down to view wedding date and details"
          >
            <span className="scroll-cue__label">{cover.scrollHint}</span>
            <span className="scroll-cue__line" aria-hidden="true" />
            <ChevronDown size={15} strokeWidth={1.5} className="scroll-cue__chevron" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
