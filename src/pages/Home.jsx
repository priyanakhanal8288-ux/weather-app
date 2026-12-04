
import { useEffect, useState } from "react";
import WeatherCard from "../components/WeatherCard";

import {
  cities,
  describeWeather,
  fetchWeather,
  weatherIcon,
} from "../services/weatherService";

export default function Home({ unit, setUnit }) {
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchWeather(
          selectedCity,
          unit,
          controller.signal
        );

        setWeather(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            "Weather data could not be loaded. Check your connection."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => controller.abort();
  }, [selectedCity, unit]);

  const current = weather?.current;
  const hourly = weather?.hourly;

  const unitSymbol = unit === "celsius" ? "°C" : "°F";

  return (
    <section className="page container">

      <div className="page-heading">
        <div>
          <p className="eyebrow">
            YOUR DAILY WEATHER COMPANION
          </p>

          <h1>Weather Forecast</h1>

          <p className="muted">
            Check current weather conditions and hourly forecasts.
          </p>
        </div>

        <div className="controls">
          <label htmlFor="city-select">Choose a city</label>

          <select
            id="city-select"
            value={selectedCity.name}
            onChange={(event) => {
              const city = cities.find(
                (item) => item.name === event.target.value
              );

              if (city) setSelectedCity(city);
            }}
          >
            {cities.map((city) => (
              <option key={city.name} value={city.name}>
                {city.name}
              </option>
            ))}
          </select>

          <label htmlFor="unit-select">
            Temperature Unit
          </label>

          <select
            id="unit-select"
            value={unit}
            onChange={(event) => setUnit(event.target.value)}
          >
            <option value="celsius">Celsius (°C)</option>
            <option value="fahrenheit">Fahrenheit (°F)</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="status-panel" role="status">
          Loading live weather for {selectedCity.name}...
        </div>
      )}

      {error && (
        <div className="status-panel error-panel" role="alert">
          {error}

          <button
            className="secondary-button"
            onClick={() => setSelectedCity({ ...selectedCity })}
          >
            Try Again
          </button>
        </div>
      )}

      {current && !loading && (
        <>
          <section className="current-weather">
            <div>
              <p className="weather-kicker">
                CURRENT WEATHER · {selectedCity.name}
              </p>

              <div className="current-temp">
                {Math.round(current.temperature_2m)}
                {unitSymbol}
              </div>

              <h2>
                {describeWeather(current.weather_code)}
              </h2>

              <p className="feels-like">
                Feels like{" "}
                {Math.round(current.apparent_temperature)}
                {unitSymbol}
              </p>
            </div>

            <div className="current-icon">
              {weatherIcon(current.weather_code)}
            </div>

            <div className="updated">
              <span>Local observation time</span>
              <strong>
                {new Date(current.time).toLocaleString()}
              </strong>
            </div>
          </section>

          <div className="section-heading">
            <h2>Weather Details</h2>
          </div>

          <div className="weather-grid">
            <WeatherCard
              icon="💧"
              label="Humidity"
              value={`${current.relative_humidity_2m}%`}
            />

            <WeatherCard
              icon="🌡️"
              label="Feels Like"
              value={`${Math.round(current.apparent_temperature)}${unitSymbol}`}
            />

            <WeatherCard
              icon="💨"
              label="Wind Speed"
              value={`${current.wind_speed_10m} km/h`}
            />

            <WeatherCard
              icon="🌧️"
              label="Precipitation"
              value={`${current.precipitation} mm`}
            />
          </div>

          <div className="section-heading">
            <h2>Hourly Forecast</h2>
          </div>

          <div className="hourly-grid">
            {hourly.time.slice(0, 8).map((time, index) => (
              <article className="hour-card" key={time}>
                <p>
                  {new Date(time).toLocaleTimeString([], {
                    hour: "numeric",
                  })}
                </p>

                <span>
                  {weatherIcon(hourly.weather_code[index])}
                </span>

                <strong>
                  {Math.round(hourly.temperature_2m[index])}
                  {unitSymbol}
                </strong>

                <small>
                  {hourly.precipitation_probability[index] ?? 0}%
                  rain chance
                </small>
              </article>
            ))}
          </div>

          <p className="data-credit">
            Source: Open-Meteo | Data timestamp: {current.time}
          </p>
        </>
      )}
    </section>
  );
}
