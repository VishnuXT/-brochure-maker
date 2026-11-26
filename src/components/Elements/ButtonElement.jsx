import React from 'react';

export const ButtonElement = ({ element }) => {
  const style = element.buttonStyle;
  const text = element.textStyle;

  const baseStyle = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: text?.fontFamily || 'Inter',
    fontSize: text?.fontSize ? `${text.fontSize}px` : '16px',
    fontWeight: text?.fontWeight || 600,
    letterSpacing: text?.letterSpacing ? `${text.letterSpacing}px` : '0px',
    borderRadius: style?.cornerRadius || element.border?.radius || 8,
    cursor: 'default',
    userSelect: 'none',
  };

  if (style?.variant === 'outlined') {
    baseStyle.backgroundColor = 'transparent';
    baseStyle.border = `2px solid ${element.fill}`;
    baseStyle.color = element.fill;
  } else if (style?.variant === 'text') {
    baseStyle.backgroundColor = 'transparent';
    baseStyle.color = element.fill;
  } else {
    baseStyle.backgroundColor = element.fill;
    baseStyle.color = text?.color || '#ffffff';
  }

  return <div style={baseStyle}>{element.content || 'Click Me'}</div>;
};
