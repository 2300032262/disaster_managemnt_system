/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  weather.js - PART 1
=========================================================*/

"use strict";

/*=========================================================
     SAMPLE WEATHER DATABASE
     =========================================================*/

let weatherData = [];

async function fetchWeather() {
  try {
    const response = await fetch("data/weather.json");
    const data = await response.json();
    weatherData = data.data || [];
  } catch (error) {
    console.error("Failed to fetch weather:", error);
    weatherData = [];
  }
}

/*=========================================================
    DOM ELEMENTS
=========================================================*/

const weatherContainer =
    document.getElementById("weatherContainer");

const citySelect =
    document.getElementById("citySelect");

/*=========================================================
    CREATE WEATHER CARD
=========================================================*/

function createWeatherCard(weather) {

    return `

        <div class="weather-card animate-on-scroll">

            <div class="weather-icon">

                <i class="fa-solid ${weather.icon}"></i>

            </div>

            <h2>${weather.city}</h2>

            <h1>${weather.temperature}&deg;C</h1>

            <p>${weather.condition}</p>

            <div class="weather-details">

                <p>
                    <strong>Humidity:</strong>
                    ${weather.humidity}%
                </p>

                <p>
                    <strong>Wind:</strong>
                    ${weather.wind} km/h
                </p>

                <p>
                    <strong>Rainfall:</strong>
                    ${weather.rainfall}%
                </p>

            </div>

            <div class="weather-warning">

                <i class="fa-solid fa-triangle-exclamation"></i>

                ${weather.warning}

            </div>

        </div>

    `;

}

/*=========================================================
    RENDER WEATHER
=========================================================*/

function renderWeather(data = weatherData) {

    if (!weatherContainer) return;

    weatherContainer.innerHTML = "";

    data.forEach(weather => {

        weatherContainer.innerHTML +=

            createWeatherCard(weather);

    });

}

/*=========================================================
    GET WEATHER BY CITY
=========================================================*/

function getWeather(city) {

    const result = weatherData.filter(item =>

        item.city === city

    );

    renderWeather(result);

}

/*=========================================================
    CITY SELECTION
=========================================================*/

if (citySelect) {

    citySelect.addEventListener(

        "change",

        event => {

            if (event.target.value === "all") {

                renderWeather();

            }

            else {

                getWeather(event.target.value);

            }

        }

    );

}

/*=========================================================
     INITIALIZATION
     =========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    async () => {

        await fetchWeather();

        renderWeather();

        renderForecast();

        weatherStatistics();

        printWeatherSummary();

    }

);

/*=========================================================
    END OF PART 1
=========================================================*/


/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  weather.js - PART 2
=========================================================*/

"use strict";

/*=========================================================
    SEARCH WEATHER
=========================================================*/

const weatherSearch =
    document.getElementById("weatherSearch");

function searchWeather(keyword) {

    keyword = keyword.toLowerCase().trim();

    const filtered = weatherData.filter(weather => {

        return (

            weather.city.toLowerCase().includes(keyword) ||

            weather.condition.toLowerCase().includes(keyword) ||

            weather.warning.toLowerCase().includes(keyword)

        );

    });

    renderWeather(filtered);

}

if (weatherSearch) {

    weatherSearch.addEventListener(

        "keyup",

        event => {

            searchWeather(event.target.value);

        }

    );

}

/*=========================================================
    LIVE TEMPERATURE UPDATE (SIMULATION)
=========================================================*/

function updateWeatherData() {

    weatherData.forEach(weather => {

        const change =

            Math.floor(Math.random() * 3) - 1;

        weather.temperature += change;

        weather.temperature =

            Math.max(15,

            Math.min(45, weather.temperature));

    });

    renderWeather();

}

setInterval(updateWeatherData, 60000);

/*=========================================================
    WEATHER WARNING LEVEL
=========================================================*/

function getWeatherLevel(weather) {

    if (

        weather.rainfall >= 80 ||

        weather.wind >= 40

    ) {

        return "Extreme";

    }

    if (

        weather.temperature >= 40 ||

        weather.rainfall >= 60

    ) {

        return "High";

    }

    if (

        weather.temperature >= 35

    ) {

        return "Moderate";

    }

    return "Normal";

}

