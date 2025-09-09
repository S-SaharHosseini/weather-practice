//<div className="content">
    //       <i
    //         className="fi fi-tr-bars-sort menu"
    //         onClick={() => setShowSidebar(true)}
    //       ></i>
    //       <p className="city-name">{city}</p>
    //       <p className="date">10:45 | Friday - 14 Aguest 2025</p>
    //       <div
    //         className="weather-details"
    //         onClick={() => setShowSidebar(false)}
    //       >
    //         <div className="w-2/5">
    //           <h1 className="degree">
    //             {Math.round(data.main.temp)} <sup>&deg;C</sup>
    //           </h1>
    //           <p className="weather-status">{data.weather[0].description}</p>
    //           <p className="feel-like">
    //             {data.main.temp_max}&deg; / {data.main.temp_min}&deg; Feels like{" "}
    //             {data.main.feels_like}&deg;
    //           </p>
    //         </div>
    //         <div className="weather-more">
    //           <div>
    //             <p>
    //               <span>
    //                 <i class="fi fi-rr-wind"></i>
    //               </span>
    //               Wind
    //             </p>

    //             <h2>{data.wind.speed} km/h</h2>
    //           </div>
    //           <div>
    //             <p>
    //               <span>
    //                 <i class="fi fi-rr-dewpoint"></i>
    //               </span>
    //               Dew point
    //             </p>

    //             <h2>{dewPoint}&deg;</h2>
    //           </div>
    //           <div>
    //             <p>
    //               {" "}
    //               <span>
    //                 <i class="fi fi-rr-eye"></i>
    //               </span>
    //               Visibility
    //             </p>

    //             <h2>{data.visibility} km</h2>
    //           </div>
    //           <div>
    //             <p>
    //               <span>
    //                 <i class="fi fi-rr-arrow-down-strenght"></i>
    //               </span>{" "}
    //               Pressure
    //             </p>

    //             <h2>1023.0 mb</h2>
    //           </div>
    //         </div>
    //         <div className="weather-more-s2">
    //           <div className="forecast">
    //             <p>5-Days Forecast</p>
    //             <div className="days">
    //               <p>Fri</p>
    //               <p>Sat</p>
    //               <p>Sun</p>
    //               <p>Mon</p>
    //               <p>Tue</p>
    //             </div>
    //             <div className="icons">
    //               <i class="fi fi-rr-clouds"></i>
    //               <i class="fi fi-rr-snowflake"></i>
    //               <i class="fi fi-rr-clouds-sun"></i>
    //               <i class="fi fi-rr-cloud-showers"></i>
    //               <i class="fi fi-rr-thunderstorm-sun"></i>
    //               <i class="fi fi-rr-bolt"></i>
    //            <i class="fi fi-rr-cloud-moon"></i>
    //            <i class="fi fi-rr-moon-stars"></i>
    //            <i class="fi fi-rr-wind"></i>
    //            <i class="fi fi-rr-thunderstorm"></i>
    //             </div>
    //             <div className="degrees">
    //               <p>26&deg;</p>
    //               <p>27&deg;</p>
    //               <p>26&deg;</p>
    //               <p>25&deg;</p>
    //               <p>27&deg;</p>
    //             </div>
    //             <div className="chart-forecast">
    //               <FiveDayForecast />
    //             </div>
    //           </div>
    //           <div>
    //             <SunPath
    //               sunrise={data.sys.sunrise}
    //               sunset={data.sys.sunset}
    //               currentTime={data.dt}
    //               timezone={data.timezone}
    //             />
    //           </div>
    //         </div>
    //       </div>
    //     </div>