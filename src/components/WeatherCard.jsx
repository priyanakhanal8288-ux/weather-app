
export default function WeatherCard({ icon, label, value }) {
  return (
    <article className="weather-card">
      <span className="weather-card-icon">{icon}</span>
      <p>{label}</p>
      <h2>{value}</h2>
    </article>
  );
}

