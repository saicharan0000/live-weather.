function getWeather() {
    const apiKey = "133228ead167743e16d471097314df09";
    const city = document.getElementById("city").value.trim();
    
    if (!city) {
      alert("Please enter a city name.");
      return;
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    console.log("Fetching weather for:", city); // Debugging log
    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error('City not found or invalid API key');
        }
        return response.json();
      })
      .then(data => {
        console.log(data); // Check the response in the console

        if (data && data.weather && data.weather.length > 0) {
          const weatherDescription = data.weather[0].description;
          const temperature = data.main.temp;
          const humidity = data.main.humidity;
          const windSpeed = data.wind.speed;

          document.getElementById("weatherResult").innerText = 
            `Weather: ${weatherDescription}, Temperature: ${temperature}°C, Humidity: ${humidity}%, Wind Speed: ${windSpeed} m/s`;
        } else {
          document.getElementById("weatherResult").innerText = "No weather data available for this city.";
        }
      })
      .catch(error => {
        console.error("Error fetching weather data:", error);
        document.getElementById("weatherResult").innerText = "Error fetching weather data. Please check the console for details.";
      });
  }