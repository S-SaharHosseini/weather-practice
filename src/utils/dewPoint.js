export const calculateDewPoint = (tempCelsius, humidity) => {
  const a = 17.27;
  const b = 237.7;
  const alpha =
    (a * tempCelsius) / (b + tempCelsius) + Math.log(humidity / 100);

  const dewPoint = (b * alpha) / (a - alpha);
  return Math.round(dewPoint);
};
