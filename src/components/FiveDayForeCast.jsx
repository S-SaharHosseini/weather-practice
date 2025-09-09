import React from "react";
import FiveDayForecastChart from "./FiveDayForecastChart";
import { formatForecast } from "../utils/forecast";
import { weatherIcons } from "../utils/weatherIcons";

let forecastData = [];
const FiveDayForecast = (props) => {
  if (props.dataForeCast.list) {
    forecastData = formatForecast(props.dataForeCast.list);
  }
  return forecastData.length > 0 ? (
    <div className="forecast">
      <p>5-Days Forecast</p>
      <div className="days">
        {forecastData.map((item, index) => (
          <p key={index}>{item.day}</p>
        ))}
      </div>
      <div className="icons">
        {forecastData.map((item, index) => {
          const iconClass = weatherIcons[item.weather] || "fi fi-rr-sun";
          return <i key={index} className={iconClass}></i>;
        })}
      </div>
      <div className="degrees">
        {forecastData.map((item, index) => (
          <p key={index}>{item.temp}&deg;</p>
        ))}
      </div>
      <div className="chart-forecast">
        <FiveDayForecastChart chartData={forecastData} />
      </div>
    </div>
  ) : (
    <></>
  );
};

export default FiveDayForecast;
