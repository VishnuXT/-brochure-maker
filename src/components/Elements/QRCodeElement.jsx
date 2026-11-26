import React, { useMemo } from 'react';

export const QRCodeElement = ({ element }) => {
  const value = element.qrValue || 'https://example.com';
  
  const pattern = useMemo(() => {
    const size = 21;
    const grid = [];
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
      hash = ((hash << 5) - hash + value.charCodeAt(i)) | 0;
    }
    for (let r = 0; r < size; r++) {
      grid[r] = [];
      for (let c = 0; c < size; c++) {
        const isFinderTL = r < 7 && c < 7;
        const isFinderTR = r < 7 && c >= size - 7;
        const isFinderBL = r >= size - 7 && c < 7;
        if (isFinderTL || isFinderTR || isFinderBL) {
          const lr = r < 7 ? r : r - (size - 7);
          const lc = c < 7 ? c : c - (size - 7);
          grid[r][c] = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
        } else {
          hash = ((hash << 5) - hash + r * size + c) | 0;
          grid[r][c] = (Math.abs(hash) % 3) !== 0;
        }
      }
    }
    return grid;
  }, [value]);

  const cellSize = Math.min(element.width, element.height) / 25;

  return (
    <div className="w-full h-full flex items-center justify-center bg-white p-2 rounded shadow-sm">
      <svg
        width={21 * cellSize}
        height={21 * cellSize}
        viewBox={`0 0 ${21 * cellSize} ${21 * cellSize}`}
      >
        {pattern.map((row, r) =>
          row.map((cell, c) =>
            cell ? (
              <rect
                key={`${r}-${c}`}
                x={c * cellSize}
                y={r * cellSize}
                width={cellSize}
                height={cellSize}
                fill={element.fill || '#000000'}
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
};
