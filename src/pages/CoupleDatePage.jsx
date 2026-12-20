import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { StationeryShell } from '../components/StationeryShell';
import { FloralSprig, StarDivider } from '../components/FloralOrnaments';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
// January 2027 begins on Friday (4 blank slots: Mo, Tu, We, Th) and has 31 days.
const LEADING_BLANKS = 4;
const DAYS_IN_JAN_2027 = 31;
const WEDDING_DAY = 17; // Sunday, 17 January 2027

const CALENDAR_CELLS = [
  ...Array.from({ length: LEADING_BLANKS }, (_, i) => ({ key: `blank-${i}`, day: null })),
  ...Array.from({ length: DAYS_IN_JAN_2027 }, (_, i) => ({ key: `day-${i + 1}`, day: i + 1 })),
];

export function CoupleDatePage() {
  const { saveTheDate } = weddingConfig;

  return (
    <StationeryShell pageId="couple" innerClassName="couple-layout">
      <div className="reveal reveal-1">
        <FloralSprig />
      </div>

      <section className="save-date-block" aria-labelledby="save-the-date-heading">
        <p className="label-upper save-date-eyebrow reveal reveal-1">
          {saveTheDate.weekday} &middot; {saveTheDate.fullGregorian}
        </p>

        <h2 id="save-the-date-heading" className="save-date-script reveal reveal-2">
          {saveTheDate.label}
        </h2>

        {/* Minimal luxury calendar card inspired by uploaded reference */}
        <div
          className="calendar-card reveal reveal-3"
          role="region"
          aria-label="Calendar for January 2027 highlighting Sunday 17 January 2027"
        >
          <p className="calendar-card__title">January 2027</p>

          <div className="calendar-weekdays" aria-hidden="true">
            {WEEKDAYS.map((wd) => (
              <span key={wd} className="calendar-weekday">
                {wd}
              </span>
            ))}
          </div>

          <div className="calendar-days">
            {CALENDAR_CELLS.map((cell) => {
              if (!cell.day) {
                return <span key={cell.key} className="calendar-day calendar-day--empty" aria-hidden="true" />;
              }

              const isWeddingDay = cell.day === WEDDING_DAY;

              return (
                <span
                  key={cell.key}
                  className={`calendar-day ${isWeddingDay ? 'calendar-day--selected' : ''}`}
                  aria-label={isWeddingDay ? '17 January 2027, Wedding Day' : undefined}
                >
                  {isWeddingDay ? (
                    <span className="calendar-heart-badge">
                      <svg
                        viewBox="0 0 36 32"
                        className="calendar-heart-svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M18 30.2 C16.6 29 3 19.4 2.2 10.6 C1.5 4.2 6.8 0.8 11.7 1.4 C14.6 1.8 16.9 3.6 18 5.9 C19.1 3.6 21.4 1.8 24.3 1.4 C29.2 0.8 34.5 4.2 33.8 10.6 C33 19.4 19.4 29 18 30.2 Z"
                          fill="#4E0C1C"
                        />
                      </svg>
                      <span className="calendar-heart-num">{cell.day}</span>
                    </span>
                  ) : (
                    cell.day
                  )}
                </span>
              );
            })}
          </div>
        </div>

        <div className="reveal reveal-4 save-date-hijri-wrap">
          <StarDivider compact />
          <p className="date-hijri">{saveTheDate.hijri}</p>
        </div>

        <p className="romantic-line reveal reveal-4">
          {saveTheDate.romanticLine}
        </p>
      </section>
    </StationeryShell>
  );
}
