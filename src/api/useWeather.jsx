
import { useEffect, useState } from "react";
import { fetchWeather } from "../services/weatherService";

export default function useWeather(city, unit) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!city) return;

    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchWeather(
          city,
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
  }, [city, unit]);

  return { weather, loading, error };
}
