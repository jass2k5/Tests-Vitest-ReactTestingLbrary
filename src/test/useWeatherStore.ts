import { create } from 'zustand';

interface WeatherState {
  temp: number;
  setTemp: (temp: number) => void;
}

export const useWeatherStore = create<WeatherState>((set) => ({
  temp: 0, // Default state
  setTemp: (temp) => set({ temp }),
}));