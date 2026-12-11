export type SupportChannelId = 'buymeacoffee' | 'kofi' | 'paypal';

export interface SupportChannel {
  id: SupportChannelId;
  name: string;
  url: string | null;
}

function sanitizeExternalUrl(raw: string | undefined): string | null {
  const trimmed = (raw || '').trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Reads voluntary support channel URLs from public build/runtime environment variables.
 * Returns null URLs when unconfigured so the UI never navigates to broken 404 routes.
 */
export function getSupportChannels(): SupportChannel[] {
  return [
    {
      id: 'buymeacoffee',
      name: 'Buy Me a Coffee',
      url: sanitizeExternalUrl(process.env.NEXT_PUBLIC_BUY_ME_A_COFFEE_URL),
    },
    {
      id: 'kofi',
      name: 'Ko-fi',
      url: sanitizeExternalUrl(process.env.NEXT_PUBLIC_KOFI_URL),
    },
    {
      id: 'paypal',
      name: 'PayPal',
      url: sanitizeExternalUrl(process.env.NEXT_PUBLIC_PAYPAL_URL),
    },
  ];
}
