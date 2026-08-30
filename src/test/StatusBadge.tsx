import React from 'react';

interface StatusBadgeProps {
  isOnline: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ isOnline }) => {
  return (
    <span role="status">
      {isOnline ? 'Online' : 'Offline'}
    </span>
  );
};