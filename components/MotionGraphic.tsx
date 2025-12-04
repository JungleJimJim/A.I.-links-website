import React from 'react';

export const MotionGraphic: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-6 pointer-events-none select-none">
      <div className="atom-scene">
        <div className="atom-ring ring-1"></div>
        <div className="atom-ring ring-2"></div>
        <div className="atom-ring ring-3"></div>
        <div className="atom-core"></div>
      </div>
    </div>
  );
};
