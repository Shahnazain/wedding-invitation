import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, MapPin, RotateCcw } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useCountdown } from '../hooks/useCountdown';
import { StationeryShell } from '../components/StationeryShell';
import { FloralDivider, FloralSprig, FourPointStar, StarDivider } from '../components/FloralOrnaments';

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export function CountdownVenuePage({ onReplayEnvelope }) {
  const { countdown, venue, rsvp, closing } = weddingConfig;
  const remaining = useCountdown(countdown.targetIso, countdown.timezone);

  const [attendance, setAttendance] = useState(() => {
    try {
      const saved = window.localStorage.getItem(rsvp.storageKey);
      return saved === 'yes' || saved === 'no' ? saved : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (attendance) {
        window.localStorage.setItem(rsvp.storageKey, attendance);
      } else {
        window.localStorage.removeItem(rsvp.storageKey);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [attendance, rsvp.storageKey]);

  return (
    <StationeryShell pageId="venue" innerClassName="venue-layout">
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

      <div className="reveal reveal-3">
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

        <a
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-burgundy btn-directions"
          aria-label={`Get directions to ${venue.name} on Google Maps (opens in a new tab)`}
        >
          <span>{venue.buttonLabel}</span>
          <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </section>

      <section className="rsvp-section reveal reveal-4" aria-labelledby="rsvp-heading">
        <StarDivider compact />
        <h3 id="rsvp-heading" className="rsvp-heading">
          {rsvp.heading}
        </h3>

        {attendance ? (
          <div className="rsvp-reply" role="status" aria-live="polite">
            <div className="rsvp-reply__badge" aria-hidden="true">
              {attendance === 'yes' ? (
                <Check size={14} strokeWidth={2} />
              ) : (
                <FourPointStar color="#C29D59" size={12} />
              )}
            </div>
            <p className="rsvp-reply__text">
              {attendance === 'yes' ? rsvp.yesMessage : rsvp.noMessage}
            </p>
            <button
              type="button"
              className="rsvp-change-btn"
              onClick={() => setAttendance(null)}
            >
              {rsvp.changeLabel}
            </button>
          </div>
        ) : (
          <div className="rsvp-actions" role="group" aria-label={rsvp.heading}>
            <button
              type="button"
              className="rsvp-btn rsvp-btn--yes"
              onClick={() => setAttendance('yes')}
            >
              {rsvp.yesLabel}
            </button>
            <button
              type="button"
              className="rsvp-btn rsvp-btn--no"
              onClick={() => setAttendance('no')}
            >
              {rsvp.noLabel}
            </button>
          </div>
        )}
      </section>

      <footer className="closing-block reveal reveal-4">
        <StarDivider compact />
        <p className="closing-message">
          {closing.messageLine1}
          <br />
          {closing.messageLine2}
        </p>
        <p className="closing-signature">{closing.signature}</p>

        {onReplayEnvelope && (
          <button
            type="button"
            className="replay-envelope-link"
            onClick={onReplayEnvelope}
          >
            <RotateCcw size={12} strokeWidth={1.5} aria-hidden="true" />
            <span>Open Envelope Again</span>
          </button>
        )}
      </footer>
    </StationeryShell>
  );
}
