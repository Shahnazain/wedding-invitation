import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useCountdown } from '../hooks/useCountdown';
import { StationeryShell } from '../components/StationeryShell';
import { FloralDivider, FloralSprig } from '../components/FloralOrnaments';

function padTwo(value) {
  return String(value).padStart(2, '0');
}

/**
 * Recognizable Google-Maps-style multi-tone pin mark (pure inline SVG)
 * so elders immediately understand tapping opens Google Maps.
 */
function GoogleMapsPinIcon({ className = '', size = 26 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 36 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 1.5C9.44 1.5 2.5 8.44 2.5 17C2.5 27.6 15.65 40.95 17.07 42.36C17.58 42.86 18.42 42.86 18.93 42.36C20.35 40.95 33.5 27.6 33.5 17C33.5 8.44 26.56 1.5 18 1.5Z"
        fill="#C93B3B"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="17" r="6.4" fill="#FFFFFF" />
      <circle cx="18" cy="17" r="2.6" fill="#5F1426" />
    </svg>
  );
}

/**
 * Minimal pure-SVG illustrated map preview (zero raster images, zero API keys, works offline).
 * Gives elders instant visual confirmation that tapping opens the venue on a map.
 */
function VenueMapPreview() {
  return (
    <div className="venue-map-visual" aria-hidden="true">
      <svg
        viewBox="0 0 420 185"
        preserveAspectRatio="xMidYMid slice"
        className="venue-map-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft warm parchment map base */}
        <rect width="420" height="185" fill="#EFE7DA" />

        {/* Subtle muted-sage land/garden zones */}
        <path d="M-10 18 C48 8, 86 44, 62 94 C36 130, 82 146, 52 195 L-10 195 Z" fill="#DDE2D7" opacity="0.72" />
        <path d="M298 -8 C340 28, 368 18, 430 6 L430 96 C382 88, 344 106, 314 70 C292 44, 276 16, 298 -8 Z" fill="#DDE2D7" opacity="0.65" />
        <ellipse cx="360" cy="158" rx="68" ry="34" fill="#E4DDD0" opacity="0.85" />

        {/* Subtle neighborhood grid streets */}
        <g stroke="#E1D6C4" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M40 0 L95 185" />
          <path d="M168 0 L150 185" />
          <path d="M286 0 L328 185" />
          <path d="M0 44 L420 66" />
          <path d="M0 144 L420 122" />
        </g>

        {/* Main road (Iringavoor - Meeshappadi - Tirur) */}
        <path
          d="M-8 128 C72 118, 132 106, 210 92 C286 78, 348 56, 430 34"
          stroke="#C9B79B"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-8 128 C72 118, 132 106, 210 92 C286 78, 348 56, 430 34"
          stroke="#FFFDF8"
          strokeWidth="8.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Secondary connecting road */}
        <path
          d="M174 190 C192 146, 200 122, 210 92 C222 58, 240 28, 256 -6"
          stroke="#D3C4AC"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M174 190 C192 146, 200 122, 210 92 C222 58, 240 28, 256 -6"
          stroke="#FFFDF8"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Dashed burgundy route hint approaching venue */}
        <path
          d="M92 115 C132 107, 170 100, 204 93"
          stroke="#7C2237"
          strokeWidth="2.4"
          strokeDasharray="6 5"
          strokeLinecap="round"
          fill="none"
          opacity="0.82"
        />
        <circle cx="92" cy="115" r="4.5" fill="#FFFDF8" stroke="#7C2237" strokeWidth="2.2" />

        {/* Subtle road & area labels */}
        <text
          x="32"
          y="150"
          fill="#6E5A50"
          fontSize="10"
          fontFamily="Montserrat, sans-serif"
          fontWeight="500"
          letterSpacing="0.06em"
        >
          TIRUR
        </text>
        <text
          x="294"
          y="46"
          fill="#6E5A50"
          fontSize="9.5"
          fontFamily="Montserrat, sans-serif"
          fontWeight="500"
          letterSpacing="0.05em"
        >
          IRINGAVOOR RD
        </text>

        {/* Ground shadow under destination pin */}
        <ellipse cx="210" cy="94" rx="13" ry="4.5" fill="#3C0916" opacity="0.22" />
      </svg>

      {/* Center pulsing pin & clear venue pill */}
      <div className="venue-map-pin-wrap">
        <span className="venue-map-pin-ring" />
        <GoogleMapsPinIcon size={34} className="venue-map-pin-icon" />
        <span className="venue-map-label">Meeshappadi</span>
      </div>

      {/* Subtle corner badge so users know this opens Google Maps */}
      <span className="venue-map-badge">Google Maps</span>
    </div>
  );
}

