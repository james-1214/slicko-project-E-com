import type { ImageSourcePropType } from 'react-native';

/**
 * Central local image registry for the SLICKO demo.
 * These are temporary, locally bundled demo photos. Replace individual files
 * with licensed final product photography later; component APIs stay unchanged.
 * Backend items can bypass this registry by supplying `imageUrl`.
 */
export const IMG: Record<string, ImageSourcePropType | undefined> = {
  // Home hero campaigns
  'hero-new-arrivals': require('../assets/fashion/dummy-women-fashion.jpg'),
  'hero-luxe': require('../assets/fashion/dummy-men-fashion.jpg'),
  'hero-winter': require('../assets/fashion/dummy-men-fashion.jpg'),

  // Home category tiles (watches and beauty intentionally retain branded icon fallbacks
  // until category-specific dummy photos are added).
  'cat-women': require('../assets/fashion/dummy-women-fashion.jpg'),
  'cat-men': require('../assets/fashion/dummy-men-fashion.jpg'),
  'cat-kids': require('../assets/fashion/dummy-kidswear.jpg'),
  'cat-watches': undefined,
  'cat-footwear': require('../assets/fashion/dummy-footwear.jpg'),
  'cat-bags': require('../assets/fashion/dummy-handbag.jpg'),
  'cat-beauty': undefined,

  // Home banners
  'banner-exclusive': require('../assets/fashion/dummy-women-fashion.jpg'),
  'banner-offer': require('../assets/fashion/dummy-footwear.jpg'),
  'banner-newsletter': require('../assets/fashion/dummy-handbag.jpg'),
  'banner-fresh-drop': require('../assets/fashion/dummy-ethnicwear.jpg'),

  // Home occasions
  'occ-everyday': require('../assets/fashion/dummy-women-fashion.jpg'),
  'occ-party': require('../assets/fashion/dummy-ethnicwear.jpg'),
  'occ-work': require('../assets/fashion/dummy-men-fashion.jpg'),
  'occ-vacation': require('../assets/fashion/dummy-women-fashion.jpg'),

  // Explore style looks
  'x-look-campus': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-look-brunch': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-look-night': require('../assets/fashion/dummy-ethnicwear.jpg'),
  'x-reel-1': require('../assets/fashion/dummy-men-fashion.jpg'),
  'x-reel-2': require('../assets/fashion/dummy-men-fashion.jpg'),
  'x-reel-3': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-reel-4': require('../assets/fashion/dummy-ethnicwear.jpg'),
  'x-occ-party': require('../assets/fashion/dummy-ethnicwear.jpg'),
  'x-occ-wedding': require('../assets/fashion/dummy-ethnicwear.jpg'),
  'x-occ-office': require('../assets/fashion/dummy-men-fashion.jpg'),
  'x-occ-college': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-occ-vacation': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-aes-street': require('../assets/fashion/dummy-men-fashion.jpg'),
  'x-aes-oldmoney': require('../assets/fashion/dummy-men-fashion.jpg'),
  'x-aes-minimal': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-aes-y2k': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-aes-korean': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-cel-1': require('../assets/fashion/dummy-ethnicwear.jpg'),
  'x-cel-2': require('../assets/fashion/dummy-men-fashion.jpg'),
  'x-cel-3': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-bud-1': require('../assets/fashion/dummy-women-fashion.jpg'),
  'x-bud-2': require('../assets/fashion/dummy-ethnicwear.jpg'),
  'x-bud-3': require('../assets/fashion/dummy-men-fashion.jpg'),
  'x-bud-4': require('../assets/fashion/dummy-footwear.jpg'),

  // Home product cards
  'prod-floral-dress': require('../assets/fashion/dummy-women-fashion.jpg'),
  'prod-casual-jacket': require('../assets/fashion/dummy-men-fashion.jpg'),
  'prod-knit-sweater': require('../assets/fashion/dummy-men-fashion.jpg'),
  'prod-oversized-hoodie': require('../assets/fashion/dummy-men-fashion.jpg'),
};
