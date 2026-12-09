'use client';

import * as React from 'react';
import type { AdsterraBannerConfig } from '../../config/ads.config';

interface AdsterraBannerProps {
  unit: AdsterraBannerConfig;
  title?: string;
  className?: string;
}

/**
 * Renders an Adsterra `atOptions` iframe unit inside an isolated srcDoc iframe.
 * - Prevents global `window.atOptions` collisions across multiple slots on a page.
 * - Resists duplicate script execution during Next.js client-side navigation.
 * - Reserves exact width & height to prevent Cumulative Layout Shift (CLS).
 * - Defers script execution until near the viewport via IntersectionObserver.
 */
export function AdsterraBanner({
  unit,
  title = 'Advertisement',
  className = '',
}: AdsterraBannerProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    const el = containerRef.current;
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
  }, [shouldLoad]);

  const srcDoc = React.useMemo(() => {
    const safeOptions = JSON.stringify({
      key: unit.key,
      format: 'iframe',
      height: unit.height,
      width: unit.width,
      params: {},
    });

    return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script>
      window.atOptions = ${safeOptions};
    </script>
    <script data-cfasync="false" src="${unit.scriptSrc}"></script>
  </body>
</html>`;
  }, [unit.height, unit.key, unit.scriptSrc, unit.width]);

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        width: `${unit.width}px`,
        maxWidth: '100%',
        height: `${unit.height}px`,
      }}
    >
      {shouldLoad && !hasError ? (
        <iframe
          title={title}
          srcDoc={srcDoc}
          width={unit.width}
          height={unit.height}
          loading="lazy"
          scrolling="no"
          frameBorder="0"
          onError={() => setHasError(true)}
          className="block max-w-full border-0 bg-transparent"
          style={{
            width: `${unit.width}px`,
            height: `${unit.height}px`,
          }}
        />
      ) : null}
    </div>
  );
}

