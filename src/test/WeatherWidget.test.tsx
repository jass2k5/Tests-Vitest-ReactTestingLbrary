import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { WeatherWidget } from './WeatherWidget';
import { useWeatherStore } from './useWeatherStore';

describe("WeatherWidget Component", () => {
  
  // THE CLEANUP CREW: Reset the store before every single test
  beforeEach(() => {
    useWeatherStore.setState({ temp: 0 }); 
  });

  it("Test 1: renders the default temperature", () => {
    render(<WeatherWidget />);
    expect(screen.getByText('Temperature: 0°C')).toBeInTheDocument();
  });

  it("Test 2: renders injected state", () => {
    // 1. Forcefully inject fake state directly into Zustand
    useWeatherStore.setState({ temp: 25 });
    
    // 2. Render the component. It will read the fake state automatically.
    render(<WeatherWidget />);
    expect(screen.getByText('Temperature: 25°C')).toBeInTheDocument();
  });
});