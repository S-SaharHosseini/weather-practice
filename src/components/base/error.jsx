import Lottie from "lottie-react";
import React from "react";
import notFound from "../../assets/json/Error.json";
const Error = (props) => {
  return (
    <div className="loading-wrapper">
      <div className="w-48 h-48 flex justify-center">
        <Lottie animationData={notFound} />
      </div>
      <p className="error">
        {props.error}
        <br />
        Please try another one
      </p>
    </div>
  );
};

export default Error;
