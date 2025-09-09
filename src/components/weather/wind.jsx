import React from "react";

const Wind = (props) => {
  return (
    <div>
      <p>
        <span>
          <i className="fi fi-rr-wind"></i>
        </span>
        Wind
      </p>

      <h2>{props.wind} km/h</h2>
    </div>
  );
};

export default Wind;
