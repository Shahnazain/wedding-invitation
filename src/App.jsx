import React, { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig } from './config/weddingConfig';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { CoverPage } from './pages/CoverPage';
import { CoupleDatePage } from './pages/CoupleDatePage';
import { FamiliesPage } from './pages/FamiliesPage';
import { CountdownVenuePage } from './pages/CountdownVenuePage';

function getPageIndexFromPath(pathname) {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = weddingConfig.pages.findIndex((p) => p.path === normalized);
  return match >= 0 ? match : 0;
}

export default function App() {
  const initialIndex = getPageIndexFromPath(window.location.pathname);

  // Show the sealed envelope first on '/'; direct deep-links skip straight to the content
  const [envelopeOpen, setEnvelopeOpen] = useState(() => initialIndex > 0);
  const [envelopeExiting, setEnvelopeExiting] = useState(false);
  const [visibleSections, setVisibleSections] = useState(() => new Set([0, initialIndex]));
  const sectionRefs = useRef([]);
  const progressBarRef = useRef(null);

  // Lock body scroll while the sealed envelope covers the viewport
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

  // Scroll to deep-linked section on initial load if applicable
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

  // IntersectionObserver for smooth scroll-reveal animations (low threshold for short mobile screens)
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

  const sections = [
    {
      id: weddingConfig.pages[0].id,
      node: <CoverPage onScrollNext={() => scrollToSection(1)} />,
    },
    {
      id: weddingConfig.pages[1].id,
      node: <CoupleDatePage />,
    },
    {
      id: weddingConfig.pages[2].id,
      node: <FamiliesPage />,
    },
    {
      id: weddingConfig.pages[3].id,
      node: <CountdownVenuePage onReplayEnvelope={handleReplayEnvelope} />,
    },
  ];

  return (
    <div className="folio-viewport">
      {/* Razor-thin champagne-gold scroll progress indicator */}
      {envelopeOpen && (
        <div className="scroll-progress-track" aria-hidden="true">
          <div ref={progressBarRef} className="scroll-progress-fill" />
        </div>
      )}

      {/* Subtle architectural burgundy backdrop weave */}
      <div className="folio-aura" aria-hidden="true" />

      {/* Interactive sealed 3D envelope gatekeeper */}
      {!envelopeOpen && (
        <EnvelopeIntro
          onOpened={handleEnvelopeOpened}
          isExiting={envelopeExiting}
        />
      )}

      {/* Complete scrollable wedding invitation suite (revealed after opening envelope) */}
      <main
        className={`folio-stage folio-stage--scroll ${envelopeOpen ? 'is-revealed' : 'is-hidden'}`}
        aria-hidden={!envelopeOpen}
      >
        {sections.map((section, idx) => {
          const isVisible = envelopeOpen && visibleSections.has(idx);
          const isLast = idx === sections.length - 1;

          return (
            <React.Fragment key={section.id}>
              <section
                id={section.id}
                ref={(el) => {
                  sectionRefs.current[idx] = el;
                }}
                data-section-index={idx}
                aria-label={weddingConfig.pages[idx].ariaLabel}
                className={`folio-section ${isVisible ? 'is-visible' : ''} ${idx === 0 ? 'folio-section--hero' : ''}`}
              >
                {section.node}
              </section>

              {!isLast && (
                <div className="folio-section-connector" aria-hidden="true">
                  <span className="folio-section-connector__line" />
                  <span className="folio-section-connector__diamond" />
                  <span className="folio-section-connector__line" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </main>
    </div>
  );
}
