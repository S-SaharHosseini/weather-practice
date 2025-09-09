export const getWeatherStatus = (weatherMain, weatherIcon) => {
  const isNight = weatherIcon?.includes("n");

  switch (weatherMain) {
    case "Clear":
      return isNight ? "moon" : "sun";
    case "Clouds":
      return "cloud";
    case "Rain":
    case "Drizzle":
      return "rain";
    case "Snow":
      return "snow";
    case "Thunderstorm":
      return "storm";
    case "Mist":
    case "Fog":
    case "Haze":
    case "Smoke":
    case "Dust":
    case "Sand":
    case "Ash":
      return "mist";
    case "Squall":
    case "Tornado":
      return "default";
    default:
      return "default";
  }
};
