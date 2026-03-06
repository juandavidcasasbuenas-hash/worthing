const WEATHER_ENDPOINT =
  "https://api.open-meteo.com/v1/forecast?latitude=50.8173&longitude=-0.3729&current=temperature_2m,weather_code,wind_speed_10m,is_day&timezone=Europe%2FLondon&forecast_days=1";

const WEATHER_CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  56: "Freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  66: "Freezing rain",
  67: "Heavy freezing rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Rain showers",
  81: "Heavy showers",
  82: "Violent showers",
  85: "Snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
  99: "Severe thunderstorm with hail",
};

function formatWeather(current) {
  const temperature = Math.round(current.temperature_2m);
  const windSpeed = Math.round(current.wind_speed_10m);
  const description = WEATHER_CODES[current.weather_code] || "Current conditions";
  const dayLabel = current.is_day ? "Daytime" : "Night";

  return `${temperature}°C | ${description} | Wind ${windSpeed} km/h | ${dayLabel}`;
}

async function loadWeather() {
  const weatherStatus = document.getElementById("weather-status");

  if (!weatherStatus) {
    return;
  }

  try {
    const response = await fetch(WEATHER_ENDPOINT, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Weather request failed with status ${response.status}`);
    }

    const data = await response.json();

    if (!data.current) {
      throw new Error("Weather response did not include current conditions");
    }

    weatherStatus.textContent = formatWeather(data.current);
  } catch (error) {
    weatherStatus.textContent = "Live weather is unavailable right now.";
    console.error(error);
  }
}

loadWeather();
