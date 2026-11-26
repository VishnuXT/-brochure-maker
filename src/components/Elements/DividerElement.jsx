import React from 'react';

export const DividerElement = ({ element }) => {
  return (
    <div className="w-full h-full flex items-center">
      <div
        className="w-full"
        style={{
          height: Math.max(1, element.height),
          backgroundColor: element.fill || '#d1d5db',
          borderRadius: element.border?.radius,
        }}
      />
    </div>
  );
};
