import { useState } from 'react';
import { Cloud, MapPin, Zap, Shield } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { GeocodingResult } from '../types/weather';

interface LandingProps {
  onLocationSelect: (result: GeocodingResult) => void;
}

export function Landing({ onLocationSelect }: LandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Cloud className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
              WeatherCast
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Your beautiful, intelligent weather companion. Track multiple locations with
            accurate forecasts and personalized insights.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <SearchBar
            onSelectLocation={onLocationSelect}
            placeholder="Search for any city to get started..."
            autoFocus
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Multi-Location Tracking
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor weather for all your favorite places in one beautiful dashboard.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Smart Insights
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Get human-friendly summaries and personalized recommendations.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Always Available
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Offline support with cached data ensures you're never without forecasts.
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Free weather data from Open-Meteo • Geocoding by OpenStreetMap
          </p>
        </div>
      </div>
    </div>
  );
}
