import React from "react";
import { Bars } from "react-loader-spinner";

const Loading = () => {
  return (
    <>
      <div className="loading-wrapper">
        <Bars
          height="80"
          width="80"
          color="#ffffff"
          ariaLabel="bars-loading"
          wrapperStyle={{}}
          wrapperClass=""
          visible={true}
        />
      </div>
    </>
  );
};

export default Loading;
