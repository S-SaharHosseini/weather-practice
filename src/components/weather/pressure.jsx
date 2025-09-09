import React from "react";

const Pressure = (props) => {
  return (
    <div>
      <p>
        <span>
          <i className="fi fi-rr-arrow-down-strenght"></i>
        </span>
        Pressure
      </p>

      <h2>{props.pressure} mb</h2>
    </div>
  );
};

export default Pressure;
