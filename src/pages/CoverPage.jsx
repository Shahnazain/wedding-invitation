import React from 'react';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { LaceOvalBackdrop, StarDivider, TulipCornerSpray } from '../components/FloralOrnaments';

/**
 * Page 1 — Deep oxblood-burgundy lace oval hero (inspired by Reference 1).
 * Features Arabic Bismillah, ornate tonal lace oval, striped ivory-burgundy tulips,
 * sweeping champagne-gold script names, and a delicate scroll-down cue.
 */
export function CoverPage({ onScrollNext }) {
  const { couple, cover } = weddingConfig;

  return (
    <article className="hero-oxblood-card" aria-label="Opening wedding invitation cover">
      {/* Delicate tonal lace oval + ambient glow */}
      <div className="hero-oxblood-glow" aria-hidden="true" />
      <LaceOvalBackdrop className="hero-lace-oval" />

      {/* Opposite-corner striped botanical tulips (Reference 1) */}
      <TulipCornerSpray className="hero-tulip hero-tulip--tr" />
      <TulipCornerSpray className="hero-tulip hero-tulip--bl" />

      <div className="hero-oxblood-content">
        <p className="bismillah-text hero-bismillah reveal reveal-1" lang="ar" dir="rtl">
          {cover.bismillah}
        </p>

        <p className="hero-lead reveal reveal-1">{cover.lead}</p>

        <p className="hero-subtitle reveal reveal-2">{cover.title}</p>

        <h1 className="hero-names reveal reveal-3" aria-label={`${couple.groomFirst} and ${couple.brideFirst}`}>
          <span className="hero-name hero-name--groom">{couple.groomFirst}</span>
          <span className="hero-and" aria-hidden="true">AND</span>
          <span className="hero-name hero-name--bride">{couple.brideFirst}</span>
        </h1>

        <div className="reveal reveal-4 hero-divider-wrap">
          <StarDivider tone="dark" />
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
    </article>
  );
}
