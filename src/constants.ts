import portalBackgroundImg from './assets/images/portal-background.webp';
import apothekeCard800Img from './assets/images/apotheke-card-reference-800.webp';
import apothekeCard1200Img from './assets/images/apotheke-card-reference-1200.webp';
import apothekeCardImg from './assets/images/apotheke-card-reference.webp';
import bibliothekCard800Img from './assets/images/bibliothek-card-reference-800.webp';
import bibliothekCard1200Img from './assets/images/bibliothek-card-reference-1200.webp';
import bibliothekCardImg from './assets/images/bibliothek-card-reference.webp';
import { ENTWURMUNG_CARD_DATA_URI } from './assets/entwurmungCardData';

/** Product destinations linked from the bio site cards. */
export const PRODUCT_1_URL = 'https://wissens-portal.vercel.app/';
export const PRODUCT_2_URL = 'https://geheimebibliothek.netlify.app/';
export const PRODUCT_3_URL = 'https://deworming-protocol-sigma.vercel.app/';

/**
 * Forward campaign tracking (utm_*) from the bio link to the product page,
 * so each video/photo can be credited with the sales it generates.
 * Layout and destinations stay exactly as configured.
 */
export function withTrackingParams(destination: string): string {
  if (typeof window === 'undefined') return destination;
  const incoming = new URLSearchParams(window.location.search);
  const tracking = new URLSearchParams();
  incoming.forEach((value, key) => {
    if (key.toLowerCase().startsWith('utm_')) tracking.set(key, value);
  });
  const query = tracking.toString();
  if (!query) return destination;
  return destination + (destination.includes('?') ? '&' : '?') + query;
}

export const ASSETS = {
  portalBackground: portalBackgroundImg,
  apothekeCard800: apothekeCard800Img,
  apothekeCard1200: apothekeCard1200Img,
  apothekeCard: apothekeCardImg,
  bibliothekCard800: bibliothekCard800Img,
  bibliothekCard1200: bibliothekCard1200Img,
  bibliothekCard: bibliothekCardImg,
  entwurmungCard: ENTWURMUNG_CARD_DATA_URI,
} as const;
