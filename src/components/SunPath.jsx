// imports
import sunriseImg from "../assets/icon/sunrise-alt.svg";
import sunsetImg from "../assets/icon/sunset.svg";
import sunImg from "../assets/icon/sun.svg";
import React from "react";

function formatTime(unixTimestamp, timezoneOffset = 0) {
  const date = new Date((unixTimestamp + timezoneOffset) * 1000);

  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

const SunPath = ({
  sunrise,
  sunset,
  currentTime,
  timezone,
  sunriseIcon = sunriseImg,
  sunsetIcon = sunsetImg,
  sunIcon = sunImg,
}) => {
  let progress = (currentTime - sunrise) / (sunset - sunrise);
  progress = Math.max(0, Math.min(progress, 1));

  const angle = Math.PI - progress * Math.PI;
  const centerX = 150;
  const centerY = 150;
  const radius = 120;
  const sunX = centerX + radius * Math.cos(angle);
  const sunY = centerY - radius * Math.sin(angle);

  const fullPath = `M${
    centerX - radius
  },${centerY} A${radius},${radius} 0 0 1 ${centerX + radius},${centerY}`;

  const progressX = centerX + radius * Math.cos(angle);
  const progressY = centerY - radius * Math.sin(angle);
  const progressPath = `M${
    centerX - radius
  },${centerY} A${radius},${radius} 0 0 1 ${progressX},${progressY}`;

  return (
    <svg width="100%" height="200" viewBox="0 0 300 200">
      <path d={fullPath} fill="none" stroke="#fff" strokeWidth="1" />

      <path d={progressPath} fill="none" stroke="yellow" strokeWidth="2" />

      {currentTime >= sunrise && currentTime <= sunset && (
        <image
          href={sunIcon}
          x={sunX - 25}
          y={sunY - 25}
          width="50"
          height="50"
        />
      )}

      <text
        x={centerX - radius + 10}
        y={centerY + 15}
        fontSize="10"
        textAnchor="end"
        fill="#fff"
      >
        {formatTime(sunrise, timezone)}
      </text>
      <image
        href={sunriseIcon}
        x={centerX - radius - 12}
        y={centerY + 20}
        width="25"
        height="25"
      />

      <text
        x={centerX + radius - 10}
        y={centerY + 15}
        fontSize="10"
        textAnchor="start"
        fill="#fff"
      >
        {formatTime(sunset, timezone)}
      </text>
      <image
        href={sunsetIcon}
        x={centerX + radius - 12}
        y={centerY + 20}
        width="25"
        height="25"
      />
    </svg>
  );
};

export default SunPath;
