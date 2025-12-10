# WeatherCast Quick Start Guide

Get WeatherCast up and running in 5 minutes!

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- A Supabase account (free tier works great)

## Step 1: Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd weathercast

# Install dependencies
npm install
```

## Step 2: Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and sign up (free)
2. Create a new project
3. Wait for the project to be ready (takes ~2 minutes)
4. Go to **Settings** → **API**
5. Copy your **Project URL** and **anon/public key**

## Step 3: Configure Environment

```bash
# Create .env file
cp .env.example .env

# Edit .env and add your Supabase credentials:
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

## Step 4: Run the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Step 5: Start Using WeatherCast

1. **Search for a location**: Type a city name in the search bar
2. **Add to watchlist**: Click on a search result to add it
3. **View details**: Click on any location card for detailed forecasts
4. **Explore features**:
   - Toggle dark mode (sun/moon icon)
   - Open map view (map icon)
   - Adjust settings (gear icon)

## Common Setup Issues

### Issue: "Missing Supabase environment variables"
**Solution**: Make sure your `.env` file is in the root directory and contains both `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

### Issue: Weather data not loading
**Solution**:
1. Check your internet connection
2. Open browser console for error messages
3. Verify Open-Meteo is accessible: visit [https://open-meteo.com](https://open-meteo.com)

### Issue: Search not working
**Solution**:
1. Make sure you're typing at least 2 characters
2. Wait 500ms for debounce to complete
3. Check if Nominatim is accessible: [https://nominatim.openstreetmap.org](https://nominatim.openstreetmap.org)

### Issue: Database error when adding locations
**Solution**:
1. Verify Supabase credentials in `.env`
2. Check that the database migration ran successfully
3. Go to your Supabase dashboard → SQL Editor → run the migration from `supabase/migrations/`

## Next Steps

- **Customize settings**: Click the gear icon to set temperature units, refresh intervals, etc.
- **Add multiple locations**: Track weather for all your favorite places
- **Explore the map**: View all locations on an interactive map
- **Try offline mode**: Disconnect internet and see cached data in action

## Development Tips

### Hot Reload
Changes to `.tsx`, `.ts`, and `.css` files trigger instant hot reload.

### View Console
Open browser DevTools (F12) to see:
- API requests and responses
- Error messages
- React Query cache status

### Clear Cache
If you see stale data:
```javascript
// In browser console
localStorage.clear()
location.reload()
```

### Test Build
```bash
npm run build
npm run preview
```

## Project Structure Quick Reference

```
src/
├── components/     # Reusable UI components
├── pages/         # Top-level page views
├── lib/           # API clients and utilities
├── hooks/         # Custom React hooks
├── contexts/      # React contexts (theme, settings)
├── types/         # TypeScript type definitions
└── App.tsx        # Root component
```

## Key Features Overview

### 1. Multi-Location Tracking
Add unlimited locations to your dashboard. Each location gets its own weather card with current conditions and forecasts.

### 2. Smart Summaries
Instead of raw weather data, get human-friendly descriptions like "Enjoy clear sky conditions with temperatures between 15° and 23°."

### 3. Interactive Charts
24-hour temperature and precipitation forecast with hover tooltips for detailed information.

### 4. Map View
See all your locations on an interactive map. Click map markers to jump to location details.

### 5. Offline Support
Weather data is cached locally. Even without internet, you can view the last known forecast with a clear timestamp.

### 6. Dark Mode
Switch between light, dark, or automatic (follows system preference).

### 7. Customization
- Temperature units (Celsius/Fahrenheit)
- Wind speed units (km/h or mph)
- Refresh intervals (5-60 minutes)
- Animation preferences

## Keyboard Shortcuts

- **Tab**: Navigate between interactive elements
- **Enter**: Activate buttons and links
- **Escape**: Close modals and dialogs
- **Arrow Keys**: Navigate in dropdowns

## API Usage Notes

### Open-Meteo (Weather)
- **Free**: No API key needed
- **Rate Limit**: Fair use (no strict limit)
- **Recommendation**: Refresh every 10+ minutes

### Nominatim (Geocoding)
- **Free**: No API key needed
- **Rate Limit**: 1 request per second (enforced by app)
- **Recommendation**: App caches searches automatically

### OpenStreetMap (Map Tiles)
- **Free**: With attribution (automatically included)
- **Recommendation**: Don't reload map unnecessarily

## Deployment Quick Guide

### Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy!

Your app will be live at `https://your-project.vercel.app`

### Deploy to Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com) and import your repository
3. Settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add environment variables in Netlify dashboard
5. Deploy!

## Getting Help

- **Documentation**: See `README.md` for full documentation
- **Architecture**: See `ARCHITECTURE.md` for technical details
- **API Reference**: See `API_DOCUMENTATION.md` for API details
- **Issues**: Open an issue on GitHub

## Pro Tips

1. **Add your home location first** for quick weather checks
2. **Enable dark mode** for comfortable nighttime viewing
3. **Set refresh to 10 minutes** for frequent updates without hitting rate limits
4. **Use the map view** to get a geographic overview of all your locations
5. **Check recommendations** in the detailed view for personalized advice

## What's Next?

Now that you're up and running:
- Explore all the features
- Customize settings to your preference
- Add locations you care about
- Share the app with friends and family!

Enjoy WeatherCast! ☁️ 🌤️ ⛈️
