import { WeatherData, UserSettings } from '../types/weather';

const STORAGE_KEYS = {
  WEATHER_CACHE: 'weathercast_cache',
  SETTINGS: 'weathercast_settings',
  RECENT_SEARCHES: 'weathercast_recent_searches',
} as const;

const DEFAULT_SETTINGS: UserSettings = {
  temperatureUnit: 'celsius',
  windSpeedUnit: 'kmh',
  refreshInterval: 600000,
  animationsEnabled: true,
  theme: 'auto',
};

export function cacheWeatherData(data: WeatherData): void {
  try {
    const cache = getWeatherCache();
    cache[data.location.id] = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(STORAGE_KEYS.WEATHER_CACHE, JSON.stringify(cache));
  } catch (error) {
    console.error('Failed to cache weather data:', error);
  }
}

export function getCachedWeatherData(
  locationId: string
): { data: WeatherData; timestamp: number } | null {
  try {
    const cache = getWeatherCache();
    return cache[locationId] || null;
  } catch (error) {
    console.error('Failed to get cached weather data:', error);
    return null;
  }
}

function getWeatherCache(): Record<
  string,
  { data: WeatherData; timestamp: number }
> {
  try {
    const cache = localStorage.getItem(STORAGE_KEYS.WEATHER_CACHE);
    return cache ? JSON.parse(cache) : {};
  } catch {
    return {};
  }
}

export function clearWeatherCache(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.WEATHER_CACHE);
  } catch (error) {
    console.error('Failed to clear weather cache:', error);
  }
}

export function getSettings(): UserSettings {
  try {
    const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return settings ? { ...DEFAULT_SETTINGS, ...JSON.parse(settings) } : DEFAULT_SETTINGS;
  } catch (error) {
    console.error('Failed to get settings:', error);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Partial<UserSettings>): void {
  try {
    const current = getSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
}

export function addRecentSearch(search: string): void {
  try {
    const recent = getRecentSearches();
    const updated = [
      search,
      ...recent.filter(s => s.toLowerCase() !== search.toLowerCase()),
    ].slice(0, 10);
    localStorage.setItem(STORAGE_KEYS.RECENT_SEARCHES, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to add recent search:', error);
  }
}

export function getRecentSearches(): string[] {
  try {
    const searches = localStorage.getItem(STORAGE_KEYS.RECENT_SEARCHES);
    return searches ? JSON.parse(searches) : [];
  } catch {
    return [];
  }
}

export function clearRecentSearches(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.RECENT_SEARCHES);
  } catch (error) {
    console.error('Failed to clear recent searches:', error);
  }
}
