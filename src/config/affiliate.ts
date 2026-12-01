export const AMAZON_AFFILIATE_TAG = 'bastelar-21';
export const AMAZON_ES_ORIGIN = 'https://www.amazon.es';

/**
 * Forces every Amazon link to use https://www.amazon.es and include tag=bastelar-21.
 */
export function buildAmazonEsAffiliateUrl(
  input: string | { searchQuery: string }
): string {
  if (typeof input !== 'string') {
    const url = new URL('/s', AMAZON_ES_ORIGIN);
    url.searchParams.set('k', input.searchQuery.trim());
    url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return url.toString();
  }

  const trimmed = input.trim();
  let parsed: URL;
  try {
    parsed = trimmed.startsWith('http')
      ? new URL(trimmed)
      : new URL(trimmed.startsWith('/') ? trimmed : `/${trimmed}`, AMAZON_ES_ORIGIN);
  } catch {
    const fallback = new URL('/s', AMAZON_ES_ORIGIN);
    fallback.searchParams.set('k', trimmed);
    fallback.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return fallback.toString();
  }

  parsed.protocol = 'https:';
  parsed.hostname = 'www.amazon.es';
  parsed.port = '';
  parsed.searchParams.delete('ascsubtag');
  parsed.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return parsed.toString();
}

export interface AffiliateProductSpec {
  id: string;
  imageSrc: string;
  approxPriceEur: string;
  amazonEsQuery: string;
}

export const AFFILIATE_PRODUCT_SPECS: AffiliateProductSpec[] = [
  {
    id: 'nfc-review-stand',
    imageSrc: '/src/assets/images/product_nfc_stand_1796120246557.jpg',
    approxPriceEur: '~19,99 €',
    amazonEsQuery: 'soporte nfc qr resenas google mostrador',
  },
  {
    id: 'smart-speaker',
    imageSrc: '/src/assets/images/product_smart_speaker_1796120247643.jpg',
    approxPriceEur: '~39,99 €',
    amazonEsQuery: 'echo dot altavoz inteligente alexa',
  },
  {
    id: 'wireless-mouse',
    imageSrc: '/src/assets/images/product_wireless_mouse_1796120247722.jpg',
    approxPriceEur: '~89,90 €',
    amazonEsQuery: 'logitech mx master raton inalambrico ergonomico',
  },
  {
    id: 'wireless-headset',
    imageSrc: '/src/assets/images/product_office_headset_1796120247811.jpg',
    approxPriceEur: '~44,90 €',
    amazonEsQuery: 'sony auriculares bluetooth microfono oficina',
  },
];
