import React, { useState } from 'react';
import axios from 'axios';
import NavbarLayout from './components/NavbarLayout';
import Footer from './components/Footer';
import ForecastCard from './components/ForecastCard';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [unit, setUnit] = useState('metric'); // 'metric' for °C, 'imperial' for °F

  const apiKey = "a644785b550cbdaa20dd292178e8d4bb"; // Replace with your OpenWeatherMap API key

  const fetchWeather = async () => {
    try {
      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`
      );
      setWeatherData(weatherRes.data);

      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${unit}&appid=${apiKey}`
      );

      // Filter forecast to get one item per day (at 12:00 PM)
      const filteredForecast = forecastRes.data.list.filter(item =>
        item.dt_txt.includes('12:00:00')
      );

      
    // ✅ Add this log to check what's inside forecast
    console.log("Filtered forecast data:", filteredForecast);

      setForecast(filteredForecast);
    } catch (error) {
      console.error('Error fetching weather data:', error);
      alert('City not found or API issue. Please try again.');
    }
  };

  const handleSearch = () => {
    if (city) {
      fetchWeather();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="app-container">
      <NavbarLayout>
        <h1>My Weather App 🌦️</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button onClick={handleSearch}>🔍</button>

          <div className="unit-toggle">
            <button onClick={() => setUnit('metric')}>°C</button>
            <button onClick={() => setUnit('imperial')}>°F</button>
          </div>
        </div>

        {weatherData && (
          <div className="weather-display">
            <h2>{weatherData.name}</h2>
            <p>{weatherData.weather[0].description}</p>
            <h3>
              {Math.round(weatherData.main.temp)}°
              {unit === 'metric' ? 'C' : 'F'}
            </h3>
          </div>
        )}

        <div className="forecast-cards">
          {forecast.map((item, idx) => (
            <ForecastCard key={idx} data={item} unit={unit} />
          ))}
        </div>
      </NavbarLayout>

      <Footer />
    </div>
  );
}

export default App;
