'use client';

import * as React from 'react';
import { adsConfig, isPlacementEnabled, type AdPlacementId } from '../../config/ads.config';
import { AdSlot } from './AdSlot';

interface AdsterraNativeProps {
  placement: AdPlacementId;
  className?: string;
}

/**
 * Renders Adsterra's Native Banner widget with:
 * - Reserved min-height to prevent layout shift (CLS).
 * - Deferred script injection via IntersectionObserver.
 * - Clean DOM teardown on unmount / client-side route navigation.
 */
export function AdsterraNative({ placement, className = '' }: AdsterraNativeProps) {
  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = React.useState(false);
  const unit = adsConfig.units.nativeBanner;

  React.useEffect(() => {
    if (!isPlacementEnabled(placement)) return;
    const el = wrapperRef.current;
    if (!el || shouldLoad) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [placement, shouldLoad]);

  React.useEffect(() => {
    if (!shouldLoad || !isPlacementEnabled(placement)) return;

    const container = document.getElementById(unit.containerId);
    if (!container) return;

    // Avoid duplicate script injection for the same container
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[data-adsterra-native="${unit.key}"]`
    );
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.src = unit.scriptSrc;
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-adsterra-native', unit.key);
    script.onerror = () => {
      // Fail silently if blocked by ad-blocker or network error
    };

    wrapperRef.current?.appendChild(script);

    return () => {
      script.remove();
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [placement, shouldLoad, unit.containerId, unit.key, unit.scriptSrc]);

  if (!isPlacementEnabled(placement)) {
    return null;
  }

  return (
    <AdSlot className={className} minHeight={unit.minHeight}>
      <div
        ref={wrapperRef}
        className="w-full overflow-hidden"
        style={{ minHeight: `${unit.minHeight}px` }}
      >
        <div id={unit.containerId} className="w-full" />
      </div>
    </AdSlot>
  );
}

