export const formatForecast = (list) => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const daily = list.filter((item) => item.dt_txt.includes("12:00:00"));

  return daily.map((item) => {
    const date = new Date(item.dt_txt);
    const day = days[date.getDay()];
    return {
      day,
      temp: Math.round(item.main.temp),
      weather: item.weather[0].main,
    };
  });
};
