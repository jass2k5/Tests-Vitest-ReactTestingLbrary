import {useWeatherStore} from './useWeatherStore'

export const WeatherWidget = () => {
  const temp = useWeatherStore((state) => state.temp);
  return <div>Temperature: {temp}°C</div>;
};
