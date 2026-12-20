import React from 'react';
import { FourPointStar, NotchedArchFrame, PeonyCornerBranch } from './FloralOrnaments';

/**
 * Luxury parchment-ivory stationery card with Reference-3-inspired notched-arch
 * champagne-gold frame, 4-point star sparkles, and deeply shaded burgundy peony branches.
 */
export function StationeryShell({
  children,
  pageId,
  className = '',
  innerClassName = '',
}) {
  return (
    <article
      className={`stationery-card stationery-card--${pageId} ${className}`}
      aria-label={`${pageId} invitation card`}
    >
      {/* Pure CSS warm watercolor parchment wash */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Reference-3 notched-arch champagne-gold frame */}
      <NotchedArchFrame />

      {/* Tiny 4-point gold star sparkles on frame side edges */}
      <FourPointStar className="frame-sparkle frame-sparkle--left" color="#C29D59" size={14} />
      <FourPointStar className="frame-sparkle frame-sparkle--right" color="#C29D59" size={14} />

      {/* Richly shaded burgundy peony branches in opposite corners */}
      <PeonyCornerBranch className="peony-corner--tl" />
      <PeonyCornerBranch className="peony-corner--br" />

      {/* Editorial content */}
      <div className={`stationery-content ${innerClassName}`}>{children}</div>
    </article>
  );
}
