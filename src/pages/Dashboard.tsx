import { useState, useEffect } from 'react';
import { Map as MapIcon, Grid, Settings as SettingsIcon, Plus, Sun, Moon } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { LocationCard, LocationCardSkeleton } from '../components/LocationCard';
import { WeatherDetail } from '../components/WeatherDetail';
import { useMultipleWeatherData } from '../hooks/useWeatherData';
import { getLocations, addLocation, removeLocation } from '../lib/supabase';
import { GeocodingResult, Location, WeatherData } from '../types/weather';
import { useTheme } from '../contexts/ThemeContext';

interface DashboardProps {
  onOpenSettings: () => void;
  onOpenMap: () => void;
}

export function Dashboard({ onOpenSettings, onOpenMap }: DashboardProps) {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedWeather, setSelectedWeather] = useState<WeatherData | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const { resolvedTheme, setTheme, theme } = useTheme();

  const { data: weatherData, isLoading, error } = useMultipleWeatherData(locations);

  useEffect(() => {
    loadLocations();
  }, []);

  const loadLocations = async () => {
    const locs = await getLocations();
    setLocations(locs);
  };

  const handleAddLocation = async (result: GeocodingResult) => {
    const newLocation: Omit<Location, 'id'> = {
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
      country: result.country,
      state: result.state,
    };

    const added = await addLocation(newLocation);
    if (added) {
      setLocations(prev => [...prev, added]);
      setShowSearch(false);
    }
  };

  const handleRemoveLocation = async (id: string) => {
    const success = await removeLocation(id);
    if (success) {
      setLocations(prev => prev.filter(loc => loc.id !== id));
    }
  };

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('auto');
    else setTheme('light');
  };

  const hasLocations = locations.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                WeatherCast
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                title={`Current: ${theme}`}
              >
                {resolvedTheme === 'dark' ? (
                  <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                )}
              </button>
              <button
                onClick={onOpenMap}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <MapIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <button
                onClick={onOpenSettings}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <SettingsIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            </div>
          </div>

          {showSearch && (
            <div className="mt-4">
              <SearchBar onSelectLocation={handleAddLocation} />
            </div>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!hasLocations && !isLoading && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <Plus className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Add Your First Location
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Start tracking weather by adding a location to your dashboard.
              </p>
              <button
                onClick={() => setShowSearch(true)}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors"
              >
                Add Location
              </button>
            </div>
          </div>
        )}

        {hasLocations && (
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Your Locations
            </h2>
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors"
            >
              <Plus className="w-5 h-5" />
              Add Location
            </button>
          </div>
        )}

        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <LocationCardSkeleton key={i} />
            ))}
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 text-center">
            <p className="text-red-600 dark:text-red-400">
              Unable to load weather data. Using cached data if available.
            </p>
          </div>
        )}

        {weatherData && weatherData.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {weatherData.map(weather => (
              <LocationCard
                key={weather.location.id}
                weather={weather}
                onRemove={() => handleRemoveLocation(weather.location.id)}
                onClick={() => setSelectedWeather(weather)}
              />
            ))}
          </div>
        )}
      </main>

      {selectedWeather && (
        <WeatherDetail
          weather={selectedWeather}
          onClose={() => setSelectedWeather(null)}
        />
      )}
    </div>
  );
}
