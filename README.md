

# Country Explorer App

A React application to explore countries, view details, and check weather information.

## Setup Instructions

1.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    ```

3.  Open your browser at the URL shown in the terminal (usually `http://localhost:5173`).

## API Key Configuration

This application uses the **OpenWeatherMap API** to fetch weather data for capital cities.

1.  Obtain an API Key from OpenWeatherMap.
2.  Create a file named `.env` in the root directory of your project.
3.  Add your API key to the file using the `VITE_` prefix:
    ```env
    VITE_API_KEY= df7d9b2f955b881f03446259f3b6322d
    ```
4.  Restart the development server for the changes to take effect.

## Feature List

*   **Infinite Scroll**: Seamlessly browse through the list of countries.
*   **Search & Filter**: Search by name and filter by Region or Population size.
*   **Favorites**: Mark countries as favorites and view them in a dedicated tab (persisted via LocalStorage).
*   **Detailed View**: Click on a country to see detailed information including languages, currencies, and timezones.
*   **Live Weather**: View current weather conditions (Temperature, Humidity, Wind Speed) for the selected country's capital.