export function CountdownVenuePage() {
  const { countdown, venue } = weddingConfig;
  const remaining = useCountdown(countdown.targetIso, countdown.timezone);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(venue.fullAddress);
      setCopied(true);
    } catch {
      // Fallback copy method for older Android / in-app browsers
      try {
        const input = document.createElement('textarea');
        input.value = venue.fullAddress;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }

    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <StationeryShell pageId="venue" cornerPlacement="br" innerClassName="venue-layout">
      <div className="reveal reveal-1">
        <FloralSprig />
      </div>

      <section className="countdown-section reveal reveal-2" aria-labelledby="countdown-heading">
        <h2 id="countdown-heading" className="section-heading countdown-heading">
          {countdown.heading}
        </h2>

        {remaining.isComplete ? (
          <div className="countdown-complete" role="status" aria-live="polite">
            <p className="countdown-complete__text">{countdown.completedMessage}</p>
          </div>
        ) : (
          <div
            className="countdown-velvet-wrap"
            role="timer"
            aria-live="off"
            aria-label={`${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds remaining`}
          >
            <div className="countdown-velvet-inner">
              <span className="countdown-corner countdown-corner--tl" aria-hidden="true" />
              <span className="countdown-corner countdown-corner--tr" aria-hidden="true" />
              <span className="countdown-corner countdown-corner--bl" aria-hidden="true" />
              <span className="countdown-corner countdown-corner--br" aria-hidden="true" />

              <div className="countdown-grid">
                {countdown.units.map((unit) => {
                  const rawValue = remaining[unit.key];
                  const displayValue =
                    unit.key === 'days' ? String(rawValue) : padTwo(rawValue);

                  return (
                    <div key={unit.key} className="countdown-cell">
                      <span className="countdown-cell__value">{displayValue}</span>
                      <span className="countdown-cell__label">{unit.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>

      <div className="reveal reveal-3 venue-mid-divider">
        <FloralDivider compact />
      </div>

      <section className="venue-section reveal reveal-3" aria-labelledby="venue-heading">
        <h3 id="venue-heading" className="venue-heading">
          {venue.heading}
        </h3>

        <div className="venue-pin-frame" aria-hidden="true">
          <MapPin size={20} strokeWidth={1.35} className="venue-pin-icon" />
        </div>

        <p className="venue-name">{venue.name}</p>
        <address className="venue-address">
          {venue.addressLine1}
          <br />
          {venue.addressLine2}
        </address>

        {/* Tappable visual Google Maps card designed for effortless clarity (especially for elders) */}
        <a
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="venue-map-card"
          aria-label={`Open ${venue.name}, ${venue.addressLine1} ${venue.addressLine2} in Google Maps (opens in a new tab)`}
        >
          <VenueMapPreview />

          <div className="venue-map-action">
            <GoogleMapsPinIcon size={24} className="venue-map-action__pin" />
            <div className="venue-map-action__text">
              <span className="venue-map-action__title">{venue.buttonLabel}</span>
              <span className="venue-map-action__sub">{venue.buttonSublabel}</span>
            </div>
            <ExternalLink size={17} strokeWidth={1.65} className="venue-map-action__arrow" aria-hidden="true" />
          </div>
        </a>

        {/* Helpful secondary actions for navigation & copying address */}
        <div className="venue-helper-actions">
          <a
            href={venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="venue-helper-btn"
          >
            <Navigation size={14} strokeWidth={1.6} aria-hidden="true" />
            <span>{venue.directionsLabel}</span>
          </a>

          <button
            type="button"
            className={`venue-helper-btn ${copied ? 'is-copied' : ''}`}
            onClick={handleCopyAddress}
            aria-live="polite"
          >
            {copied ? (
              <Check size={14} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Copy size={14} strokeWidth={1.6} aria-hidden="true" />
            )}
            <span>{copied ? venue.copiedLabel : venue.copyLabel}</span>
          </button>
        </div>
      </section>
    </StationeryShell>
  );
}
