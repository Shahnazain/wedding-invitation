import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { weddingConfig } from './config/weddingConfig';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { CoverPage } from './pages/CoverPage';
import { CoupleDatePage } from './pages/CoupleDatePage';
import { FamiliesPage } from './pages/FamiliesPage';
import { CountdownVenuePage } from './pages/CountdownVenuePage';
import { FloralDivider, StarDivider, TulipCornerSpray } from './components/FloralOrnaments';

function getPageIndexFromPath(pathname) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = weddingConfig.pages.findIndex((p) => p.path === normalized);
  return match >= 0 ? match : 0;
}

export default function App() {
  const initialIndex = getPageIndexFromPath(window.location.pathname);

  const [envelopeOpen, setEnvelopeOpen] = useState(() => initialIndex > 0);
  const [envelopeExiting, setEnvelopeExiting] = useState(false);
  const [visibleSections, setVisibleSections] = useState(() => new Set([0, initialIndex]));
  const sectionRefs = useRef([]);
  const progressBarRef = useRef(null);

  useEffect(() => {
    if (!envelopeOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [envelopeOpen]);

  const handleEnvelopeOpened = useCallback(() => {
    setEnvelopeExiting(true);
    window.scrollTo({ top: 0, behavior: 'auto' });

    window.setTimeout(() => {
      setEnvelopeOpen(true);
      setEnvelopeExiting(false);
      setVisibleSections((prev) => {
        const next = new Set(prev);
        next.add(0);
        return next;
      });
    }, 480);
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      setEnvelopeOpen(false);
      setEnvelopeExiting(false);
      if (window.location.pathname !== '/') {
        window.history.replaceState({}, '', '/');
      }
    }, 350);
  }, []);

  const scrollToSection = useCallback((idx, behavior = 'smooth') => {
    const el = sectionRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({ behavior, block: 'start' });
  }, []);

  useEffect(() => {
    if (envelopeOpen && initialIndex > 0) {
      window.requestAnimationFrame(() => {
        scrollToSection(initialIndex, 'auto');
      });
    }
  }, [envelopeOpen, initialIndex, scrollToSection]);

  // GPU-accelerated razor-thin top gold scroll progress hairline
  useEffect(() => {
    if (!envelopeOpen) return undefined;

    let rafId = 0;
    const updateProgress = () => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateProgress();
        rafId = 0;
      });
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [envelopeOpen]);

  // Smooth scroll-reveal observer across all flowing sections
  useEffect(() => {
    if (!envelopeOpen) return undefined;

    const nodes = sectionRefs.current.filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number(entry.target.dataset.sectionIndex);
          if (Number.isNaN(idx)) return;
          setVisibleSections((prev) => {
            if (prev.has(idx)) return prev;
            const next = new Set(prev);
            next.add(idx);
            return next;
          });
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -4% 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [envelopeOpen]);

  const { closing } = weddingConfig;

  return (
    <div className="folio-viewport folio-viewport--seamless">
      {envelopeOpen && (
        <div className="scroll-progress-track" aria-hidden="true">
          <div ref={progressBarRef} className="scroll-progress-fill" />
        </div>
      )}

      {!envelopeOpen && (
        <EnvelopeIntro
          onOpened={handleEnvelopeOpened}
          isExiting={envelopeExiting}
        />
      )}

      <main
        className={`seamless-flow ${envelopeOpen ? 'is-revealed' : 'is-hidden'}`}
        aria-hidden={!envelopeOpen}
      >
        {/* Full-bleed oxblood-burgundy hero */}
        <section
          id="cover"
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          data-section-index={0}
          aria-label={weddingConfig.pages[0].ariaLabel}
          className={`folio-section folio-section--hero ${envelopeOpen && visibleSections.has(0) ? 'is-visible' : ''}`}
        >
          <CoverPage onScrollNext={() => scrollToSection(1)} />
        </section>

        {/* Graceful organic arch curve blending oxblood hero into continuous parchment scroll */}
        <div className="section-wave section-wave--to-parchment" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <path d="M0,0 C360,82 1080,82 1440,0 L1440,86 L0,86 Z" fill="#FCF6F0" />
            <path d="M0,0 C360,82 1080,82 1440,0" fill="none" stroke="#C29D59" strokeWidth="1.5" opacity="0.65" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        {/* ONE continuous seamless warm parchment-blush canvas holding Pages 2, 3 & 4 */}
        <div className="parchment-canvas">
          <div className="parchment-wash" aria-hidden="true" />
          <div className="parchment-side-lines" aria-hidden="true" />

          <section
            id="couple"
            ref={(el) => {
              sectionRefs.current[1] = el;
            }}
            data-section-index={1}
            aria-label={weddingConfig.pages[1].ariaLabel}
            className={`folio-section ${envelopeOpen && visibleSections.has(1) ? 'is-visible' : ''}`}
          >
            <CoupleDatePage />
          </section>

          {/* Serene full-bleed oxblood-burgundy Quranic verse interlude with double gold border */}
          <aside className="verse-interlude" aria-label="Quranic verse from Surah Ar-Rum 30:21">
            <div className="verse-border-accent verse-border-accent--top" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>
            <div className="verse-interlude__inner">
              <p className="verse-interlude__arabic" lang="ar" dir="rtl">
                {weddingConfig.verse.arabic}
              </p>
              <StarDivider tone="dark" compact />
              <p className="verse-interlude__translation">
                &ldquo;{weddingConfig.verse.translation}&rdquo;
              </p>
              <p className="verse-interlude__ref">{weddingConfig.verse.reference}</p>
            </div>
            <div className="verse-border-accent verse-border-accent--bottom" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>
          </aside>

          <section
            id="families"
            ref={(el) => {
              sectionRefs.current[2] = el;
            }}
            data-section-index={2}
            aria-label={weddingConfig.pages[2].ariaLabel}
            className={`folio-section ${envelopeOpen && visibleSections.has(2) ? 'is-visible' : ''}`}
          >
            <FamiliesPage />
          </section>

          {/* Refined full-width champagne-gold section border between Families and Countdown & Venue */}
          <div className="section-gold-border" aria-hidden="true">
            <div className="section-gold-border__line" />
            <div className="section-gold-border__ornament">
              <FloralDivider compact />
            </div>
            <div className="section-gold-border__line section-gold-border__line--double" />
          </div>

          <section
            id="venue"
            ref={(el) => {
              sectionRefs.current[3] = el;
            }}
            data-section-index={3}
            aria-label={weddingConfig.pages[3].ariaLabel}
            className={`folio-section ${envelopeOpen && visibleSections.has(3) ? 'is-visible' : ''}`}
          >
            <CountdownVenuePage />
          </section>
        </div>

        {/* Seamless inverted arch curve blending parchment back into deep oxblood closing footer */}
        <div className="section-wave section-wave--to-oxblood" aria-hidden="true">
          <svg viewBox="0 0 1440 86" preserveAspectRatio="none">
            <path d="M0,86 C360,4 1080,4 1440,86 L1440,86 L0,86 Z" fill="#2A050E" />
            <path d="M0,86 C360,4 1080,4 1440,86" fill="none" stroke="#C29D59" strokeWidth="1.5" opacity="0.6" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        {/* Full-bleed deep oxblood-burgundy closing band bookending the invitation */}
        <footer className="closing-oxblood-footer">
          <TulipCornerSpray className="footer-tulip footer-tulip--bl" />
          <TulipCornerSpray className="footer-tulip footer-tulip--br" />

          <div className="closing-oxblood-inner">
            <StarDivider tone="dark" compact />
            <p className="closing-oxblood-message">
              {closing.messageLine1}
              <br />
              {closing.messageLine2}
            </p>
            <p className="closing-oxblood-signature">{closing.signature}</p>

            <button
              type="button"
              className="replay-envelope-link replay-envelope-link--dark"
              onClick={handleReplayEnvelope}
            >
              <RotateCcw size={12} strokeWidth={1.5} aria-hidden="true" />
              <span>Open Envelope Again</span>
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
