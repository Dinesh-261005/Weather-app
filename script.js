function getWeather() {
    const apiKey = '58a8fc0d13c75ee8a6e17fdd36e938ce';
    let city = document.getElementById('city').value.trim();

    if (!city) {
        alert('Please enter a city or country name');
        return;
    }

    // Encode user input to handle spaces & special chars
    const cityQuery = encodeURIComponent(city);

    const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityQuery}&appid=${apiKey}&units=metric`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${cityQuery}&appid=${apiKey}&units=metric`;

    // Current weather
    fetch(currentWeatherUrl)
        .then(response => {
            if (!response.ok) throw new Error(`City not found`);
            return response.json();
        })
        .then(data => displayWeather(data, cityQuery))
        .catch(err => {
            console.error(err);
            alert(`Could not fetch weather for "${city}". Check spelling or try another name.`);
        });

    // Forecast
    fetch(forecastUrl)
        .then(response => {
            if (!response.ok) throw new Error(`Forecast not found`);
            return response.json();
        })
        .then(data => displayHourlyForecast(data.list))
        .catch(err => {
            console.error(err);
        });
}

function displayWeather(data, userQuery) {
    const tempDivInfo = document.getElementById('temp-div');
    const weatherInfoDiv = document.getElementById('weather-info');
    const weatherIcon = document.getElementById('weather-icon');
    const hourlyForecastDiv = document.getElementById('hourly-forecast');

    tempDivInfo.innerHTML = '';
    weatherInfoDiv.innerHTML = '';
    hourlyForecastDiv.innerHTML = '';

    const cityName = userQuery || data.name;

    // Capitalize each word in the city/country name
    const capitalizedCity = cityName
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(' ');

    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    tempDivInfo.innerHTML = `<p>${temperature}°C</p>`;
    weatherInfoDiv.innerHTML = `<p>${capitalizedCity}</p><p>${description}</p>`;
    weatherIcon.src = iconUrl;
    weatherIcon.alt = description;
    weatherIcon.style.display = 'block';
}

function displayHourlyForecast(hourlyData) {
    const hourlyForecastDiv = document.getElementById('hourly-forecast');
    const next24Hours = hourlyData.slice(0, 8);

    hourlyForecastDiv.innerHTML = '';

    next24Hours.forEach(item => {
        const dateTime = new Date(item.dt * 1000);
        const hour = dateTime.getHours().toString().padStart(2, '0');
        const temperature = Math.round(item.main.temp);
        const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

        hourlyForecastDiv.innerHTML += `
            <div class="hourly-item">
                <span>${hour}:00</span>
                <img src="${iconUrl}" alt="${item.weather[0].description}">
                <span>${temperature}°C</span>
            </div>
        `;
    });
}
