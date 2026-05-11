// This is a simple Node.js script to fetch current and forecast weather for Gjilan using OpenWeatherMap API
// Replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key

const fetch = require('node-fetch');
const fs = require('fs');

const API_KEY = 'YOUR_API_KEY'; // TODO: Replace with your OpenWeatherMap API key
const CITY = 'Gjilan';
const COUNTRY = 'XK';
const UNITS = 'metric';

async function fetchWeather() {
  // Get current weather
  const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${CITY},${COUNTRY}&appid=${API_KEY}&units=${UNITS}`;
  // Get 7-day forecast (One Call API)
  // You need lat/lon for One Call API
  const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${CITY},${COUNTRY}&limit=1&appid=${API_KEY}`;
  const geoRes = await fetch(geoUrl);
  const geoData = await geoRes.json();
  if (!geoData[0]) throw new Error('Location not found');
  const { lat, lon } = geoData[0];
  const forecastUrl = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,alerts&appid=${API_KEY}&units=${UNITS}`;

  const [currentRes, forecastRes] = await Promise.all([
    fetch(currentUrl),
    fetch(forecastUrl)
  ]);
  const current = await currentRes.json();
  const forecast = await forecastRes.json();

  // Save to file
  fs.writeFileSync('weather.json', JSON.stringify({ current, forecast }, null, 2));
  console.log('Weather data saved to weather.json');
}

fetchWeather().catch(console.error);
