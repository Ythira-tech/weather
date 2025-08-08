import React from 'react';


function WeatherCard({ weatherData, forecast }) {
  if (!weatherData) return null;

  return (
    <div className="weather-card">
      <h2>{weatherData.name}, {weatherData.sys.country}</h2>
      <p>Temperature: {weatherData.main.temp}°C</p>
      <p>Weather: {weatherData.weather[0].description}</p>
      <p>Humidity: {weatherData.main.humidity}%</p>
      <p>Wind: {weatherData.wind.speed} m/s</p>

      {forecast && forecast.length > 0 && (
        <div className="forecast">
          <h3>5-Day Forecast</h3>
          <div className="forecast-grid">
            {forecast.map((item, index) => (
              <div key={index} className="forecast-item">
                <p><strong>{item.dt_txt.split(' ')[0]}</strong></p>
                <p>{item.weather[0].main}</p>
                <p>{item.main.temp}°C</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherCard;
