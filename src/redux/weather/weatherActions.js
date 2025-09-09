import axios from "axios";
import {
  RECEIVE_WEATHER_ERROR,
  RECEIVE_WEATHER_RESPONSE,
  SEND_WEATHER_REQUEST,
} from "./weatherTypes";

const sendWeatherRequest = () => {
  return {
    type: SEND_WEATHER_REQUEST,
  };
};
const receiveWeatherResponse = (data) => {
  return {
    type: RECEIVE_WEATHER_RESPONSE,
    payload: data,
  };
};
const receiveWeatherError = (error) => {
  return {
    type: RECEIVE_WEATHER_ERROR,
    payload: error,
  };
};

export const getWeatherInfo = (cityName) => {
  return (dispatch) => {
    dispatch(sendWeatherRequest());
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=107a07a16d0e62c63807349629319f33`
      )
      .then((res) => {
        dispatch(receiveWeatherResponse(res.data));
      })
      .catch((err) => {
        if (err.status == 404) {
          dispatch(receiveWeatherError("Location not found."));
        } else {
          dispatch(receiveWeatherError(err.message));
        }
      });
  };
};
