const searchButton = document.getElementById("searchButton");
const city = document.getElementById("city");
const condition = document.getElementById("condition");
const icon = document.getElementById("icon");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");

searchButton.addEventListener("click", () => {
  const searchBar = document.getElementById("searchBar");

  if (!searchBar.value.trim()) {
    city.textContent = "Please enter a city";
    return;
  }

  fetchWeather(searchBar.value);
});

async function fetchWeather(name) {
  try{
    city.textContent = "Loading...";
    condition.textContent = "";
    temperature.textContent = "";
    humidity.textContent = "";
    icon.src = "";

    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${name}&APPID=9636443e0b70bca545d9fd6ce25a7e0b&units=metric`);
  
    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    city.textContent = data.name;
    condition.textContent = data.weather[0].description;
    temperature.textContent = `${data.main.temp} °C`;
    humidity.textContent = `Humidity : ${data.main.humidity} %`;

    const iconCode = data.weather[0].icon;
    icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    icon.alt = data.weather[0].description;

  }catch(error){
    city.textContent = "Unable to fetch weather";
    condition.textContent = "";
    temperature.textContent = "";
    humidity.textContent = "";
    icon.src = "";
  }
}