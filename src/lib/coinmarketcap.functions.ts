import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { mapListings, type Asset } from '@/data/markets';

const listingSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  symbol: z.string(),
  slug: z.string(),
  cmc_rank: z.number().int().positive(),
  quote: z.object({
    USD: z.object({
      price: z.number().finite(),
      volume_24h: z.number().finite(),
      percent_change_24h: z.number().finite(),
      percent_change_7d: z.number().finite(),
      market_cap: z.number().finite(),
    }),
  }),
});

const responseSchema = z.object({
  data: z.array(listingSchema),
  status: z.object({ timestamp: z.string() }).optional(),
});

export type MarketStatus = 'connected' | 'not_configured' | 'error';
type MarketResponse = { assets: Asset[]; updatedAt: string | null; error: string | null; status: MarketStatus; lastSuccessAt: string | null };
let cached: { payload: MarketResponse; expiresAt: number } | null = null;
let lastSuccessAt: string | null = null;

export const getMarketAssets = createServerFn({ method: 'GET' }).handler(async (): Promise<MarketResponse> => {
  if (cached && cached.expiresAt > Date.now()) return cached.payload;

  const connectionKey = process.env['UDC_COINMARKETCAP_API_KEY'];
  const gatewayKey = process.env['LOVABLE_API_KEY'];
  if (!connectionKey || !gatewayKey) {
    return { assets: [], updatedAt: null, error: 'The CoinMarketCap connection is not configured.', status: 'not_configured', lastSuccessAt };
  }

  try {
    const response = await fetch('https://connector-gateway.lovable.dev/udc_coinmarketcap/v1/cryptocurrency/listings/latest?start=1&limit=50&convert=USD', {
      headers: {
        Authorization: `Bearer ${gatewayKey}`,
        'X-Connection-Api-Key': connectionKey,
        Accept: 'application/json',
      },
    });
    const body = await response.text();
    if (!response.ok) {
      console.error(`CoinMarketCap request failed [${response.status}]: ${body}`);
      return { assets: [], updatedAt: null, error: `CoinMarketCap request failed [${response.status}]`, status: 'error', lastSuccessAt };
    }

    const parsed = responseSchema.safeParse(JSON.parse(body));
    if (!parsed.success) {
      console.error('CoinMarketCap returned an unexpected response', parsed.error.issues);
      return { assets: [], updatedAt: null, error: 'CoinMarketCap returned data in an unexpected format.', status: 'error', lastSuccessAt };
    }

    lastSuccessAt = new Date().toISOString();
    const payload: MarketResponse = {
      status: 'connected',
      lastSuccessAt,
      assets: mapListings(parsed.data.data),
      updatedAt: parsed.data.status?.timestamp ?? new Date().toISOString(),
      error: null,
    };
    cached = { payload, expiresAt: Date.now() + 60_000 };
    return payload;
  } catch (error) {
    console.error('CoinMarketCap request could not complete', error);
    return { assets: [], updatedAt: null, error: 'Market data is temporarily unavailable. Please try again.', status: 'error', lastSuccessAt };
  }
});
