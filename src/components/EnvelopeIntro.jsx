import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { FourPointStar, LaceOvalBackdrop, TulipCornerSpray } from './FloralOrnaments';

/**
 * Full-screen interactive sealed burgundy wedding envelope.
 * Guests tap the antique gold wax seal (or button) to unfold the 3D flap,
 * watch the cream invitation card glide upward, and reveal the scrollable website.
 */
export function EnvelopeIntro({ onOpened, isExiting = false }) {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'opening' | 'done'
  const { couple, cover, saveTheDate } = weddingConfig;

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
  };

  useEffect(() => {
    if (stage !== 'opening') return undefined;

    const timer = window.setTimeout(() => {
      setStage('done');
      onOpened();
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [stage, onOpened]);

  return (
    <div
      className={`envelope-overlay ${stage === 'opening' ? 'is-opening' : ''} ${isExiting ? 'is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation envelope"
    >
      {/* Ornate tonal lace oval + corner tulips inspired by Reference 1 */}
      <LaceOvalBackdrop className="envelope-lace" />
      <TulipCornerSpray className="envelope-tulip envelope-tulip--bl" />
      <TulipCornerSpray className="envelope-tulip envelope-tulip--tr" />

      <div className="envelope-stage">
        <header className="envelope-header">
          <p className="bismillah-text envelope-bismillah" lang="ar" dir="rtl">
            {cover.bismillah}
          </p>
          <p className="label-upper envelope-lead">{cover.lead}</p>
        </header>

        {/* Interactive 3D Envelope */}
        <button
          type="button"
          className="envelope-button"
          onClick={handleOpen}
          disabled={stage !== 'sealed'}
          aria-label={`Open wedding invitation for ${couple.groomFirst} and ${couple.brideFirst}`}
        >
          <div className="envelope-shadow" aria-hidden="true" />

          <div className="envelope-body">
            {/* Back interior burgundy panel */}
            <div className="envelope-back" aria-hidden="true">
              <div className="envelope-liner" />
            </div>

            {/* Cream invitation card that glides upward out of the pocket */}
            <div className="envelope-letter" aria-hidden="true">
              <div className="envelope-letter__inner">
                <FourPointStar color="#C29D59" size={11} />
                <span className="envelope-letter__label">Wedding Invitation</span>
                <span className="envelope-letter__names">
                  {couple.groomShort}
                  <br />
                  <small>&amp;</small>
                  <br />
                  {couple.brideShort}
                </span>
                <span className="envelope-letter__date">{saveTheDate.fullGregorian}</span>
              </div>
            </div>

            {/* Front pocket flaps (left, right, bottom) */}
            <div className="envelope-flap-left" aria-hidden="true" />
            <div className="envelope-flap-right" aria-hidden="true" />
            <div className="envelope-flap-bottom" aria-hidden="true" />

            {/* Subtle champagne-gold diagonal trim lines on pocket */}
            <svg
              className="envelope-pocket-trim"
              viewBox="0 0 340 220"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path d="M0 220 L170 96 L340 220" stroke="#DEC38A" strokeWidth="0.9" opacity="0.46" />
              <path d="M0 0 L170 122 L340 0" stroke="#DEC38A" strokeWidth="0.55" opacity="0.22" />
            </svg>

            {/* 3D Top triangular closing flap */}
            <div className="envelope-flap-top" aria-hidden="true">
              <svg
                className="envelope-flap-top__svg"
                viewBox="0 0 340 132"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="flapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#5D1325" />
                    <stop offset="65%" stopColor="#460B19" />
                    <stop offset="100%" stopColor="#350712" />
                  </linearGradient>
                </defs>
                <polygon points="0,0 340,0 170,128" fill="url(#flapGrad)" />
                <polyline
                  points="14,5 170,119 326,5"
                  fill="none"
                  stroke="#DEC38A"
                  strokeWidth="1"
                  opacity="0.55"
                />
              </svg>
            </div>

            {/* Antique champagne-gold embossed wax seal */}
            <div className="wax-seal" aria-hidden="true">
              <div className="wax-seal__ring">
                <span className="wax-seal__monogram">A&amp;A</span>
              </div>
              <span className="wax-seal__pulse" />
            </div>
          </div>
        </button>

        {/* Minimal prompt below the sealed envelope */}
        <footer className="envelope-footer">
          <p className="envelope-couple-hint">
            <span>{couple.groomShort}</span>
            <span className="envelope-couple-hint__amp">&amp;</span>
            <span>{couple.brideShort}</span>
          </p>
          <p className="envelope-tap-prompt">
            <FourPointStar color="#DEC38A" size={9} />
            <span>{stage === 'sealed' ? cover.tapPrompt : 'Opening…'}</span>
            <FourPointStar color="#DEC38A" size={9} />
          </p>
        </footer>
      </div>
    </div>
  );
}

