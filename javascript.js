const apiKey = "1e8a5783e5600aa9822975ee006c4dd9";

async function getWeather() {
  const city = document.getElementById("city").value;
  const weatherBox = document.getElementById("weather-result");

  if (!city) {
    weatherBox.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === 200) {
      weatherBox.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>🌤️ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
      `;
    } else {
      weatherBox.innerHTML = `<p>City not found.</p>`;
    }
  } catch (error) {
    weatherBox.innerHTML = "<p>Error fetching data. Try again later.</p>";
  }
}