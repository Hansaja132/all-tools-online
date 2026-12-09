'use client';

import * as React from 'react';
import { adsConfig, isPlacementEnabled, type AdPlacementId } from '../../config/ads.config';
import { AdSlot } from './AdSlot';
import { AdsterraBanner } from './AdsterraBanner';

interface AdsterraResponsiveBannerProps {
  placement: AdPlacementId;
  className?: string;
}

/**
 * Renders a 728x90 Leaderboard on desktop/tablet (>=768px) and a 320x50 Banner on mobile (<768px).
 * Only mounts the unit matching the active viewport so mobile never downloads desktop creatives.
 */
export function AdsterraResponsiveBanner({
  placement,
  className = '',
}: AdsterraResponsiveBannerProps) {
  const [isDesktop, setIsDesktop] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const updateMatch = () => setIsDesktop(mediaQuery.matches);
    updateMatch();

    mediaQuery.addEventListener('change', updateMatch);
    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  if (!isPlacementEnabled(placement)) {
    return null;
  }

  return (
    <AdSlot className={className}>
      <div className="flex min-h-[50px] w-full items-center justify-center md:min-h-[90px]">
        {isDesktop === true && (
          <AdsterraBanner
            unit={adsConfig.units.leaderboard728x90}
            title="Desktop Advertisement"
          />
        )}
        {isDesktop === false && (
          <AdsterraBanner
            unit={adsConfig.units.mobile320x50}
            title="Mobile Advertisement"
          />
        )}
      </div>
    </AdSlot>
  );
}

