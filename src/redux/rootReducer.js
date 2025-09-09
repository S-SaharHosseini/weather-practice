import { combineReducers } from "redux";
import weatherReducer from "./weather/weatherReducer";
import forecastReducer from "./foreCast/foreCastReducer";

const rootReducer = combineReducers({
  weather: weatherReducer,
  forecast: forecastReducer,
});
export default rootReducer;
