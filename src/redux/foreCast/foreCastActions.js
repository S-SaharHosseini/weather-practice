import axios from "axios";
import { RECEIVE_FORECAST_ERROR, RECEIVE_FORECAST_RESPONSE, SEND_FORECAST_REQUEST } from "./foreCastTypes";

const sendForecastRequest = () => {
  return {
    type: SEND_FORECAST_REQUEST,
  };
};
const receiveForecastResponse = (data) => {
  return {
    type: RECEIVE_FORECAST_RESPONSE,
    payload: data,
  };
};
const receiveForecastError = (error) => {
  return {
    type: RECEIVE_FORECAST_ERROR,
    payload: error,
  };
};

export const getForeCastInfo = (cityName) => {
  return (dispatch) => {
    dispatch(sendForecastRequest());
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&units=metric&appid=107a07a16d0e62c63807349629319f33`
      )
      .then((res) => {
        dispatch(receiveForecastResponse(res.data));
      })
      .catch((err) => {
        if (err.status == 404) {
          dispatch(receiveForecastError("Not Found Location"));
        } else {
          dispatch(receiveForecastError(err.message));
        }
      });
  };
};
