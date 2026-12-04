
export default function About() {
  return (
    <section className="page narrow-page">
      <p className="eyebrow">ABOUT THE PROJECT</p>

      <h1>About Weatherly</h1>

      <p className="lead">
        Weatherly is a responsive weather forecasting application
        that helps users check current weather conditions and
        hourly forecasts across selected cities.
      </p>

      <div className="info-panel">
        <h2>Application Build Stack</h2>

        <ul className="stack-list">
          <li>
            <strong>React:</strong> Builds the interface using
            reusable components and hooks.
          </li>

          <li>
            <strong>React Router:</strong> Provides navigation
            between Home, About, and Contact.
          </li>

          <li>
            <strong>Open-Meteo API:</strong> Supplies current
            weather and hourly forecast data.
          </li>

          <li>
            <strong>CSS:</strong> Provides responsive layouts
            and visual styling.
          </li>

          <li>
            <strong>Local Storage:</strong> Saves the user's
            preferred temperature unit.
          </li>
        </ul>
      </div>

      <p className="muted">
        Weather information is provided by Open-Meteo.
        No API key is required.
      </p>
    </section>
  );
}
