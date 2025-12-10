# API Documentation

## Overview

This document describes the API integration layer for WeatherCast, including all external API interactions and internal API client implementations.

## External APIs

### 1. Open-Meteo Weather API

**Base URL**: `https://api.open-meteo.com/v1`

#### Get Weather Forecast

**Endpoint**: `/forecast`

**Method**: GET

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| latitude | number | Yes | Latitude (-90 to 90) |
| longitude | number | Yes | Longitude (-180 to 180) |
| current | string | Yes | Comma-separated current variables |
| hourly | string | Yes | Comma-separated hourly variables |
| daily | string | Yes | Comma-separated daily variables |
| temperature_unit | string | No | celsius or fahrenheit (default: celsius) |
| wind_speed_unit | string | No | kmh, mph, ms, kn (default: kmh) |
| timezone | string | No | Timezone or 'auto' (default: GMT) |
| forecast_days | number | No | Number of days (1-16, default: 7) |

**Example Request**:
```
GET https://api.open-meteo.com/v1/forecast?
  latitude=40.7128&
  longitude=-74.0060&
  current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m&
  hourly=temperature_2m,precipitation,weather_code,wind_speed_10m,relative_humidity_2m&
  daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,sunrise,sunset,uv_index_max&
  temperature_unit=celsius&
  timezone=auto&
  forecast_days=7
```

**Response Structure**:
```json
{
  "latitude": 40.7128,
  "longitude": -74.006,
  "timezone": "America/New_York",
  "current": {
    "time": "2024-12-09T12:00",
    "temperature_2m": 15.2,
    "apparent_temperature": 13.5,
    "relative_humidity_2m": 65,
    "weather_code": 2,
    "wind_speed_10m": 12.5,
    "wind_direction_10m": 180
  },
  "hourly": {
    "time": ["2024-12-09T00:00", "2024-12-09T01:00", ...],
    "temperature_2m": [12.5, 12.1, ...],
    "precipitation": [0, 0, ...],
    "weather_code": [1, 2, ...],
    "wind_speed_10m": [10.2, 11.3, ...],
    "relative_humidity_2m": [68, 70, ...]
  },
  "daily": {
    "time": ["2024-12-09", "2024-12-10", ...],
    "temperature_2m_max": [18.5, 19.2, ...],
    "temperature_2m_min": [10.1, 11.3, ...],
    "precipitation_sum": [0, 5.2, ...],
    "weather_code": [2, 61, ...],
    "sunrise": ["2024-12-09T07:10:00", ...],
    "sunset": ["2024-12-09T16:30:00", ...],
    "uv_index_max": [3.2, 4.1, ...]
  }
}
```

**Weather Codes**:
| Code | Description |
|------|-------------|
| 0 | Clear sky |
| 1-3 | Mainly clear, partly cloudy, overcast |
| 45, 48 | Fog |
| 51-55 | Drizzle (light, moderate, dense) |
| 61-65 | Rain (slight, moderate, heavy) |
| 71-77 | Snow |
| 80-82 | Rain showers |
| 85-86 | Snow showers |
| 95-99 | Thunderstorm |