/*=========================================================
    AQI & UV INDEX
=========================================================*/

function calculateAQI(weather) {

    return Math.floor(

        50 +

        weather.humidity +

        weather.wind

    );

}

function calculateUV(weather) {

    if (weather.temperature >= 40) {

        return 11;

    }

    if (weather.temperature >= 35) {

        return 8;

    }

    if (weather.temperature >= 30) {

        return 6;

    }

    return 3;

}

/*=========================================================
    FORECAST DATA
=========================================================*/

const forecast = [

    {

        day: "Monday",

        icon: "fa-cloud",

        temp: "31°C"

    },

    {

        day: "Tuesday",

        icon: "fa-cloud-rain",

        temp: "29°C"

    },

    {

        day: "Wednesday",

        icon: "fa-sun",

        temp: "36°C"

    },

    {

        day: "Thursday",

        icon: "fa-bolt",

        temp: "28°C"

    },

    {

        day: "Friday",

        icon: "fa-cloud-showers-heavy",

        temp: "27°C"

    }

];

/*=========================================================
    RENDER FORECAST
=========================================================*/

function renderForecast() {

    const container =

        document.getElementById("forecastContainer");

    if (!container) return;

    container.innerHTML = "";

    forecast.forEach(day => {

        container.innerHTML += `

            <div class="forecast-card">

                <h3>${day.day}</h3>

                <i class="fa-solid ${day.icon}"></i>

                <h2>${day.temp}</h2>

            </div>

        `;

    });

}

/*=========================================================
    INITIALIZE FORECAST
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        renderForecast();

    }

);

/*=========================================================
    END OF PART 2
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  weather.js - PART 3
=========================================================*/

"use strict";

/*=========================================================
    WEATHER HISTORY
=========================================================*/

const weatherHistory = [];

/*=========================================================
    SAVE WEATHER HISTORY
=========================================================*/

function saveWeatherHistory() {

    weatherData.forEach(weather => {

        weatherHistory.unshift({

            city: weather.city,

            temperature: weather.temperature,

            humidity: weather.humidity,

            wind: weather.wind,

            rainfall: weather.rainfall,

            condition: weather.condition,

            time: new Date().toLocaleString()

        });

    });

    if (weatherHistory.length > 100) {

        weatherHistory.splice(100);

    }

}

/*=========================================================
    WEATHER STATISTICS
=========================================================*/

function weatherStatistics() {

    const totalTemp = weatherData.reduce(

        (sum, item) => sum + item.temperature,

        0

    );

    const avgTemp =

        (totalTemp / weatherData.length).toFixed(1);

    const highestTemp =

        Math.max(...weatherData.map(item => item.temperature));

    const lowestTemp =

        Math.min(...weatherData.map(item => item.temperature));

    console.table({

        Cities: weatherData.length,

        AverageTemperature: avgTemp + "°C",

        HighestTemperature: highestTemp + "°C",

        LowestTemperature: lowestTemp + "°C"

    });

}

/*=========================================================
    SEVERE WEATHER NOTIFICATIONS
=========================================================*/

function severeWeatherNotification(weather) {

    if (

        weather.temperature >= 40 ||

        weather.rainfall >= 80 ||

        weather.wind >= 40

    ) {

        const toast = document.createElement("div");

        toast.className = "toast toast-danger";

        toast.innerHTML = `

            <strong>⚠ Severe Weather Alert</strong>

            <p>${weather.city}</p>

            <small>${weather.warning}</small>

        `;

        document.body.appendChild(toast);

        requestAnimationFrame(() => {

            toast.classList.add("show");

        });

        setTimeout(() => {

            toast.classList.remove("show");

            setTimeout(() => {

                toast.remove();

            }, 400);

        }, 5000);

    }

}

/*=========================================================
    CHECK ALL WEATHER WARNINGS
=========================================================*/

function checkWeatherWarnings() {

    weatherData.forEach(weather => {

        severeWeatherNotification(weather);

    });

}

/*=========================================================
    AUTO REFRESH WEATHER
=========================================================*/

function refreshWeather() {

    updateWeatherData();

    saveWeatherHistory();

    weatherStatistics();

    checkWeatherWarnings();

    renderForecast();

    console.log("Weather refreshed.");

}

