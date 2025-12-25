import { Item } from "../types/item";
export async function usefetchCountries(): Promise<Item[]> {
  const res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population");
  if (!res.ok) {
    throw new Error(`Failed to fetch countries: ${res.status} ${res.statusText}`);
  }

  return res.json();
}