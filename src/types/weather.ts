export type TemperatureUnit = 'celsius' | 'fahrenheit';
export type WindSpeedUnit = 'kmh' | 'mph';

export interface Location {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  state?: string;
  timezone?: string;
}

export interface CurrentWeather {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  weatherCode: number;
  uvIndex: number;
  time: string;
}

export interface HourlyForecast {
  time: string[];
  temperature: number[];
  precipitation: number[];
  weatherCode: number[];
  windSpeed: number[];
  humidity: number[];
}

export interface DailyForecast {
  time: string[];
  temperatureMax: number[];
  temperatureMin: number[];
  precipitation: number[];
  weatherCode: number[];
  sunrise: string[];
  sunset: string[];
  uvIndexMax: number[];
}

export interface WeatherData {
  location: Location;
  current: CurrentWeather;
  hourly: HourlyForecast;
  daily: DailyForecast;
  lastUpdated: string;
}

export interface GeocodingResult {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  state?: string;
  displayName: string;
}

export interface UserSettings {
  temperatureUnit: TemperatureUnit;
  windSpeedUnit: WindSpeedUnit;
  defaultLocation?: Location;
  refreshInterval: number;
  animationsEnabled: boolean;
  theme: 'light' | 'dark' | 'auto';
}

export interface WeatherSummary {
  short: string;
  detailed: string;
  conditions: string[];
}
