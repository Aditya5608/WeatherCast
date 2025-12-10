import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { HourlyForecast } from '../types/weather';

interface WeatherChartProps {
  hourly: HourlyForecast;
  temperatureUnit: string;
}

export function WeatherChart({ hourly, temperatureUnit }: WeatherChartProps) {
  const data = hourly.time.slice(0, 24).map((time, index) => ({
    time,
    temperature: Math.round(hourly.temperature[index]),
    precipitation: hourly.precipitation[index],
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload || !payload.length) return null;

    const data = payload[0].payload;
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg px-3 py-2">
        <p className="text-sm font-medium text-gray-900 dark:text-white">
          {format(new Date(data.time), 'HH:mm')}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {data.temperature}°{temperatureUnit === 'celsius' ? 'C' : 'F'}
        </p>
        {data.precipitation > 0 && (
          <p className="text-sm text-blue-600 dark:text-blue-400">
            {data.precipitation}mm rain
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-200 dark:text-gray-700" />
          <XAxis
            dataKey="time"
            tickFormatter={time => format(new Date(time), 'HH:mm')}
            stroke="currentColor"
            className="text-gray-500 dark:text-gray-400"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="currentColor"
            className="text-gray-500 dark:text-gray-400"
            style={{ fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="precipitation"
            stroke="#06b6d4"
            strokeWidth={2}
            dot={false}
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
