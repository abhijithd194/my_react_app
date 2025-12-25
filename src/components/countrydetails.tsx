import { useQuery } from '@tanstack/react-query';
import { fetchCountryDetails } from '../api/items';
import CapitalWeather from './capitalweather';
export default function CountryDetails({ name, onBack }: { name: string; onBack: () => void }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['country', name],
    queryFn: () => fetchCountryDetails(name),
  });

  if (isLoading) return <div className="p-8 text-center">Loading details...</div>;
  if (error) return <div className="p-8 text-center text-red-500">Error loading details</div>;
  if (!data) return null;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <button onClick={onBack} className="mb-6 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors">
        &larr; Back to List
      </button>
      <div className="bg-grey-100 border rounded-lg shadow-lg overflow-hidden">
        <div className="p-6 md:flex gap-8">
          <div className="md:w-1/2">
            <img src={data.flags.svg} alt={data.flags.alt} className="w-full h-auto border rounded" />
          </div>
          <div className="md:w-1/2 mt-4 md:mt-0">
            <h1 className="text-3xl font-bold mb-4">{data.name.common}</h1>
            <div className="space-y-2">
              <p><strong>Capital:</strong> {data.capital?.join(', ') || 'N/A'}</p>
              <p><strong>Region:</strong> {data.region}</p>
              <p><strong>Sub-region:</strong> {data.subregion || 'N/A'}</p>
              <p><strong>Population:</strong> {data.population.toLocaleString()}</p>
              <p><strong>Languages:</strong> {data.languages ? Object.values(data.languages).join(', ') : 'N/A'}</p>
              <p><strong>Currencies:</strong> {data.currencies ? Object.values(data.currencies).map((c: any) => `${c.name} (${c.symbol})`).join(', ') : 'N/A'}</p>
              <p><strong>Time Zones:</strong> {data.timezones?.join(', ')}</p>
            </div>
            {data.capital && data.capital.length > 0 && <CapitalWeather capital={data.capital[0]} />}
          </div>
        </div>
      </div>
    </div>
  );
};