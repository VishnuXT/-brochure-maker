import React from 'react';

export const ShapeElement = ({ element }) => {
  const { width, height, fill, shapeVariant, border } = element;
  const stroke = border?.enabled ? border.color : 'none';
  const strokeWidth = border?.enabled ? border.width : 0;

  switch (shapeVariant) {
    case 'circle':
      return (
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
          <ellipse
            cx={width / 2}
            cy={height / 2}
            rx={Math.max(1, width / 2 - strokeWidth)}
            ry={Math.max(1, height / 2 - strokeWidth)}
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
        </svg>
      );
    case 'triangle':
      return (
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
          <polygon
            points={`${width / 2},${strokeWidth} ${strokeWidth},${height - strokeWidth} ${width - strokeWidth},${height - strokeWidth}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
          />
        </svg>
      );
    case 'star': {
      const cx = width / 2;
      const cy = height / 2;
      const outerR = Math.max(1, Math.min(cx, cy) - strokeWidth);
      const innerR = outerR * 0.45;
      const points = Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 === 0 ? outerR : innerR;
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
      }).join(' ');
      return (
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
          <polygon points={points} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
        </svg>
      );
    }
    case 'line':
      return (
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
          <line
            x1={0}
            y1={height / 2}
            x2={width}
            y2={height / 2}
            stroke={fill}
            strokeWidth={Math.max(2, strokeWidth || 2)}
          />
        </svg>
      );
    case 'arrow':
      return (
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
          <defs>
            <marker id={`arrow-${element.id}`} markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill={fill} />
            </marker>
          </defs>
          <line
            x1={0}
            y1={height / 2}
            x2={Math.max(0, width - 12)}
            y2={height / 2}
            stroke={fill}
            strokeWidth={Math.max(2, strokeWidth || 2)}
            markerEnd={`url(#arrow-${element.id})`}
          />
        </svg>
      );
    case 'rectangle':
    default:
      return (
        <div
          className="w-full h-full"
          style={{
            backgroundColor: fill,
            borderRadius: border?.radius,
            border: border?.enabled ? `${border.width}px ${border.style} ${border.color}` : undefined,
          }}
        />
      );
  }
};
