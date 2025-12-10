import { useQuery } from '@tanstack/react-query';
import { Location, WeatherData } from '../types/weather';
import { getWeather } from '../lib/openMeteo';
import { cacheWeatherData, getCachedWeatherData } from '../lib/storage';
import { useSettings } from '../contexts/SettingsContext';

export function useWeatherData(location: Location | null) {
  const { settings } = useSettings();

  return useQuery({
    queryKey: ['weather', location?.id, settings.temperatureUnit],
    queryFn: async (): Promise<WeatherData> => {
      if (!location) {
        throw new Error('No location provided');
      }

      try {
        const weather = await getWeather(location, settings.temperatureUnit);
        cacheWeatherData(weather);
        return weather;
      } catch (error) {
        const cached = getCachedWeatherData(location.id);
        if (cached) {
          return cached.data;
        }
        throw error;
      }
    },
    enabled: !!location,
    staleTime: settings.refreshInterval,
    refetchInterval: settings.refreshInterval,
    retry: 2,
  });
}

export function useMultipleWeatherData(locations: Location[]) {
  const { settings } = useSettings();

  return useQuery({
    queryKey: ['weather-multiple', locations.map(l => l.id).join(','), settings.temperatureUnit],
    queryFn: async (): Promise<WeatherData[]> => {
      const promises = locations.map(async location => {
        try {
          const weather = await getWeather(location, settings.temperatureUnit);
          cacheWeatherData(weather);
          return weather;
        } catch (error) {
          const cached = getCachedWeatherData(location.id);
          if (cached) {
            return cached.data;
          }
          throw error;
        }
      });

      return Promise.all(promises);
    },
    enabled: locations.length > 0,
    staleTime: settings.refreshInterval,
    refetchInterval: settings.refreshInterval,
    retry: 1,
  });
}
