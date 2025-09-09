import { RECEIVE_FORECAST_ERROR, RECEIVE_FORECAST_RESPONSE, SEND_FORECAST_REQUEST } from "./foreCastTypes";
const forecastState = {
  loading2: false,
  data2: {},
  error2: "",
};
const forecastReducer = (state = forecastState, action) => {
  switch (action.type) {
    case SEND_FORECAST_REQUEST:
      return {
        ...state,
        loading2: true,
      };
    case RECEIVE_FORECAST_RESPONSE:
      return {
        loading2: false,
        data2: action.payload,
        error2: "",
      };
    case RECEIVE_FORECAST_ERROR:
      return {
        loading2: false,
        data2: {},
        error2: action.payload,
      };

    default:
      return state;
  }
};

export default forecastReducer;