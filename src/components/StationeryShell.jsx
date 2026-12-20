import React from 'react';
import { PeonyCornerBranch } from './FloralOrnaments';

/**
 * Seamless editorial section band living inside the continuous parchment scroll.
 * Eliminates boxed PDF-like card edges while retaining delicate botanical framing.
 */
export function StationeryShell({
  children,
  pageId,
  className = '',
  innerClassName = '',
  cornerPlacement = 'none', // 'tl' | 'br' | 'both' | 'none'
}) {
  return (
    <div className={`scroll-band scroll-band--${pageId} ${className}`}>
      {(cornerPlacement === 'tl' || cornerPlacement === 'both') && (
        <PeonyCornerBranch className="band-peony band-peony--tl" />
      )}
      {(cornerPlacement === 'br' || cornerPlacement === 'both') && (
        <PeonyCornerBranch className="band-peony band-peony--br" />
      )}

      <div className={`scroll-band__content ${innerClassName}`}>{children}</div>
    </div>
  );
}
