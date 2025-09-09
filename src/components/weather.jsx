import React, { useEffect, useState } from "react";
import WorldMap from "./chart";
import Lottie from "lottie-react";
import SunPath from "./SunPath";
import FiveDayForecast from "./FiveDayForeCast";
import { useDispatch, useSelector } from "react-redux";
import { getWeatherInfo } from "../redux/weather/weatherActions";
import { formatTimestamp } from "../utils/timeFormat";
import Loading from "./base/loading";
import Error from "./base/error";
import Wind from "./weather/wind";
import DewPoint from "./weather/dewPoint";
import Visibility from "./weather/visibility";
import Pressure from "./weather/pressure";
import { getWeatherStatus } from "../utils/weatherStatus";
import { animationsMap } from "../utils/animations";
import { getForeCastInfo } from "../redux/foreCast/foreCastActions";

const Weather = () => {
  // variables
  const [city, setCity] = useState("Tehran");
  const [showLocations, setShowLocations] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);
  const [status, setStatus] = useState("");
  const [locations, setLocations] = useState([
    {
      id: Math.random(),
      title: "Tehran",
    },
    {
      id: Math.random(),
      title: "Tabriz",
    },
  ]);

  // data
  const { loading, data, error } = useSelector((state) => state.weather);
  const { loading2, data2, error2 } = useSelector((state) => state.forecast);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getWeatherInfo(city));
    dispatch(getForeCastInfo(city));
  }, []);

  useEffect(() => {
    if (data?.weather?.[0]?.main) {
      const newStatus = getWeatherStatus(
        data.weather[0].main,
        data.weather[0].icon
      );
      setStatus(newStatus);
    }
    if (error) {
      setStatus("error");
    }
  }, [data?.weather?.[0]?.main, data?.weather?.[0]?.icon]);

  const changeCity = (e) => {
    e.preventDefault();
    dispatch(getWeatherInfo(city));
    dispatch(getForeCastInfo(city));

    const cityExists = locations.some(
      (f) => f.title.toLowerCase() === city.toLowerCase()
    );
    if (!cityExists) {
      setLocations([...locations, { id: Math.random(), title: city }]);
    }
  };

  const manegeCity = (title) => {
    if (city == title) {
      return;
    }
    dispatch(getWeatherInfo(title));
    dispatch(getForeCastInfo(title));
    setCity(title);
  };

  const deleteCity = (id) => {
    setLocations(locations.filter((f) => f.id !== id));
  };

  return (
    <>
      <div className={`main ${status}`}>
        {status === "sun" ? (
          <div className="animation-top ">
            <Lottie animationData={animationsMap[status]} />
          </div>
        ) : (
          <div className="animation-full">
            <Lottie animationData={animationsMap[status]} />
          </div>
        )}

        <div className={`sidebar ${showSidebar ? "sidebar-show" : ""}`}>
          <div className="active-location ">
            <i className="fi fi-rr-marker"></i>
            <form onSubmit={changeCity}>
              <input
                value={city}
                placeholder="input your city"
                autoFocus={!city ? true : false}
                onChange={(e) => {
                  setCity(e.target.value);
                }}
              />
            </form>
          </div>
          <div
            className="manage-location"
            onClick={() => setShowLocations(!showLocations)}
          >
            <p>Manage Locations</p>
            {locations.length > 0 ? (
              <ul className={showLocations ? "hide" : "show"}>
                {locations.map((item) => (
                  <li key={item.id}>
                    <p>{item.title}</p>
                    <div>
                      <i
                        className="fi fi-bs-check"
                        onClick={(e) => {
                          e.stopPropagation();
                          manegeCity(item.title);
                        }}
                      ></i>
                      <i
                        className="fi fi-rs-trash"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteCity(item.id);
                        }}
                      ></i>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <></>
            )}
          </div>

          <div className="chart-wrapper">
            <p>Select Country</p>
            <WorldMap onSelectCountry={(name) => manegeCity(name)} />
          </div>
        </div>

        <div className="content">
          {loading ? (
            <Loading />
          ) : error ? (
            <Error error={error} />
          ) : data.main ? (
            <>
              <i
                className="fi fi-tr-bars-sort menu"
                onClick={() => setShowSidebar(true)}
              ></i>
              <p className="city-name">{data.name}</p>
              <p className="date">{formatTimestamp(data.dt)}</p>
              <div
                className="weather-details"
                onClick={() => setShowSidebar(false)}
              >
                <div className="w-2/5">
                  <h1 className="degree">
                    {Math.round(data.main.temp)} <sup>&deg;C</sup>
                  </h1>
                  <p className="weather-status">
                    {data.weather[0].description}
                  </p>
                  <p className="feel-like">
                    {data.main.temp_max}&deg; / {data.main.temp_min}&deg; Feels
                    like {data.main.feels_like}&deg;
                  </p>
                </div>

                <div className="weather-more">
                  <Wind wind={data.wind.speed} />
                  <DewPoint
                    temp={data.main.temp}
                    humidity={data.main.humidity}
                  />
                  <Visibility visibility={data.visibility} />
                  <Pressure pressure={data.main.pressure} />
                </div>

                <div className="weather-more-s2">
                  <FiveDayForecast dataForeCast={data2} />
                  <div>
                    <SunPath
                      sunrise={data.sys.sunrise}
                      sunset={data.sys.sunset}
                      currentTime={data.dt}
                      timezone={data.timezone}
                    />
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default Weather;
