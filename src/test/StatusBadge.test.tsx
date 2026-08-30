
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StatusBadge } from './StatusBadge';

describe("StatusBadge Component", () => {
  it("renders the online state correctly when online is true", () => {
    render(<StatusBadge isOnline={true} />);
    const badge = screen.getByRole('status');
    expect(badge).toHaveTextContent('Online');
  });
});