'use client';

import * as React from 'react';
import { adsConfig, isPlacementEnabled, type AdPlacementId } from '../../config/ads.config';
import { AdSlot } from './AdSlot';
import { AdsterraBanner } from './AdsterraBanner';

interface AdsterraRectangleProps {
  placement: AdPlacementId;
  className?: string;
}

/**
 * Renders a 300x250 Medium Rectangle unit wrapped in an AdSlot with placement toggle support.
 */
export function AdsterraRectangle({
  placement,
  className = '',
}: AdsterraRectangleProps) {
  if (!isPlacementEnabled(placement)) {
    return null;
  }

  return (
    <AdSlot className={className} minHeight={adsConfig.units.rectangle300x250.height}>
      <AdsterraBanner
        unit={adsConfig.units.rectangle300x250}
        title="Sponsored Advertisement"
      />
    </AdSlot>
  );
}

