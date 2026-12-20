import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { StationeryShell } from '../components/StationeryShell';
import { FloralSprig, StarDivider } from '../components/FloralOrnaments';

export function CoupleDatePage() {
  const { couple, saveTheDate } = weddingConfig;

  return (
    <StationeryShell pageId="couple" innerClassName="couple-layout">
      <div className="reveal reveal-1">
        <FloralSprig />
      </div>

      <p className="label-upper couple-eyebrow reveal reveal-1">
        Together Forever
      </p>

      <header className="couple-names reveal reveal-2" aria-label={`${couple.groomFirst} and ${couple.brideFirst}`}>
        <h2 className="couple-display-name">{couple.displayUpperGroom}</h2>
        <span className="couple-ampersand" aria-hidden="true">{couple.ampersand}</span>
        <h2 className="couple-display-name">{couple.displayUpperBride}</h2>
      </header>

      <div className="reveal reveal-3">
        <StarDivider />
      </div>

      <section className="save-date-block reveal reveal-3" aria-labelledby="save-the-date-heading">
        <h3 id="save-the-date-heading" className="save-date-script">
          {saveTheDate.label}
        </h3>

        <div className="date-editorial-frame">
          <div className="date-editorial-inner">
            <span className="date-weekday-top">{saveTheDate.weekday}</span>

            <div className="date-main-row" aria-label={saveTheDate.fullGregorian}>
              <span className="date-side-rule" aria-hidden="true" />
              <span className="date-day-num">{saveTheDate.dayOfMonth}</span>
              <div className="date-month-year">
                <span className="date-month">{saveTheDate.month}</span>
                <span className="date-year">{saveTheDate.year}</span>
              </div>
              <span className="date-side-rule" aria-hidden="true" />
            </div>

            <p className="date-gregorian-sr">{saveTheDate.fullGregorian}</p>

            <div className="date-hijri-rule" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>

            <p className="date-hijri">{saveTheDate.hijri}</p>
          </div>
        </div>

        <p className="romantic-line reveal reveal-4">
          {saveTheDate.romanticLine}
        </p>
      </section>
    </StationeryShell>
  );
}
