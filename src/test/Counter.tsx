import React, { useState } from 'react';

interface CounterProps {
  initialCount?: number;
}

export const Counter: React.FC<CounterProps> = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <p data-testid="count-display">Count:{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};