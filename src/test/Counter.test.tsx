
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { Counter } from './Counter';

describe("Counter Component", () => {
  it("increments the count with +1", async () => {
    const user = userEvent.setup();
    render(<Counter />);
    
    const button = screen.getByRole('button', { name: "Increment" });
    const display = screen.getByTestId('count-display');
    
    expect(display).toHaveTextContent('Count:0');
    await user.click(button);
    expect(display).toHaveTextContent('Count:1');
  });
});