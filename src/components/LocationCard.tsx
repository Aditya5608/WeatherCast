import { format } from 'date-fns';
import { MapPin, Droplets, Wind, Eye, Sun, Trash2, Loader } from 'lucide-react';
import { WeatherData } from '../types/weather';
import { getWeatherIcon } from '../lib/openMeteo';
import { generateWeatherSummary } from '../lib/weatherSummary';
import { useSettings } from '../contexts/SettingsContext';
import * as Icons from 'lucide-react';

interface LocationCardProps {
  weather: WeatherData;
  onRemove?: () => void;
  onClick?: () => void;
}

export function LocationCard({ weather, onRemove, onClick }: LocationCardProps) {
  const { settings } = useSettings();
  const summary = generateWeatherSummary(weather);
  const iconName = getWeatherIcon(weather.current.weatherCode);
  const IconComponent = (Icons as any)[iconName.split('-').map((word: string) =>
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join('')] || Icons.Cloud;

  const tempUnit = settings.temperatureUnit === 'celsius' ? 'C' : 'F';

  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 cursor-pointer"
      onClick={onClick}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-500" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {weather.location.name}
              </h3>
              {weather.location.country && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {weather.location.state && `${weather.location.state}, `}
                  {weather.location.country}
                </p>
              )}
            </div>
          </div>
          {onRemove && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <IconComponent className="w-16 h-16 text-blue-500" />
            <div>
              <div className="text-5xl font-bold text-gray-900 dark:text-white">
                {Math.round(weather.current.temperature)}°
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Feels like {Math.round(weather.current.feelsLike)}°{tempUnit}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {summary.detailed}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Humidity</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {weather.current.humidity}%
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-blue-500" />
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Wind Speed</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {Math.round(weather.current.windSpeed)} km/h
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-orange-500" />
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">UV Index</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {weather.current.uvIndex.toFixed(1)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-blue-500" />
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Visibility</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                Good
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>Last updated: {format(new Date(weather.lastUpdated), 'HH:mm')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LocationCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 animate-pulse">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-32" />
        </div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-24" />
        </div>
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
        </div>
      </div>
    </div>
  );
}
