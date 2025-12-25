import { useInfiniteQuery } from "@tanstack/react-query";
import { Item } from "../types/item";
import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { fetchItems } from "../api/items";
import CountryDetails from "./countrydetails";
import FavouritesProps from "../types/favour";
export default function Favourites({ favorites, onRemove }: FavouritesProps) {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status, error } = useInfiniteQuery({
    queryKey: ['items', '', '', '', 'favorites', favorites],
    queryFn: fetchItems,
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    enabled: favorites.length > 0,
  });
  const { ref, inView } = useInView();
  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, fetchNextPage, hasNextPage]);
  if (selectedCountry) {
      return <CountryDetails name={selectedCountry} onBack={() => setSelectedCountry(null)} />;
    }
  if (favorites.length === 0) {
    return <div className="p-4">No favorites added yet.</div>;
  }
    return status === 'pending' ? (
    <div>Loading...</div>
  ) : status === 'error' ? (
    <div>{error?.message}</div>
  ) : (
    <div className="flex flex-col gap-2 p-4">
        <h2 className="text-2xl font-bold mb-4">Favourites</h2>
          {data?.pages.map((page) =>
                  page.data.map((country: Item) => (
                  <div 
                    key={country.name.common} 
                    className="border p-4 rounded shadow cursor-pointer hover:bg-gray-500 transition-colors relative"
                    onClick={() => setSelectedCountry(country.name.common)}
                  >
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove(country.name.common);
                      }}
                      className="absolute top-4 right-4 text-red-500 hover:text-red-700 z-10"
                    >
                      Remove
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
    </div>
  );
}