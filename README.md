# Weather App - Debugging Report
## Objective
- This assignment involved identifying and resolving bugs in my Weather Web App, a React-based application that fetches and displays real-time weather data from the OpenWeatherMap API. Using React Developer Tools, I inspected component state, props, and DOM behavior to debug and enhance functionality.

## Technologies Used
- React (via Create React App)

- Axios (for HTTP requests)

- OpenWeatherMap API

- React Developer Tools (for debugging)

- Bootstrap (for styling)

- JavaScript (ES6+)

- HTML & CSS

## Application Structure
- The app is structured into reusable components:

- App: The main container component.

- SearchBar: Input field where users enter a city name.

- WeatherDisplay: Displays current weather details (temperature, humidity, conditions).

- Forecast (optional): Displays multi-day forecast data.

- Footer: Fixed at the bottom, styled with weather-related themes.

# Issues Identified and Fixes Applied
## Issue 1: Weather Data Not Displaying
- Problem: After entering a city and hitting enter, no data showed up.

- Cause: The API call was not being made correctly, or the state was not updating.

Fix:
useEffect(() => {
  if (city) {
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY`)
      .then(response => setWeather(response.data))
      .catch(error => console.error("Error fetching data:", error));
  }
}, [city]);

## Issue 2: Controlled Input Not Working
Problem: Typing into the city input field did not update the state.

Cause: onChange handler was missing or misconfigured.

Fix:
<input
  type="text"
  value={city}
  onChange={(e) => setCity(e.target.value)}
  placeholder="Enter city name"
/>

## Issue 3: App Crashed on Initial Load
- Problem: The app crashed when weather data hadn't been loaded yet.

- Cause: Components tried to access undefined properties of the weather object.

fix:
{weather ? (
  <div>
    <h2>{weather.name}</h2>
    <p>Temperature: {weather.main.temp}°C</p>
    <p>Weather: {weather.weather[0].description}</p>
  </div>
) : (
  <p>Please enter a city to view weather data.</p>
)}


# Debugging Tools & Process
- I used the React Developer Tools Chrome extension to inspect:

- Props being passed to child components

- State variables (city, weather, forecast)

- Component rendering logic

- Errors/warnings in the browser console

## Steps I took:

- Checked the browser Console for runtime errors.

- Opened React Developer Tools to inspect the component tree.

- Used State and Props tabs to identify where data wasn’t updating.

- Added console.log statements for additional visibility.

- Verified API responses using the Network tab.

## Lessons Learned
- Always add conditional rendering to prevent accessing undefined data.

- Keep input fields fully controlled with proper state bindings.

- Use React Developer Tools to explore state/prop issues in-depth.

- Watch the console and network logs for real-time debugging insight.