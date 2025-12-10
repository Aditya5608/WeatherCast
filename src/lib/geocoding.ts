import { GeocodingResult } from '../types/weather';

const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org';
const REQUEST_DELAY = 1000;
let lastRequestTime = 0;

const cache = new Map<string, GeocodingResult[]>();
const CACHE_DURATION = 1000 * 60 * 60;

async function rateLimitedFetch(url: string): Promise<Response> {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;

  if (timeSinceLastRequest < REQUEST_DELAY) {
    await new Promise(resolve =>
      setTimeout(resolve, REQUEST_DELAY - timeSinceLastRequest)
    );
  }

  lastRequestTime = Date.now();

  return fetch(url, {
    headers: {
      'User-Agent': 'WeatherCast/1.0',
    },
    signal: AbortSignal.timeout(10000),
  });
}

export async function geocodeSearch(query: string): Promise<GeocodingResult[]> {
  if (!query || query.length < 2) {
    return [];
  }

  const cacheKey = `search:${query.toLowerCase()}`;
  const cached = cache.get(cacheKey);

  if (cached) {
    return cached;
  }

  const params = new URLSearchParams({
    q: query,
    format: 'json',
    limit: '5',
    addressdetails: '1',
  });

  try {
    const response = await rateLimitedFetch(
      `${NOMINATIM_BASE_URL}/search?${params}`
    );

    if (!response.ok) {
      throw new Error(`Geocoding error: ${response.statusText}`);
    }

    const data = await response.json();

    const results: GeocodingResult[] = data.map((item: any) => ({
      id: item.place_id.toString(),
      name: item.name,
      latitude: parseFloat(item.lat),
      longitude: parseFloat(item.lon),
      country: item.address?.country,
      state: item.address?.state,
      displayName: item.display_name,
    }));

    cache.set(cacheKey, results);
    setTimeout(() => cache.delete(cacheKey), CACHE_DURATION);

    return results;
  } catch (error) {
    console.error('Geocoding error:', error);
    return [];
  }
}

export async function reverseGeocode(
  latitude: number,
  longitude: number
): Promise<GeocodingResult | null> {
  const cacheKey = `reverse:${latitude},${longitude}`;
  const cached = cache.get(cacheKey);

  if (cached && cached[0]) {
    return cached[0];
  }

  const params = new URLSearchParams({
    lat: latitude.toString(),
    lon: longitude.toString(),
    format: 'json',
    addressdetails: '1',
  });

  try {
    const response = await rateLimitedFetch(
      `${NOMINATIM_BASE_URL}/reverse?${params}`
    );

    if (!response.ok) {
      throw new Error(`Reverse geocoding error: ${response.statusText}`);
    }

    const data = await response.json();

    const result: GeocodingResult = {
      id: data.place_id.toString(),
      name: data.name || data.address?.city || data.address?.town || 'Unknown',
      latitude,
      longitude,
      country: data.address?.country,
      state: data.address?.state,
      displayName: data.display_name,
    };

    cache.set(cacheKey, [result]);
    setTimeout(() => cache.delete(cacheKey), CACHE_DURATION);

    return result;
  } catch (error) {
    console.error('Reverse geocoding error:', error);
    return null;
  }
}

export function clearGeocodingCache(): void {
  cache.clear();
}
