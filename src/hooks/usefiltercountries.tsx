import { Item } from "../types/item";
import { usefetchCountries } from "./usefetch";

/**
 * Mock function that mimics fetching todos from a database.
 */
export const usefilterCountries = async (query = ""): Promise<Item[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  console.log("fetched todos");
  const data:Item[] = await usefetchCountries();
  if (query === "") {
    return data;
  }
  else {
  const filtereddata = data.filter((country) =>
    country.name.common.toLowerCase().includes(query.toLowerCase())
  );

  // Uncomment the line below to trigger an error
  // throw new Error();

  return [...filtereddata];
}
};