 export default function FilterComponent({ region, setRegion, population, setPopulation }: { region: string; setRegion: (region: string) => void; population: string; setPopulation: (population: string) => void }) {
  return ( 
  <div className="mb-4 font-semibold">
        <label className="self-center font-medium" htmlFor='region'>Region:</label>
        <select 
          name="region" 
          id="region" 
          value={region} 
          onChange={(e) => setRegion(e.target.value)}
          className="mb-6 px-4 py-2 bg-gray-800 rounded hover:bg-gray-500 transition-colors"
        >
          <option value="">All Regions</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Oceania">Oceania</option>
        </select>
        <label className="self-center font-medium ml-4" htmlFor='population'>Population:</label>
        <select 
          name="population" 
          id="population" 
          value={population} 
          onChange={(e) => setPopulation(e.target.value)}
          className="mb-6 px-4 py-2 bg-gray-800 rounded hover:bg-gray-500 transition-colors"
        >
          <option value="">All Populations</option>
          <option value="<10M">&lt; 10M</option>
          <option value="10M-50M">10M - 50M</option>
          <option value=">50M">&gt; 50M</option>
        </select>
      </div>
      );
}   