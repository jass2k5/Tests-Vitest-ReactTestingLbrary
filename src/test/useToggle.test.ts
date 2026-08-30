import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useToggle } from './useToggle';

describe("useToggle Hook", () => {
  
  it("initializes with the default value", () => {
    // 1. renderHook invisibly wraps your hook in a fake component
    const { result } = renderHook(() => useToggle());
    
    // 2. You access whatever the hook returns via 'result.current'
    expect(result.current.state).toBe(false);
  });

  it("updates state when toggle is called", () => {
    const { result } = renderHook(() => useToggle(false));

    // 3. ANY time a test triggers a state change in a hook, 
    // it MUST be wrapped inside act()
    act(() => {
      result.current.toggle();
    });

    expect(result.current.state).toBe(true);
  });
});