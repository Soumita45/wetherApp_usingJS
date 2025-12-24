async function getWeather() {
  const city = document.querySelector("#Input").value.trim();
  const output = document.querySelector(".output");
  output.innerHTML = " "
  const url = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=${city}&aqi=no`
  );

  if (city.status == 400) {
    const status = document.createElement("div");
    status.textContent = "location not found";
    output.appendChild(status);
  }

  const data = await url.json();

  const weather = document.createElement("div");
  weather.classList.add("weather-info");

  const icon = document.createElement("img");
  icon.classList.add("weather-icon");
  const condition = data.current.condition.text;
  console.log(condition)

  if (condition == "Mist") {
    icon.src = "./images/animated/mist.svg";
  }
  else if (condition == "Sunny" || condition == "Clear") {
    icon.src = "./images/animated/sunny.svg";
  }
  else if (condition == "Partly Cloudy") {
    icon.src = "./images/animated/partly-Cloudy.svg";
  }
  else if (condition == "Cloudy") {
    icon.src = "./images/animated/cloudy.svg";
  }
  else if (condition == "Rain" || condition == "Moderate rain at times") {
    icon.src = "./images/animated/rainy.svg";
  }
  else if (condition == "Patchy rain nearby" || condition == "Light freezing rain") {
    icon.src = "./images/animated/patchy-rain-nearby.svg";
  }

  const temperature = document.createElement("div");
  temperature.classList.add("temperature");

  const temp = document.createElement("div");
  temp.classList.add("temp");
  temp.textContent = data.current.temp_c + "°";


  const feelsLike = document.createElement("div");
  feelsLike.classList.add("temp-f");
  feelsLike.textContent = "Feels like " + data.current.feelslike_c + "°";


  temperature.appendChild(temp);
  temperature.appendChild(feelsLike);


  weather.appendChild(icon);
  weather.appendChild(temperature);

  output.appendChild(weather);

}


const Input = document.querySelector("#Input");
Input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") getWeather();
});
