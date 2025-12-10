# WeatherCast Architecture

## Overview

WeatherCast is built as a modern single-page application using React with TypeScript. The architecture follows clean separation of concerns with dedicated layers for UI, business logic, and data access.

## Core Principles

1. **Component-Based Architecture**: Reusable, composable UI components
2. **Type Safety**: Full TypeScript coverage for compile-time safety
3. **Separation of Concerns**: Clear boundaries between UI, logic, and data
4. **Performance**: Client-side caching, lazy loading, and optimized rendering
5. **Offline-First**: LocalStorage caching with graceful degradation
6. **Accessibility**: WCAG 2.1 AA compliant

## Layer Architecture

### 1. Presentation Layer (`src/components`, `src/pages`)

**Components**: Reusable UI building blocks
- `LocationCard`: Weather display for a single location
- `SearchBar`: Location search with autocomplete
- `WeatherChart`: Interactive hourly forecast chart
- `WeatherDetail`: Detailed weather modal view
- `MapView`: Interactive map with location pins

**Pages**: Top-level views
- `Landing`: Hero page with initial search
- `Dashboard`: Main application view with location grid
- `Settings`: User preferences and configuration

### 2. State Management

**React Query** (`@tanstack/react-query`):
- Server state caching and synchronization
- Automatic background refetching
- Optimistic updates
- Error handling and retry logic

**Context API**:
- `ThemeContext`: Global theme state (light/dark/auto)
- `SettingsContext`: User preferences (units, refresh intervals)

**Local State**:
- Component-level state with `useState`
- Derived state with `useMemo` and `useCallback`

### 3. Data Layer (`src/lib`)

**API Clients**:
- `openMeteo.ts`: Weather data from Open-Meteo API
  - Fetches current, hourly, and daily forecasts
  - Handles temperature unit conversion
  - Maps weather codes to descriptions

- `geocoding.ts`: Location search via Nominatim
  - Rate-limited to 1 request/second
  - Client-side result caching
  - Forward and reverse geocoding

**Data Services**:
- `supabase.ts`: Database operations for location watchlist
  - CRUD operations for locations
  - Row-level security policies
  - Optimistic updates

- `storage.ts`: LocalStorage utilities
  - Weather data caching
  - Settings persistence
  - Recent searches

**Business Logic**:
- `weatherSummary.ts`: Humanized weather descriptions
  - Rule-based summary generation
  - Personalized recommendations
  - Condition classification

### 4. Type System (`src/types`)

Centralized TypeScript definitions:
- `Location`: Geographic location data
- `WeatherData`: Complete weather forecast
- `UserSettings`: User preferences
- `GeocodingResult`: Search results

## Data Flow

```
User Interaction
       ↓
   Component
       ↓
   Hook (useWeatherData)
       ↓
   React Query
       ↓
   API Client (openMeteo)
       ↓
   External API
       ↓
   Response Processing
       ↓
   Cache (React Query + LocalStorage)
       ↓
   Component Re-render
```

## Caching Strategy

### Multi-Level Caching

1. **React Query Cache** (in-memory):
   - Default stale time: 10 minutes
   - Automatic background refetch
   - Shared across components

2. **LocalStorage Cache** (persistent):
   - Fallback when APIs unavailable
   - Survives page refreshes
   - Includes timestamp for expiry

3. **Geocoding Cache** (in-memory):
   - 1-hour expiry
   - Reduces API calls
   - Improves search responsiveness

## API Integration

### Open-Meteo (Weather)

**Endpoint**: `https://api.open-meteo.com/v1/forecast`

**Query Parameters**:
- `latitude`, `longitude`: Location coordinates
- `current`: Current weather variables
- `hourly`: 48-hour forecast variables
- `daily`: 7-day forecast variables
- `temperature_unit`: celsius/fahrenheit
- `timezone`: auto

**Rate Limits**: Fair use policy (no strict limit)

**Error Handling**:
- Network errors → use cached data
- Invalid coordinates → user notification
- Timeout → retry with exponential backoff

### Nominatim (Geocoding)

**Endpoint**: `https://nominatim.openstreetmap.org/search`

**Rate Limiting**:
- Client-side: 1 request/second
- User-Agent header required
- Result caching to minimize requests

**Error Handling**:
- Rate limit exceeded → use cached results
- Network error → show previous searches
- No results → user feedback

## Database Schema

### Locations Table

```sql
CREATE TABLE locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid DEFAULT NULL,
  name text NOT NULL,
  latitude numeric NOT NULL,
  longitude numeric NOT NULL,
  country text,
  state text,
  timezone text,
  display_name text NOT NULL,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
```

**Row Level Security**:
- Users can only access their own locations
- Anonymous users supported (user_id = NULL)
- Policies for SELECT, INSERT, UPDATE, DELETE

## Performance Optimizations

1. **Code Splitting**: Dynamic imports for heavy dependencies
2. **Lazy Loading**: Components loaded on-demand
3. **Debounced Search**: 500ms delay on search input
4. **Memoization**: Expensive computations cached
5. **Optimistic Updates**: Instant UI feedback
6. **Virtual Scrolling**: Large lists (if needed in future)

## Security Considerations

1. **API Keys**: Environment variables only
2. **XSS Prevention**: React's built-in escaping
3. **HTTPS Only**: All API calls over HTTPS
4. **RLS Policies**: Database-level access control
5. **Input Validation**: All user inputs sanitized
6. **No Sensitive Data**: No PII collection or storage

## Accessibility Features

1. **Keyboard Navigation**: All interactive elements accessible
2. **ARIA Labels**: Screen reader descriptions
3. **Semantic HTML**: Proper heading hierarchy
4. **Color Contrast**: WCAG AA compliance
5. **Focus Management**: Visible focus indicators
6. **Alt Text**: Descriptive image alternatives

## Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile**: iOS Safari 14+, Chrome Mobile 90+
- **Features**: ES2020, CSS Grid, Flexbox, CSS Custom Properties

## Future Enhancements

1. **PWA Support**: Service worker for true offline support
2. **Push Notifications**: Severe weather alerts
3. **Historical Data**: Weather trends and comparisons
4. **Social Sharing**: Share locations and forecasts
5. **Internationalization**: Multi-language support
6. **Weather Radar**: Precipitation maps
7. **Advanced Charts**: More detailed visualizations
8. **User Authentication**: Supabase Auth integration

## Testing Strategy

### Current Coverage
- API clients with mock responses
- Weather summary generator logic
- Component rendering (basic)

### Recommended Additions
- E2E tests with Playwright/Cypress
- Component tests with Testing Library
- Integration tests for API flows
- Accessibility tests with axe-core

## Deployment Architecture

```
User Browser
     ↓
CDN (Vercel/Netlify)
     ↓
Static Assets (HTML/CSS/JS)
     ↓
External APIs:
- Open-Meteo (Weather)
- Nominatim (Geocoding)
- OpenStreetMap (Tiles)
     ↓
Supabase (Database)
```

## Monitoring & Observability

### Recommended Tools
- **Error Tracking**: Sentry
- **Analytics**: Plausible (privacy-friendly)
- **Performance**: Web Vitals
- **Uptime**: UptimeRobot

### Key Metrics
- API response times
- Cache hit rates
- Error rates by API
- User engagement (locations per user)
- Page load performance (LCP, FID, CLS)
