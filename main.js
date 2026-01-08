// OpenWeather API

/* only for demo purpose, would usually hide under an environment variable
const apiKey = '00aee0ea4202dcb23ab26549d81b2bcb';
const apiEndpoint = 'https://api.openweathermap.org/data/2.5/weather';

document.addEventListener("DOMContentLoaded", function() {

    document.getElementById('get-weather-btn').addEventListener('click', 
    async () => {
        const city = document.getElementById('city-input').value.trim();
        if (!city) {
            alert('Please enter a city name');
            return;
        }

        try {
            const response = await fetch(`${apiEndpoint}?q=${city}&appid=${apiKey}&units=imperial`);
            if (!response.ok) throw new Error('City not found');

            const data = await response.json();
            document.getElementById('weather-data').innerHTML = `
                <h2>Weather in ${data.name}</h2>
                <p>Temperature: ${data.main.temp}°F</p>
                <p>Humidity: ${data.main.humidity}%</p>
                <p>Wind Speed: ${data.wind.speed} mph</p>
                `;
            } catch (error) {
                document.getElementById('weather-data').innerHTML = `<p>Error: 
                ${error.message}</p>`;
            }
    }

    )
}); */

const apiKey = '00aee0ea4202dcb23ab26549d81b2bcb';
const apiEndpoint = 'https://api.openweathermap.org/data/2.5/weather';

document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById('get-weather-btn');
    const favButton = document.getElementById('add-favorite-btn');
    const input = document.getElementById('city-input');
    const output = document.getElementById('weather-data');
    const favList = document.getElementById('favorites-list');

    let currentCity = '';

    loadFavorites();

    button.addEventListener('click', () => {
        const city = input.value.trim();
        if (!city) {
            alert('Please enter a city name');
            return;
        }
        fetchWeather(city);
    });

    favButton.addEventListener('click', () => {
        if (!currentCity) return;

        let favorites = getFavorites();

        if (favorites.includes(currentCity)) {
            alert('City already in favorites');
            return;
        }

        if (favorites.length >= 3) {
            alert('You can only save up to 3 favorite cities');
            return;
        }

        favorites.push(currentCity);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        loadFavorites();
    });

    async function fetchWeather(city) {
        output.innerHTML = '<p>Loading...</p>';

        try {
            const response = await fetch(
                `${apiEndpoint}?q=${city}&appid=${apiKey}&units=imperial`
            );

            if (!response.ok) throw new Error('City not found');

            const data = await response.json();
            currentCity = data.name;

            output.innerHTML = `
                <h2>Weather in ${data.name}</h2>
                <p> Temperature: ${data.main.temp} °F</p>
                <p> Humidity: ${data.main.humidity}%</p>
                <p> Wind Speed: ${data.wind.speed} mph</p>
            `;
        } catch (error) {
            output.innerHTML = `<p>Error: ${error.message}</p>`;
        }
    }

    // Favorite cities mechanism

    function getFavorites() {
        return JSON.parse(localStorage.getItem('favorites')) || [];
    }

    function loadFavorites() {
        favList.innerHTML = '';
        const favorites = getFavorites();

        favorites.forEach(city => {
            const li = document.createElement('li');
            li.textContent = city;
            li.addEventListener('click', () => fetchWeather(city));
            favList.appendChild(li);
        });
    }
});