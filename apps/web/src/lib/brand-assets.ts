/**
 * Centralized StackPlus Studio brand asset references.
 * Source originals live in repository root `image/` (see docs/brand-assets.md).
 * Web-served transparent logo variants are synced to `apps/web/public/brand/`.
 */
export const BRAND_ASSETS = {
  logoMarkBlue: {
    src: '/brand/stackplus-logo-blue.png',
    width: 4500,
    height: 4500,
    alt: 'StackPlus Studio',
  },
  logoMarkWhite: {
    src: '/brand/stackplus-logo-white.png',
    width: 4500,
    height: 4500,
    alt: 'StackPlus Studio',
  },
  wordmarkBlue: {
    src: '/brand/stackplus-wordmark-blue.png',
    width: 4500,
    height: 2250,
    alt: 'StackPlus Studio',
  },
  wordmarkWhite: {
    src: '/brand/stackplus-wordmark-white.png',
    width: 4500,
    height: 2251,
    alt: 'StackPlus Studio',
  },
} as const;
