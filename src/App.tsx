import { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './contexts/ThemeContext';
import { SettingsProvider } from './contexts/SettingsContext';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Settings } from './pages/Settings';
import { MapView } from './components/MapView';
import { GeocodingResult, Location } from './types/weather';
import { getLocations, addLocation } from './lib/supabase';
import { useMultipleWeatherData } from './hooks/useWeatherData';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
});

function AppContent() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'dashboard'>('landing');
  const [showSettings, setShowSettings] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [locations, setLocations] = useState<Location[]>([]);

  const { data: weatherData } = useMultipleWeatherData(locations);

  useEffect(() => {
    loadInitialLocations();
  }, []);

  const loadInitialLocations = async () => {
    const locs = await getLocations();
    if (locs.length > 0) {
      setLocations(locs);
      setCurrentPage('dashboard');
    }
  };

  const handleLocationSelect = async (result: GeocodingResult) => {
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
      setCurrentPage('dashboard');
    }
  };

  return (
    <>
      {currentPage === 'landing' && (
        <Landing onLocationSelect={handleLocationSelect} />
      )}

      {currentPage === 'dashboard' && (
        <Dashboard
          onOpenSettings={() => setShowSettings(true)}
          onOpenMap={() => setShowMap(true)}
        />
      )}

      {showSettings && <Settings onClose={() => setShowSettings(false)} />}

      {showMap && (
        <MapView
          locations={locations}
          weatherData={weatherData}
          onClose={() => setShowMap(false)}
        />
      )}
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <SettingsProvider>
          <AppContent />
        </SettingsProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
