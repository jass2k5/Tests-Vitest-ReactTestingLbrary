import { render, screen,act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { AutoRefreshWidget } from './AutoRefresh';

describe("AutoRefreshWidget Component", () => {

  beforeEach(() => {
    // 1. Hijack the global JavaScript clock before every test
    vi.useFakeTimers();
  });

  afterEach(() => {
    // 2. Give control back to the real system clock
    vi.useRealTimers();
  });

  it("advances time to trigger the interval without actually waiting", () => {
    render(<AutoRefreshWidget />);
    
    // Initial render before any time passes
    expect(screen.getByText('Data Refreshes: 0')).toBeInTheDocument();

    // 3. Instantly teleport the system clock forward by 30 seconds (30,000ms)
  act(() => {
  vi.advanceTimersByTime(30000); // 2. Wrap the timer jump in act()
});

    // 4. The interval fires immediately, updating the state
    expect(screen.getByText('Data Refreshes: 1')).toBeInTheDocument();
  });
});