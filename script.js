function getWeather() {
    const apiKey = "133228ead167743e16d471097314df09"; // Your API key
    const city = document.getElementById("city").value.trim(); // Get the city name from the input and trim any extra spaces

    if (!city) {
      alert("Please enter a city name."); // Prompt user in case no city is entered
      return; // Exit the function if no city is entered
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`; // Construct the API URL

    console.log("Fetching weather for:", city); // Log the city name for debugging purposes
    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error('City not found or invalid API key'); // Handle API errors
        }
        return response.json(); // Parse the response as JSON
      })
      .then(data => {
        console.log(data); // Log the data received from the API for checking

        if (data && data.weather && data.weather.length > 0) {
          const weatherDescription = data.weather[0].description; // Get the description of the weather from the data
          const temperature = data.main.temp; // Get the temperature from the data
          const humidity = data.main.humidity; // Get the humidity from the data
          const windSpeed = data.wind.speed; // Get the wind speed from the data

          document.getElementById("weatherResult").innerText = 
            `Weather: ${weatherDescription}, Temperature: ${temperature}°C, Humidity: ${humidity}%, Wind Speed: ${windSpeed} m/s`; // Show the weather result
        } else {
          document.getElementById("weatherResult").innerText = "No weather data available for this city."; // Show the message if no weather data is available
        }
      })
      .catch(error => {
        console.error("Error fetching weather data:", error); // Log the error
        document.getElementById("weatherResult").innerText = "Error fetching weather data. Please check the console for details."; // Show the error message in the weatherResult element
      });
  }
