import {Item} from "../types/item"

// Renamed to 'fetchCountries' because it fetches countries, not users


// Cache the raw API response to avoid re-fetching on every search/filter
let allCountriesCache: Promise<Item[]> | null = null;

const getAllCountries = () => {
  if (!allCountriesCache) {
    allCountriesCache = fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population")
      .then(res => res.json());
  }
  return allCountriesCache;
};

const LIMIT = 10;

// Fixed: Added default value for pageParam
export function fetchItems({ pageParam = 0, queryKey }: { pageParam?: number; queryKey: any[] }): Promise<{
  data: Item[];
  currentPage: number;
  nextPage: number | null;
}> {
  const query = queryKey[1] as string;
  const region = queryKey[2] as string;
  const population = queryKey[3] as string;
  const view = queryKey[4] as string;
  const favorites = queryKey[5] as string[];

  return new Promise((resolve, reject) => {
    getAllCountries()
      .then((data) => {
        let filteredData = data;

        // Filter by favorites if in favorites view
        if (view === 'favorites' && favorites) {
          filteredData = filteredData.filter((item) => favorites.includes(item.name.common));
        }

        if (query) {
          const lowerQuery = query.toLowerCase();
          filteredData = filteredData.filter(item => item.name.common.toLowerCase().includes(lowerQuery));
        }

        if (region) {
          filteredData = filteredData.filter((item) => item.region === region);
        }

        if (population) {
          filteredData = filteredData.filter((item) => {
            const pop = item.population;
            if (population === '<10M') return pop < 10_000_000;
            if (population === '10M-50M') return pop >= 10_000_000 && pop <= 50_000_000;
            if (population === '>50M') return pop > 50_000_000;
            return true;
          });
        }

        setTimeout(() => {
          resolve({
            data: filteredData.slice(pageParam, pageParam + LIMIT),
            currentPage: pageParam,
            nextPage: pageParam + LIMIT < filteredData.length ? pageParam + LIMIT : null,
          });
        }, 1000);
      })
      .catch(reject);
  });
}

export async function fetchCountryDetails(name: string) {
  const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true`);
  if (!res.ok) {
    throw new Error('Failed to fetch country details');
  }
  const data = await res.json();
  return data[0];
}

export async function fetchWeather(capital: string) {
  const apiKey: string = import.meta.env.VITE_API_KEY;
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(capital)}&appid=${apiKey}`);

  if (!res.ok) throw new Error('Failed to fetch weather');
  return res.json();
}
