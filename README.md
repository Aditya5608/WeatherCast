# WeatherCast

A beautiful, modern, multi-location weather forecast web application built with React, TypeScript, and Tailwind CSS. Track weather for multiple locations with intelligent forecasts, humanized summaries, and personalized recommendations.

## Features

- **Multi-Location Tracking**: Monitor weather for all your favorite places in one dashboard
- **Smart Weather Summaries**: Human-friendly descriptions instead of raw data
- **Interactive Charts**: 24-hour and 7-day forecasts with beautiful visualizations
- **Map View**: See all your locations on an interactive map with current temperatures
- **Dark Mode**: Automatic, light, or dark theme support
- **Offline Support**: Cached weather data ensures you're never without forecasts
- **Responsive Design**: Works beautifully on mobile, tablet, and desktop
- **Accessibility**: Keyboard navigation and screen reader support

## Free APIs Used

This project uses **only free APIs with no paid tiers required**:

### Weather Data
- **[Open-Meteo](https://open-meteo.com)**: Primary weather data source
  - No API key required
  - Free unlimited access
  - Provides hourly/daily forecasts, temperature, precipitation, wind, UV index
  - Rate limit: Fair use policy (please don't abuse)

### Geocoding
- **[Nominatim (OpenStreetMap)](https://nominatim.openstreetmap.org)**: Location search and geocoding
  - No API key required
  - Free for fair use
  - Rate limit: 1 request per second (enforced client-side)
  - Please include a User-Agent header (already implemented)

### Maps
- **[OpenStreetMap](https://www.openstreetmap.org)**: Map tiles via Leaflet
  - Free to use with attribution
  - Tile usage policy: Don't overload the servers

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Query for server state
- **Charts**: Recharts
- **Maps**: Leaflet
- **Database**: Supabase (for location watchlist)
- **Date Handling**: date-fns

## Project Structure

```
weathercast/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── LocationCard.tsx
│   │   ├── SearchBar.tsx
│   │   ├── WeatherChart.tsx
│   │   ├── WeatherDetail.tsx
│   │   └── MapView.tsx
│   ├── contexts/            # React contexts
│   │   ├── ThemeContext.tsx
│   │   └── SettingsContext.tsx
│   ├── hooks/              # Custom React hooks
│   │   └── useWeatherData.ts
│   ├── lib/                # Core utilities and API clients
│   │   ├── openMeteo.ts   # Open-Meteo API client
│   │   ├── geocoding.ts   # Nominatim geocoding client
│   │   ├── weatherSummary.ts  # Humanized weather summaries
│   │   ├── storage.ts     # LocalStorage utilities
│   │   └── supabase.ts    # Supabase client
│   ├── pages/              # Page components
│   │   ├── Landing.tsx
│   │   ├── Dashboard.tsx
│   │   └── Settings.tsx
│   ├── types/              # TypeScript types
│   │   └── weather.ts
│   ├── App.tsx
│   └── main.tsx
├── .env.example            # Environment variables template
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weathercast
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure Supabase:
   - Create a free account at [supabase.com](https://supabase.com)
   - Create a new project
   - Copy your project URL and anon key to `.env`:
```
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

5. The database schema is automatically created via migrations when the app first runs

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy

### Netlify

1. Push your code to GitHub
2. Import the project in Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variables in Netlify dashboard

### Other Platforms

Any static hosting service that supports Vite/React apps will work (GitHub Pages, Cloudflare Pages, etc.)

## API Usage & Rate Limits

### Respectful Usage Guidelines

This app is designed to be respectful of free API services:

1. **Client-side caching**: Weather data is cached locally with configurable refresh intervals (default: 10 minutes)
2. **Rate limiting**: Nominatim requests are throttled to 1 per second
3. **Offline fallback**: If APIs are unavailable, cached data is used
4. **Efficient queries**: Only necessary data is requested from APIs

### Recommended Practices

- Don't set refresh intervals below 5 minutes
- Clear your location cache occasionally
- If you get rate-limited, the app will use cached data
- For production use with many users, consider:
  - Self-hosting Nominatim
  - Using a commercial geocoding API
  - Implementing server-side caching

## Configuration

### Settings

Users can configure:
- **Temperature Unit**: Celsius or Fahrenheit
- **Wind Speed Unit**: km/h or mph
- **Theme**: Light, Dark, or Auto (follows system)
- **Animations**: Enable/disable animations
- **Refresh Interval**: How often to update weather data (5-60 minutes)

### Storage

The app uses:
- **Supabase**: Persistent storage for location watchlist
- **LocalStorage**:
  - Cached weather data
  - User settings
  - Recent searches

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Keyboard navigation support
- ARIA labels and semantic HTML
- Screen reader compatible
- Color contrast compliant (WCAG 2.1 AA)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- Weather data: [Open-Meteo](https://open-meteo.com)
- Geocoding: [Nominatim](https://nominatim.openstreetmap.org) / OpenStreetMap contributors
- Map tiles: [OpenStreetMap](https://www.openstreetmap.org) contributors
- Icons: [Lucide](https://lucide.dev)

## Support

If you encounter issues:
1. Check that your Supabase credentials are correct
2. Verify you're not hitting API rate limits
3. Check browser console for errors
4. Open an issue on GitHub

## Privacy

WeatherCast:
- Does not collect or store personal information
- All settings and cache are stored locally
- Location data is stored in your Supabase instance (you control the data)
- No analytics or tracking
- No third-party cookies

---

**Built with care for weather enthusiasts** ☁️ 🌤️ ⛈️
