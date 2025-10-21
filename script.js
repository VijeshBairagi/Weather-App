  const API_KEY =  "< Enter Your Secret Key >"
        const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

        const weatherIcons = {
            'clear sky': '☀️',
            'few clouds': '🌤️',
            'scattered clouds': '⛅',
            'broken clouds': '☁️',
            'shower rain': '🌦️',
            'rain': '🌧️',
            'thunderstorm': '⛈️',
            'snow': '🌨️',
            'mist': '🌫️'
        };


        // Main function - weather data fetch karta hai
        async function getWeather() {
            const city = document.getElementById('cityInput').value.trim();

            if (!city) {
                showError('Please enter a city name');
                return;
            }

            showLoading();
            hideError();
            hideWeatherInfo();

            try {
                const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);

                if (!response.ok) {
                    throw new Error('City not found');
                }

                const data = await response.json();
                console.log(data);

                displayWeather(data);

            } catch (error) {
                // Error handling
                showError('City not found. Please check the spelling and try again.');
            } finally {
                // Loading hide karna
                hideLoading();
            }
        }

        // Weather data display karne ka function
        function displayWeather(data) {
            // HTML elements get karna
            const cityName = document.getElementById('cityName');
            const temperature = document.getElementById('temperature');
            const description = document.getElementById('description');
            const feelsLike = document.getElementById('feelsLike');
            const humidity = document.getElementById('humidity');
            const windSpeed = document.getElementById('windSpeed');
            const weatherIcon = document.getElementById('weatherIcon');

            // Data ko elements mein set karna
            cityName.textContent = `${data.name}, ${data.sys.country}`;
            temperature.textContent = `${Math.round(data.main.temp)}°C`;
            description.textContent = data.weather[0].description;
            feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
            humidity.textContent = `${data.main.humidity}%`;
            windSpeed.textContent = `${data.wind.speed} m/s`;

            // Weather icon set karna
            const iconKey = data.weather[0].description.toLowerCase();
            weatherIcon.textContent = weatherIcons[iconKey] || '🌤️';

            // Weather info container show karna
            showWeatherInfo();
        }

        function showWeatherInfo() {
            document.getElementById('weatherInfo').style.display = 'block';
        }

        function hideWeatherInfo() {
            document.getElementById('weatherInfo').style.display = 'none';
        }

        function showLoading() {
            document.getElementById('loading').style.display = 'block';
        }

        function hideLoading() {
            document.getElementById('loading').style.display = 'none';
        }

        function showError(message) {
            const errorElement = document.getElementById('error');
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }

        function hideError() {
            document.getElementById('error').style.display = 'none';
        }

        document.getElementById('cityInput').addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                getWeather();
            }
        });

        // Demo ke liye default city load karna (optional)
        window.onload = function() {
            document.getElementById('cityInput').value = 'Kota';
            getWeather();
        };