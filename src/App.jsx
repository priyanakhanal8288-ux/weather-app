
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";

const getInitialUnit = () => {
  const savedUnit = localStorage.getItem("weatherly-temperature-unit");
  return savedUnit === "fahrenheit" ? "fahrenheit" : "celsius";
};

export default function App() {
  const [unit, setUnit] = useState(getInitialUnit);

  useEffect(() => {
    localStorage.setItem("weatherly-temperature-unit", unit);
  }, [unit]);

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<Home unit={unit} setUnit={setUnit} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route
            path="*"
            element={
              <div className="page container">
                <h1>Page not found</h1>
                <p>The page you requested does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} Weatherly |
          Weather data by Open-Meteo
        </p>
      </footer>
    </div>
  );
}
