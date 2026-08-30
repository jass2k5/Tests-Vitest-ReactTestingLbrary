import { useState, useEffect } from 'react';

export const AutoRefreshWidget = () => {
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    // Automatically trigger a refresh every 30 seconds
    const timer = setInterval(() => {
      setRefreshCount((prev) => prev + 1);
    }, 30000); 

    return () => clearInterval(timer);
  }, []);

  return <div>Data Refreshes: {refreshCount}</div>;
};