function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    alert("Please enter a city name.");
    return;
  }

  const url = `https://wttr.in/${city}?format=j1`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const current = data.current_condition[0];
      const temp = current.temp_C;
      const condition = current.weatherDesc[0].value;
      const humidity = current.humidity;

      document.getElementById("weatherDisplay").innerHTML = `
        <h2>${city}</h2>
        <p>🌡️ Temperature: ${temp}°C</p>
        <p>🌥️ Condition: ${condition}</p>
        <p>💧 Humidity: ${humidity}%</p>
      `;
    })
    .catch(error => {
      document.getElementById("weatherDisplay").innerHTML = `<p>Weather not found. Please try again.</p>`;
    });
}
