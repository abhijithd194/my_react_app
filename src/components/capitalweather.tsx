import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../api/items';
export default function CapitalWeather({ capital }: { capital: string }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['weather', capital],
    queryFn: () => fetchWeather(capital),
    enabled: !!capital,
  });

  if (isLoading) return <div className="mt-4">Loading weather...</div>;
  if (error) return <div className="mt-4 text-red-500">Weather information unavailable</div>;
  if (!data) return null;

  return (
    <div className="mb-6 px-4 py-2 bg-gray-800 rounded hover:bg-gray-500 transition-colors">
      <h3 className="text-xl font-bold mb-3">Weather in {capital}</h3>
      <div className="grid grid-cols-2 gap-y-2">
        <p><strong>Temperature:</strong> {data.main.temp}°C</p>
        <p><strong>Condition:</strong> {data.weather[0].main} ({data.weather[0].description})</p>
        <p><strong>Humidity:</strong> {data.main.humidity}%</p>
        <p><strong>Wind Speed:</strong> {data.wind.speed} m/s</p>
      </div>
    </div>
  );
};