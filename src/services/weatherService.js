
const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export const cities = [
  { name: "Kathmandu, Nepal", latitude: 27.7172, longitude: 85.3240 },
  { name: "Pokhara, Nepal", latitude: 28.2000, longitude: 83.9800 },
  { name: "Terathum, Nepal", latitude: 27.1230, longitude: 87.5400 },
  { name: "Nawalparashi, Nepal", latitude: 27.5193, longitude: 83.6622 },
  { name: "Tikapur, Nepal", latitude: 28.5370, longitude: 81.1200 },
  { name: "Dolpa, Nepal", latitude: 28.9500, longitude: 82.8960 },
];

export async function fetchWeather(city, unit, signal) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "weather_code",
      "wind_speed_10m",
      "precipitation",
    ].join(","),
    hourly: "temperature_2m,precipitation_probability,weather_code",
    temperature_unit: unit === "fahrenheit" ? "fahrenheit" : "celsius",
    wind_speed_unit: "kmh",
    timezone: "auto",
    forecast_days: "1",
  });

  const response = await fetch(
    `${BASE_URL}?${params.toString()}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Unable to fetch weather information.");
  }

  return response.json();
}

export function describeWeather(code) {
  if (code === 0) return "Clear Sky";
  if ([1, 2, 3].includes(code)) return "Partly Cloudy";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67].includes(code)) return "Rain";
  if ([71, 73, 75, 77].includes(code)) return "Snow";
  if ([80, 81, 82].includes(code)) return "Rain Showers";
  if ([85, 86].includes(code)) return "Snow Showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";

  return "Unknown";
}

export function weatherIcon(code) {
  if (code === 0) return "☀️";
  if ([1, 2, 3].includes(code)) return "⛅";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 56, 57].includes(code)) return "🌦️";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";

  return "🌤️";
}