setInterval(refreshWeather, 300000);

/*=========================================================
    LOCAL STORAGE
=========================================================*/

const WEATHER_STORAGE_KEY =

    "disaster_weather_history";

function saveWeatherStorage() {

    localStorage.setItem(

        WEATHER_STORAGE_KEY,

        JSON.stringify(weatherHistory)

    );

}

function loadWeatherStorage() {

    const data =

        localStorage.getItem(

            WEATHER_STORAGE_KEY

        );

    if (!data) return;

    try {

        const history = JSON.parse(data);

        weatherHistory.length = 0;

        weatherHistory.push(...history);

    }

    catch (error) {

        console.error(

            "Unable to load weather history.",

            error

        );

    }

}

/*=========================================================
    INITIALIZATION
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        loadWeatherStorage();

        weatherStatistics();

        checkWeatherWarnings();

    }

);

/*=========================================================
    END OF PART 3
=========================================================*/



/*=========================================================
  DISASTER MANAGEMENT SYSTEM
  weather.js - PART 4
=========================================================*/

"use strict";

/*=========================================================
    EXPORT WEATHER HISTORY
=========================================================*/

function exportWeatherHistory() {

    const blob = new Blob(

        [

            JSON.stringify(

                weatherHistory,

                null,

                4

            )

        ],

        {

            type: "application/json"

        }

    );

    const url =

        URL.createObjectURL(blob);

    const link =

        document.createElement("a");

    link.href = url;

    link.download =

        "weather-history.json";

    link.click();

    URL.revokeObjectURL(url);

}

/*=========================================================
    CLEAR WEATHER HISTORY
=========================================================*/

function clearWeatherHistory() {

    if (

        !confirm(

            "Clear all weather history?"

        )

    ) {

        return;

    }

    weatherHistory.length = 0;

    saveWeatherStorage();

    alert("Weather history cleared.");

}

/*=========================================================
    AUTO SAVE
=========================================================*/

window.addEventListener(

    "beforeunload",

    () => {

        saveWeatherHistory();

        saveWeatherStorage();

    }

);

/*=========================================================
    KEYBOARD SHORTCUTS
=========================================================*/

document.addEventListener(

    "keydown",

    event => {

        if (

            event.ctrlKey &&

            event.key.toLowerCase() === "e"

        ) {

            event.preventDefault();

            exportWeatherHistory();

        }

        if (

            event.ctrlKey &&

            event.key.toLowerCase() === "r"

        ) {

            event.preventDefault();

            refreshWeather();

        }

        if (

            event.ctrlKey &&

            event.key.toLowerCase() === "d"

        ) {

            event.preventDefault();

            clearWeatherHistory();

        }

    }

);

/*=========================================================
    BUTTON EVENTS
=========================================================*/

document
    .getElementById("exportWeather")
    ?.addEventListener(

        "click",

        exportWeatherHistory

    );

document
    .getElementById("clearWeather")
    ?.addEventListener(

        "click",

        clearWeatherHistory

    );

document
    .getElementById("refreshWeather")
    ?.addEventListener(

        "click",

        refreshWeather

    );

/*=========================================================
    WEATHER SUMMARY
=========================================================*/

function getWeatherSummary() {

    return weatherData.map(item => ({

        City: item.city,

        Temperature: `${item.temperature}°C`,

        Condition: item.condition,

        Warning: item.warning,

        AQI: calculateAQI(item),

        UV: calculateUV(item),

        Level: getWeatherLevel(item)

    }));

}

/*=========================================================
    SHOW SUMMARY
=========================================================*/

function printWeatherSummary() {

    console.table(

        getWeatherSummary()

    );

}

/*=========================================================
    INITIALIZATION
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        loadWeatherStorage();

        renderWeather();

        renderForecast();

        weatherStatistics();

        printWeatherSummary();

    }

);

/*=========================================================
    GLOBAL FUNCTIONS
=========================================================*/

window.refreshWeather = refreshWeather;
window.exportWeatherHistory = exportWeatherHistory;
window.clearWeatherHistory = clearWeatherHistory;
window.weatherStatistics = weatherStatistics;
window.getWeatherSummary = getWeatherSummary;

/*=========================================================
    END OF weather.js
=========================================================*/