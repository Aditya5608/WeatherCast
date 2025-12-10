import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import L from 'leaflet';
import { Location, WeatherData } from '../types/weather';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  locations: Location[];
  weatherData?: WeatherData[];
  onClose: () => void;
  onLocationClick?: (location: Location) => void;
}

export function MapView({ locations, weatherData, onClose, onLocationClick }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView([20, 0], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || locations.length === 0) return;

    const markers: L.Marker[] = [];

    locations.forEach((location, index) => {
      const weather = weatherData?.find(w => w.location.id === location.id);
      const temp = weather ? Math.round(weather.current.temperature) : '?';

      const icon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div class="flex flex-col items-center">
            <div class="bg-blue-600 text-white px-3 py-1 rounded-full shadow-lg text-sm font-bold">
              ${temp}°
            </div>
            <div class="w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-blue-600"></div>
          </div>
        `,
        iconSize: [60, 40],
        iconAnchor: [30, 40],
      });

      const marker = L.marker([location.latitude, location.longitude], { icon })
        .addTo(mapInstanceRef.current!)
        .bindPopup(
          `
          <div class="text-center">
            <div class="font-bold text-gray-900">${location.name}</div>
            ${location.country ? `<div class="text-sm text-gray-600">${location.country}</div>` : ''}
            ${weather ? `<div class="text-lg font-bold text-blue-600 mt-2">${temp}°</div>` : ''}
          </div>
          `,
          {
            className: 'custom-popup',
          }
        );

      if (onLocationClick) {
        marker.on('click', () => onLocationClick(location));
      }

      markers.push(marker);
    });

    if (locations.length === 1) {
      mapInstanceRef.current.setView(
        [locations[0].latitude, locations[0].longitude],
        10
      );
    } else if (locations.length > 1) {
      const bounds = L.latLngBounds(
        locations.map(loc => [loc.latitude, loc.longitude] as [number, number])
      );
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
    }

    return () => {
      markers.forEach(marker => marker.remove());
    };
  }, [locations, weatherData, onLocationClick]);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="h-screen p-4 flex items-center justify-center">
        <div className="relative w-full h-full max-w-6xl max-h-[90vh] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg shadow-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-500 dark:text-gray-400" />
          </button>

          <div ref={mapRef} className="w-full h-full" />
        </div>
      </div>

      <style>{`
        .custom-marker {
          background: transparent;
          border: none;
        }
        .leaflet-popup-content-wrapper {
          border-radius: 0.75rem;
        }
        .leaflet-popup-tip {
          display: none;
        }
      `}</style>
    </div>
  );
}
