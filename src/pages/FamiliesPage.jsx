import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { StationeryShell } from '../components/StationeryShell';
import {
  BotanicalWatermarkTexture,
  FloralSprig,
  FourPointStar,
  VerticalFloralSeparator,
} from '../components/FloralOrnaments';

function FamilyColumn({ family }) {
  return (
    <section className="family-col" aria-label={family.sectionLabel}>
      <p className="label-upper family-col__label">{family.sectionLabel}</p>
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
      <BotanicalWatermarkTexture />

      <div className="reveal reveal-1">
        <FloralSprig />
      </div>

      <header className="families-header reveal reveal-1">
        <h2 className="section-heading">{families.heading}</h2>
      </header>

      <div className="families-editorial-band reveal reveal-3">
        <div className="families-band-rule" aria-hidden="true">
          <span />
          <FourPointStar color="#C29D59" size={11} />
          <span />
        </div>

        <div className="families-grid">
          <FamilyColumn family={families.groom} />

          <div className="families-sep-desktop" aria-hidden="true">
            <VerticalFloralSeparator />
          </div>

          <div className="families-sep-mobile" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>

          <FamilyColumn family={families.bride} />
        </div>

        <div className="families-band-rule" aria-hidden="true">
          <span />
          <FourPointStar color="#C29D59" size={11} />
          <span />
        </div>
      </div>
    </StationeryShell>
  );
}
