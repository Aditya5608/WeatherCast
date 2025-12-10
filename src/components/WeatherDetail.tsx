import { format } from 'date-fns';
import { X, Sunrise, Sunset, Wind, Droplets, Sun, CloudRain } from 'lucide-react';
import { WeatherData } from '../types/weather';
import { WeatherChart } from './WeatherChart';
import { getWeatherCodeDescription, getWeatherIcon } from '../lib/openMeteo';
import { getRecommendations } from '../lib/weatherSummary';
import { useSettings } from '../contexts/SettingsContext';
import * as Icons from 'lucide-react';

interface WeatherDetailProps {
  weather: WeatherData;
  onClose: () => void;
}

export function WeatherDetail({ weather, onClose }: WeatherDetailProps) {
  const { settings } = useSettings();
  const recommendations = getRecommendations(weather);
  const tempUnit = settings.temperatureUnit === 'celsius' ? 'C' : 'F';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <div className="relative w-full max-w-4xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors z-10"
          >
            <X className="w-6 h-6 text-gray-500 dark:text-gray-400" />
          </button>

          <div className="p-8">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {weather.location.name}
              </h2>
              <p className="text-gray-500 dark:text-gray-400">
                {weather.location.state && `${weather.location.state}, `}
                {weather.location.country}
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                24-Hour Forecast
              </h3>
              <WeatherChart
                hourly={weather.hourly}
                temperatureUnit={settings.temperatureUnit}
              />
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                7-Day Forecast
              </h3>
              <div className="grid gap-3">
                {weather.daily.time.map((date, index) => {
                  const iconName = getWeatherIcon(weather.daily.weatherCode[index]);
                  const IconComponent = (Icons as any)[
                    iconName
                      .split('-')
                      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join('')
                  ] || Icons.Cloud;

                  return (
                    <div
                      key={date}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-20 text-sm font-medium text-gray-900 dark:text-white">
                          {index === 0 ? 'Today' : format(new Date(date), 'EEE, MMM d')}
                        </div>
                        <IconComponent className="w-8 h-8 text-blue-500" />
                        <div className="flex-1 text-sm text-gray-600 dark:text-gray-400">
                          {getWeatherCodeDescription(weather.daily.weatherCode[index])}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {weather.daily.precipitation[index] > 0 && (
                          <div className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400">
                            <CloudRain className="w-4 h-4" />
                            {weather.daily.precipitation[index].toFixed(1)}mm
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <span className="text-gray-900 dark:text-white">
                            {Math.round(weather.daily.temperatureMax[index])}°
                          </span>
                          <span className="text-gray-400">/</span>
                          <span className="text-gray-500 dark:text-gray-400">
                            {Math.round(weather.daily.temperatureMin[index])}°
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Current Conditions
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="w-5 h-5 text-blue-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Humidity</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {weather.current.humidity}%
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Wind className="w-5 h-5 text-blue-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Wind Speed</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {Math.round(weather.current.windSpeed)}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">km/h</div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Sun className="w-5 h-5 text-orange-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">UV Index</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {weather.current.uvIndex.toFixed(1)}
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Sunrise className="w-5 h-5 text-orange-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Sunrise</span>
                  </div>
                  <div className="text-xl font-bold text-gray-900 dark:text-white">
                    {format(new Date(weather.daily.sunrise[0]), 'HH:mm')}
                  </div>
                </div>
              </div>
            </div>

            {recommendations.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Recommendations
                </h3>
                <div className="space-y-2">
                  {recommendations.map((rec, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2" />
                      <p className="text-sm text-gray-700 dark:text-gray-300">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
