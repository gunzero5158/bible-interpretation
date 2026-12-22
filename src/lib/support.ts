export type SupportChannelId = 'buymeacoffee' | 'kofi' | 'paypal';
export type CryptoNetworkId = 'trc20' | 'erc20';

export interface SupportChannel {
  id: SupportChannelId;
  name: string;
  url: string | null;
}

export interface CryptoSupportChannel {
  id: CryptoNetworkId;
  label: string;
  networkName: string;
  address: string;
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

function sanitizeTrc20Address(raw: string | undefined): string | null {
  const trimmed = (raw || '').trim();
  return /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(trimmed) ? trimmed : null;
}

function sanitizeErc20Address(raw: string | undefined): string | null {
  const trimmed = (raw || '').trim();
  return /^0x[0-9a-fA-F]{40}$/.test(trimmed) ? trimmed : null;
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

/**
 * Reads optional USDT wallet addresses (TRC20 / ERC20) with strict format validation.
 */
export function getCryptoSupportChannels(): CryptoSupportChannel[] {
  const list: CryptoSupportChannel[] = [];
  const trc20 = sanitizeTrc20Address(process.env.NEXT_PUBLIC_USDT_TRC20_ADDRESS);
  const erc20 = sanitizeErc20Address(process.env.NEXT_PUBLIC_USDT_ERC20_ADDRESS);

  if (trc20) {
    list.push({
      id: 'trc20',
      label: 'TRC20',
      networkName: 'TRON (TRC20)',
      address: trc20,
    });
  }

  if (erc20) {
    list.push({
      id: 'erc20',
      label: 'ERC20',
      networkName: 'Ethereum (ERC20)',
      address: erc20,
    });
  }

  return list;
}
