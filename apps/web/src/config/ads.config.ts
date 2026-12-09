export interface AdsterraBannerConfig {
  key: string;
  width: number;
  height: number;
  scriptSrc: string;
}

export interface AdsterraNativeConfig {
  key: string;
  containerId: string;
  scriptSrc: string;
  minHeight: number;
}

export type AdPlacementId =
  | 'homeAfterGrid'
  | 'homeBeforeCta'
  | 'categoryAfterGrid'
  | 'toolTopBanner'
  | 'toolMidRectangle'
  | 'toolBottomNative';

/**
 * Central Adsterra configuration.
 * Toggle `enabled` globally (or via NEXT_PUBLIC_ADS_ENABLED="false")
 * or disable individual placements without touching page components.
 */
export const adsConfig = {
  enabled: process.env.NEXT_PUBLIC_ADS_ENABLED !== 'false',
  placements: {
    homeAfterGrid: true,
    homeBeforeCta: true,
    categoryAfterGrid: true,
    toolTopBanner: true,
    toolMidRectangle: true,
    toolBottomNative: true,
  } satisfies Record<AdPlacementId, boolean>,
  units: {
    leaderboard728x90: {
      key: '5cac14846c5014763517b38b761f55f8',
      width: 728,
      height: 90,
      scriptSrc: 'https://bauval.org/22/5cac14846c5014763517b38b761f55f8',
    } satisfies AdsterraBannerConfig,
    mobile320x50: {
      key: '9836664f8105d33ce78e24eabcd98e29',
      width: 320,
      height: 50,
      scriptSrc: 'https://bauval.org/22/9836664f8105d33ce78e24eabcd98e29',
    } satisfies AdsterraBannerConfig,
    rectangle300x250: {
      key: '64c6b0550e044307c80b63fe85adae82',
      width: 300,
      height: 250,
      scriptSrc: 'https://bauval.org/22/64c6b0550e044307c80b63fe85adae82',
    } satisfies AdsterraBannerConfig,
    nativeBanner: {
      key: '0715c7ba4e8cdf14d9eabcb65f74742c',
      containerId: 'container-0715c7ba4e8cdf14d9eabcb65f74742c',
      scriptSrc: 'https://bauval.org/21/0715c7ba4e8cdf14d9eabcb65f74742c',
      minHeight: 250,
    } satisfies AdsterraNativeConfig,
  },
} as const;

export function isPlacementEnabled(placement: AdPlacementId): boolean {
  return adsConfig.enabled && adsConfig.placements[placement];
}

