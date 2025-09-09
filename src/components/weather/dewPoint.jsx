import React from "react";
import { calculateDewPoint } from "../../utils/dewPoint";

const DewPoint = (props) => {
  return (
    <div>
      <p>
        <span>
          <i className="fi fi-rr-dewpoint"></i>
        </span>
        Dew point
      </p>

      <h2>
        {calculateDewPoint(props.temp, props.humidity)}
        &deg;
      </h2>
    </div>
  );
};

export default DewPoint;
