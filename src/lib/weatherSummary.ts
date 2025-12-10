import { WeatherData, WeatherSummary } from '../types/weather';
import { getWeatherCodeDescription } from './openMeteo';

export function generateWeatherSummary(weather: WeatherData): WeatherSummary {
  const { current, daily } = weather;
  const conditions: string[] = [];

  const mainCondition = getWeatherCodeDescription(current.weatherCode);
  const todayHigh = daily.temperatureMax[0];
  const todayLow = daily.temperatureMin[0];
  const tempRange = todayHigh - todayLow;
  const precipitation = daily.precipitation[0];
  const windSpeed = current.windSpeed;

  let shortSummary = `${mainCondition}, ${Math.round(current.temperature)}°`;

  let detailedParts: string[] = [];

  if (current.weatherCode === 0 || current.weatherCode === 1) {
    detailedParts.push(`Enjoy ${mainCondition.toLowerCase()} conditions`);
    conditions.push('clear');
  } else if (current.weatherCode >= 61 && current.weatherCode <= 82) {
    detailedParts.push(`Expect ${mainCondition.toLowerCase()}`);
    conditions.push('rainy');

    if (precipitation > 10) {
      detailedParts.push('with significant rainfall');
      conditions.push('heavy-rain');
    }
  } else if (current.weatherCode >= 71 && current.weatherCode <= 86) {
    detailedParts.push(`${mainCondition} expected`);
    conditions.push('snowy');
  } else if (current.weatherCode >= 95) {
    detailedParts.push(`${mainCondition} possible`);
    conditions.push('stormy');
  } else if (current.weatherCode >= 2) {
    detailedParts.push(`${mainCondition} skies`);
    conditions.push('cloudy');
  }

  if (tempRange > 15) {
    detailedParts.push(`with a wide temperature range from ${Math.round(todayLow)}° to ${Math.round(todayHigh)}°`);
    conditions.push('variable');
  } else {
    detailedParts.push(`temperatures between ${Math.round(todayLow)}° and ${Math.round(todayHigh)}°`);
  }

  if (windSpeed > 30) {
    detailedParts.push(`Strong winds at ${Math.round(windSpeed)} km/h`);
    conditions.push('windy');
  } else if (windSpeed > 20) {
    detailedParts.push(`Breezy conditions at ${Math.round(windSpeed)} km/h`);
    conditions.push('breezy');
  }

  if (current.uvIndex > 7) {
    detailedParts.push('High UV index - sun protection recommended');
    conditions.push('high-uv');
  }

  if (current.humidity > 80) {
    detailedParts.push('High humidity may make it feel warmer');
    conditions.push('humid');
  }

  const detailed = detailedParts.slice(0, 2).join('. ') + '.';

  return {
    short: shortSummary,
    detailed,
    conditions,
  };
}

export function getRecommendations(weather: WeatherData): string[] {
  const recommendations: string[] = [];
  const { current, daily } = weather;

  if (current.weatherCode >= 61 && current.weatherCode <= 82) {
    recommendations.push('Bring an umbrella');
  }

  if (current.weatherCode >= 71 && current.weatherCode <= 86) {
    recommendations.push('Dress warmly and watch for icy conditions');
  }

  if (current.uvIndex > 7) {
    recommendations.push('Apply sunscreen and wear sunglasses');
  }

  if (current.windSpeed > 30) {
    recommendations.push('Secure loose outdoor items');
  }

  if (current.temperature < 0) {
    recommendations.push('Bundle up - freezing temperatures');
  } else if (current.temperature > 30) {
    recommendations.push('Stay hydrated in the heat');
  }

  const tempDiff = Math.abs(daily.temperatureMax[0] - daily.temperatureMin[0]);
  if (tempDiff > 15) {
    recommendations.push('Dress in layers for changing temperatures');
  }

  return recommendations;
}
