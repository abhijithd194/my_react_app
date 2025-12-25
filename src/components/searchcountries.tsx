import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Item } from '../types/item';
import { fetchItems } from '../api/items';
import { useDebounce } from '../hooks/usedebounce';
import CountryDetails from './countrydetails';
import FilterComponent from './filtercomponent';
import Favourites from './favourites';
export default function SearchCountries() {
  const [query, setQuery] = useState(localStorage.getItem('query') || '');
  const [region, setRegion] = useState('');
  const [population, setPopulation] = useState('');
  const [view, setView] = useState<'all' | 'favorites'>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const debouncedQuery = useDebounce(query, 1000);
  const toggleFavorite = (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    setFavorites((prev)=> {
      if (prev.includes(name)) {
        return prev.filter(fav => fav !== name);
      }
      return [...prev, name];
    });
  };

  const { data: countriesData, error, status, fetchNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ['items', debouncedQuery, region, population, view, view === 'favorites' ? favorites : null],
      queryFn: fetchItems,
      initialPageParam: 0,
      getNextPageParam: (lastPage) => lastPage.nextPage,
      enabled: view === 'all', // Only fetch here if viewing all countries
    });

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [fetchNextPage, inView]);

  if (selectedCountry) {
    return <CountryDetails name={selectedCountry} onBack={() => setSelectedCountry(null)} />;
  }

  const handleRemoveFavorite = (name: string) => {
    setFavorites((prev) => prev.filter((fav) => fav !== name));
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-4 border-b mb-4">
        <button 
          className={`pb-2 px-2 ${view === 'all' ? 'border-b-2 border-blue-500 font-bold' : 'text-gray-500'}`}
          onClick={() => setView('all')}
        >
          All Countries
        </button>
        <button 
          className={`pb-2 px-2 ${view === 'favorites' ? 'border-b-2 border-blue-500 font-bold' : 'text-gray-500'}`}
          onClick={() => setView('favorites')}
        >
          Favorites ({favorites.length})
        </button>
      </div>

      {view === 'favorites' ? (
        <Favourites favorites={favorites} onRemove={handleRemoveFavorite} />
      ) : (
        <>
          {status === 'pending' ? (
            <div>Loading...</div>
          ) : status === 'error' ? (
            <div>{error.message}</div>
          ) : (
            <>
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  localStorage.setItem("query", e.target.value);
                  setQuery(e.target.value);
                }}
                placeholder="Search countries..."
                className="p-2 border border-gray-300 rounded mb-4"
              />
              <FilterComponent region={region} setRegion={setRegion} population={population} setPopulation={setPopulation} />

              {countriesData.pages.map((page) =>
                page.data.map((country: Item) => (
                  <div 
                    key={country.name.common} 
                    className="border p-4 rounded shadow cursor-pointer hover:bg-gray-500 transition-colors relative"
                    onClick={() => setSelectedCountry(country.name.common)}
                  >
                    <button 
                      onClick={(e) => toggleFavorite(e, country.name.common)}
                      className="absolute top-4 right-4 text-2xl z-10 focus:outline-none"
                    >
                      {favorites.includes(country.name.common) ? '❤️' : '🤍'}
                    </button>
                    <img 
                      src={country.flags.svg} 
                      alt={country.flags.alt || `Flag of ${country.name.common}`} 
                      className="w-10 h-5 mb-4"
                    />
                    <h2 className="text-xl font-bold">{country.name.common}</h2>
                    <p><strong>Capital:</strong> {country.capital ? country.capital[0] : 'N/A'}</p>
                    <p><strong>Region:</strong> {country.region}</p>
                    <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
                  </div>
                ))
              )}
              <div ref={ref}>{isFetchingNextPage && 'Loading...'}</div>
            </>
          )}
        </>
      )}
    </div>
  );
}