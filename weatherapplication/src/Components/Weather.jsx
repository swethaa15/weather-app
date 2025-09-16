import axios from 'axios';
import { motion } from "framer-motion";
import { Droplets, Search, Sun, Thermometer, Wind } from "lucide-react";
import React, { useState } from "react";
import "../CSS/weather.css";

const Card = ({ children, className }) => (
  <div className={`weather-card ${className}`}>{children}</div>
);
const CardContent = ({ children, className }) => (
  <div className={`weather-content ${className}`}>{children}</div>
);

export default function Weatherapp() {
  const [searchQuery, setSearchQuery] = useState("Tiruvannamalai");
  const [theme, setTheme] = useState("dark"); // Theme state
  const [weatherdata, setweatherdata] = useState({
    coord: { lon: 79.0667, lat: 12.2167 },
    weather: [
      { id: 800, main: "Clear", description: "clear sky", icon: "01n" }
    ],
    main: {
      temp: 305.04,
      feels_like: 308.05,
      temp_min: 305.04,
      temp_max: 305.04,
      pressure: 1005,
      humidity: 53,
      sea_level: 1005,
      grnd_level: 986
    },
    visibility: 10000,
    wind: {
      speed: 6.04,
      deg: 118,
      gust: 11.4
    },
    clouds: { all: 4 },
    sys: {
      country: "IN",
      sunrise: 1746231786,
      sunset: 1746277081
    },
    timezone: 19800,
    name: "Tiruvannamalai"
  });

  const kelvinToCelsius = (temp) => (temp - 273.15).toFixed(1);

  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const fetchData = async () => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchQuery}&appid=d9089aa430331066bee909c26bea24aa`;
    try {
      const response = await axios.get(url);
      if (response.status === 200) setweatherdata(response.data);
    } catch (error) {
      alert("Invalid Place");
      setSearchQuery("");
    }
  };

  console.log(weatherdata)

  const { name, weather, main, wind, visibility } = weatherdata;
  const weatherIconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;

  return (
    <main className={`weather-container ${theme}`}>
      <div className="header">
        <h1>Weather Forecast</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for a city..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="search-button" onClick={fetchData}>
          <Search size={18} />
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="weather-card-wrapper"
      >
        <Card className="weather-card">
          <CardContent className="weather-content">
            <div className="weather-header">
              <div>
                <h2 className="weather-location">{name}</h2>
                <p className="weather-description">{weather[0].description}</p>
              </div>
              <img src={weatherIconUrl} alt="weather icon" className="weather-icon" />
            </div>

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="weather-temp"
            >
              <h3 className="temperature">{kelvinToCelsius(main.temp)}°C</h3>
              <p className="feels-like">Feels like {kelvinToCelsius(main.feels_like)}°C</p>
            </motion.div>

            <div className="weather-details">
              <div className="detail-item">
                <Thermometer className="icon" />
                <span>Min: {kelvinToCelsius(main.temp_min)}°C</span>
              </div>
              <div className="detail-item">
                <Thermometer className="icon" />
                <span>Max: {kelvinToCelsius(main.temp_max)}°C</span>
              </div>
              <div className="detail-item">
                <Droplets className="icon" />
                <span>Humidity: {main.humidity}%</span>
              </div>
              <div className="detail-item">
                <Wind className="icon" />
                <span>Wind: {wind.speed} m/s</span>
              </div>
              <div className="detail-item">
                <Sun className="icon" />
                <span>Visibility: {visibility / 1000} km</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </main>
  );
}
