import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { StationeryShell } from '../components/StationeryShell';
import { FloralSprig, StarDivider, VerticalFloralSeparator } from '../components/FloralOrnaments';

function FamilyColumn({ family }) {
  return (
    <section className="family-col" aria-label={family.sectionLabel}>
      <p className="label-upper family-col__label">{family.sectionLabel}</p>
      <div className="family-col__rule" aria-hidden="true" />
      <h3 className="script-name family-col__name">{family.name}</h3>
      <p className="family-col__relation">{family.relation}</p>
      <p className="family-col__parents">{family.parents}</p>
      <address className="family-col__address">
        {family.house}
        <br />
        {family.place}
      </address>
    </section>
  );
}

export function FamiliesPage() {
  const { families } = weddingConfig;

  return (
    <StationeryShell pageId="families" innerClassName="families-layout">
      <div className="reveal reveal-1">
        <FloralSprig />
      </div>

      <header className="families-header reveal reveal-1">
        <h2 className="section-heading">{families.heading}</h2>
      </header>

      <div className="reveal reveal-2">
        <StarDivider compact />
      </div>

      <div className="families-grid reveal reveal-3">
        <FamilyColumn family={families.groom} />

        <div className="families-sep-desktop" aria-hidden="true">
          <VerticalFloralSeparator />
        </div>
        <div className="families-sep-mobile" aria-hidden="true">
          <StarDivider compact />
        </div>

        <FamilyColumn family={families.bride} />
      </div>

      <section className="ceremony-panel reveal reveal-4" aria-labelledby="ceremony-heading">
        <div className="ceremony-panel__border" aria-hidden="true" />
        <p id="ceremony-heading" className="label-upper ceremony-panel__label">
          {families.ceremony.label}
        </p>
        <p className="ceremony-panel__date">{families.ceremony.date}</p>
        <p className="ceremony-panel__hijri">{families.ceremony.hijri}</p>
        <div className="ceremony-panel__divider" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <p className="ceremony-panel__time">{families.ceremony.time}</p>
      </section>
    </StationeryShell>
  );
}
