const apiKey = "YOUR_API_KEY";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city === ""){

        alert("Please enter a city.");

        return;

    }

    getWeather(city);

});

async function getWeather(city){

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        if(!response.ok){

            throw new Error("City not found");

        }

        const data = await response.json();

        displayWeather(data);

    }

    catch(error){

        weatherResult.innerHTML =

        `<p>${error.message}</p>`;

    }

}

function displayWeather(data){

weatherResult.innerHTML =

`

<h2>${data.name}</h2>

<p><strong>Temperature:</strong> ${data.main.temp} °C</p>

<p><strong>Humidity:</strong> ${data.main.humidity}%</p>

<p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>

<p><strong>Weather:</strong> ${data.weather[0].description}</p>

`;

}