**Rate Limits**:
- No strict rate limit
- Fair use policy (don't abuse)
- Recommended: Cache results for 10+ minutes

**Error Responses**:
- `400`: Invalid parameters
- `429`: Too many requests
- `500`: Server error

---

### 2. Nominatim Geocoding API

**Base URL**: `https://nominatim.openstreetmap.org`

#### Search Locations

**Endpoint**: `/search`

**Method**: GET

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| q | string | Yes | Search query |
| format | string | Yes | json, xml, jsonv2 |
| limit | number | No | Max results (default: 10) |
| addressdetails | number | No | Include address breakdown (0/1) |

**Required Headers**:
```
User-Agent: WeatherCast/1.0
```

**Example Request**:
```
GET https://nominatim.openstreetmap.org/search?
  q=New+York&
  format=json&
  limit=5&
  addressdetails=1
```

**Response Structure**:
```json
[
  {
    "place_id": 123456,
    "lat": "40.7127753",
    "lon": "-74.0059728",
    "display_name": "New York, United States",
    "name": "New York",
    "address": {
      "city": "New York",
      "state": "New York",
      "country": "United States",
      "country_code": "us"
    }
  }
]
```

#### Reverse Geocoding

**Endpoint**: `/reverse`

**Method**: GET

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| lat | number | Yes | Latitude |
| lon | number | Yes | Longitude |
| format | string | Yes | json, xml, jsonv2 |
| addressdetails | number | No | Include address breakdown (0/1) |

**Example Request**:
```
GET https://nominatim.openstreetmap.org/reverse?
  lat=40.7128&
  lon=-74.0060&
  format=json&
  addressdetails=1
```

**Rate Limits**:
- **Maximum**: 1 request per second
- Enforced client-side in our implementation
- Use caching to minimize requests

**Usage Policy**:
- Always include User-Agent header
- Cache results when possible
- Don't use for bulk geocoding
- Consider self-hosting for heavy use

---

## Internal API Clients

### Weather Client (`src/lib/openMeteo.ts`)

#### `getWeather(location, temperatureUnit)`

Fetches complete weather data for a location.

**Parameters**:
- `location`: Location object with latitude/longitude
- `temperatureUnit`: 'celsius' or 'fahrenheit'

**Returns**: Promise<WeatherData>

**Features**:
- Automatic unit conversion
- 10-second timeout
- Throws on errors for React Query retry

**Example**:
```typescript
import { getWeather } from './lib/openMeteo';

const weather = await getWeather(
  { id: '1', name: 'London', latitude: 51.5074, longitude: -0.1278 },
  'celsius'
);
```

#### `getWeatherCodeDescription(code)`

Converts weather code to human-readable description.

**Parameters**:
- `code`: Weather code (0-99)

**Returns**: string

**Example**:
```typescript
getWeatherCodeDescription(61); // "Slight rain"
```

#### `getWeatherIcon(code)`

Maps weather code to icon name (Lucide icon).

**Parameters**:
- `code`: Weather code (0-99)

**Returns**: string

**Example**:
```typescript
getWeatherIcon(61); // "cloud-rain"
```

---

### Geocoding Client (`src/lib/geocoding.ts`)

#### `geocodeSearch(query)`

Searches for locations matching query.

**Parameters**:
- `query`: Search string (minimum 2 characters)

**Returns**: Promise<GeocodingResult[]>

**Features**:
- Rate limited to 1 request/second
- Client-side caching (1 hour)
- Returns empty array on error

**Example**:
```typescript
import { geocodeSearch } from './lib/geocoding';

const results = await geocodeSearch('Paris');
```

#### `reverseGeocode(latitude, longitude)`

Converts coordinates to location name.

**Parameters**:
- `latitude`: number
- `longitude`: number

**Returns**: Promise<GeocodingResult | null>

**Example**:
```typescript
import { reverseGeocode } from './lib/geocoding';

const location = await reverseGeocode(48.8566, 2.3522);
```

#### `clearGeocodingCache()`

Clears the in-memory geocoding cache.

**Example**:
```typescript
import { clearGeocodingCache } from './lib/geocoding';

clearGeocodingCache();
```

---

### Weather Summary Generator (`src/lib/weatherSummary.ts`)

#### `generateWeatherSummary(weather)`

Creates human-friendly weather summary.

**Parameters**:
- `weather`: WeatherData object

**Returns**: WeatherSummary with:
- `short`: Brief description (e.g., "Clear sky, 22°")
- `detailed`: 1-2 sentence summary
- `conditions`: Array of condition tags

**Example**:
```typescript
import { generateWeatherSummary } from './lib/weatherSummary';

const summary = generateWeatherSummary(weatherData);
console.log(summary.detailed);
// "Enjoy clear sky conditions temperatures between 15° and 23°."
```

#### `getRecommendations(weather)`

Provides personalized weather recommendations.

**Parameters**:
- `weather`: WeatherData object

**Returns**: string[] (array of recommendations)

**Example**:
```typescript
import { getRecommendations } from './lib/weatherSummary';

const recs = getRecommendations(weatherData);
// ["Bring an umbrella", "Apply sunscreen and wear sunglasses"]
```

---

## React Hooks

### `useWeatherData(location)`

React Query hook for fetching weather data.

**Parameters**:
- `location`: Location object or null

**Returns**: UseQueryResult<WeatherData>

**Features**:
- Automatic caching with React Query
- Background refetch based on settings
- Fallback to LocalStorage cache
- Retry on failure

**Example**:
```typescript
import { useWeatherData } from './hooks/useWeatherData';

function WeatherComponent({ location }) {
  const { data, isLoading, error } = useWeatherData(location);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading weather</div>;

  return <div>{data.current.temperature}°</div>;
}
```

### `useMultipleWeatherData(locations)`

Fetches weather for multiple locations in parallel.

**Parameters**:
- `locations`: Array of Location objects

**Returns**: UseQueryResult<WeatherData[]>

**Example**:
```typescript
import { useMultipleWeatherData } from './hooks/useWeatherData';

function Dashboard({ locations }) {
  const { data, isLoading } = useMultipleWeatherData(locations);

  return data?.map(weather => (
    <LocationCard key={weather.location.id} weather={weather} />
  ));
}
```

---

## Error Handling

### API Errors

All API clients follow consistent error handling:

1. **Network Errors**: Caught and logged, fallback to cache
2. **Rate Limits**: Exponential backoff, use cached data
3. **Invalid Data**: Validation errors thrown
4. **Timeouts**: 10-second timeout, retry logic

### User-Facing Errors

- **Offline**: "Using cached data (last updated: ...)"
- **Rate Limited**: "Too many requests, showing cached data"
- **No Results**: "No locations found for 'query'"
- **API Down**: "Weather service unavailable, using cached data"

---

## Caching Strategy

### React Query Cache
- **staleTime**: 10 minutes (configurable)
- **cacheTime**: 30 minutes
- **refetchInterval**: Based on user settings

### LocalStorage Cache
- **Key**: `weathercast_cache`
- **Expiry**: Checked on read
- **Fallback**: Used when React Query fails

### Geocoding Cache
- **Type**: In-memory Map
- **Duration**: 1 hour
- **Size**: Unlimited (client-side only)

---

## Best Practices

1. **Always include error handling** in components
2. **Use the hooks** instead of calling API clients directly
3. **Respect rate limits** (enforced automatically)
4. **Cache aggressively** to minimize API calls
5. **Show loading states** for better UX
6. **Provide fallbacks** for offline/error scenarios
7. **Test with mock data** during development

---

## Testing APIs

### Open-Meteo Test Request
```bash
curl "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m"
```

### Nominatim Test Request
```bash
curl -H "User-Agent: WeatherCast/1.0" \
  "https://nominatim.openstreetmap.org/search?q=Berlin&format=json&limit=1"
```
