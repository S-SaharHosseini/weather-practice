import React from "react";

const Visibility = (props) => {
  return (
    <div>
      <p>
        <span>
          <i className="fi fi-rr-eye"></i>
        </span>
        Visibility
      </p>

      <h2>{props.visibility} km</h2>
    </div>
  );
};

export default Visibility;
