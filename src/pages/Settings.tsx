import { X, Sun, Moon, Zap } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { useTheme } from '../contexts/ThemeContext';

interface SettingsProps {
  onClose: () => void;
}

export function Settings({ onClose }: SettingsProps) {
  const { settings, updateSettings } = useSettings();
  const { theme, setTheme } = useTheme();

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <div className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500 dark:text-gray-400" />
          </button>

          <div className="p-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Settings
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Appearance
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Theme
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['light', 'dark', 'auto'] as const).map(t => (
                        <button
                          key={t}
                          onClick={() => setTheme(t)}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            theme === t
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                        >
                          <div className="flex flex-col items-center gap-2">
                            {t === 'light' && <Sun className="w-6 h-6 text-gray-700 dark:text-gray-300" />}
                            {t === 'dark' && <Moon className="w-6 h-6 text-gray-700 dark:text-gray-300" />}
                            {t === 'auto' && <Zap className="w-6 h-6 text-gray-700 dark:text-gray-300" />}
                            <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                              {t}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Enable animations
                      </span>
                      <input
                        type="checkbox"
                        checked={settings.animationsEnabled}
                        onChange={e => updateSettings({ animationsEnabled: e.target.checked })}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Units
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Temperature
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {(['celsius', 'fahrenheit'] as const).map(unit => (
                        <button
                          key={unit}
                          onClick={() => updateSettings({ temperatureUnit: unit })}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            settings.temperatureUnit === unit
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                        >
                          <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                            {unit === 'celsius' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Wind Speed
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {(['kmh', 'mph'] as const).map(unit => (
                        <button
                          key={unit}
                          onClick={() => updateSettings({ windSpeedUnit: unit })}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            settings.windSpeedUnit === unit
                              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                        >
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {unit === 'kmh' ? 'km/h' : 'mph'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Data & Updates
                </h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Refresh Interval
                  </label>
                  <select
                    value={settings.refreshInterval}
                    onChange={e => updateSettings({ refreshInterval: Number(e.target.value) })}
                    className="w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={300000}>5 minutes</option>
                    <option value={600000}>10 minutes</option>
                    <option value={900000}>15 minutes</option>
                    <option value={1800000}>30 minutes</option>
                    <option value={3600000}>1 hour</option>
                  </select>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  About
                </h3>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <p>
                    Weather data provided by{' '}
                    <a
                      href="https://open-meteo.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Open-Meteo
                    </a>
                  </p>
                  <p>
                    Geocoding by{' '}
                    <a
                      href="https://nominatim.openstreetmap.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Nominatim (OpenStreetMap)
                    </a>
                  </p>
                  <p className="pt-4 text-xs">
                    WeatherCast uses free APIs with rate limits. Please use responsibly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
