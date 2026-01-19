const API_KEY = "157556d47141809f29167a157af7e771";

const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");
const historyList = document.getElementById("historyList");
const modeToggle = document.getElementById("modeToggle");

let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

/* Fetch Weather */
function getWeather(cityFromHistory = null) {
    const city = cityFromHistory || cityInput.value.trim();
    if (city === "") return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
        .then(res => res.json())
        .then(data => {
            if (data.cod !== 200) {
                alert("City not found!");
                return;
            }

            weatherCard.classList.remove("d-none");

            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temperature").innerText = `${Math.round(data.main.temp)}°C`;
            document.getElementById("description").innerText = data.weather[0].description;
            document.getElementById("humidity").innerText = data.main.humidity;
            document.getElementById("wind").innerText = data.wind.speed;
            document.getElementById("weatherIcon").src =
                `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            saveHistory(data.name);
        });
}

/* Save History */
function saveHistory(city) {
    if (!history.includes(city)) {
        history.push(city);
        localStorage.setItem("weatherHistory", JSON.stringify(history));
        renderHistory();
    }
}

/* Render History */
function renderHistory() {
    historyList.innerHTML = "";
    history.forEach(city => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.innerText = city;
        li.onclick = () => getWeather(city);
        historyList.appendChild(li);
    });
}

/* Clear History */
function clearHistory() {
    history = [];
    localStorage.removeItem("weatherHistory");
    historyList.innerHTML = "";
}

/* Dark Mode Toggle */
modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

/* Load History on Page Load */
renderHistory();
