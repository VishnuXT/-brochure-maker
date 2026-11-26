import React, { useState, useCallback } from 'react';
import { useStore } from '../store/useStore';

export const PanelResizer = ({ side }) => {
  const {
    setLeftPanelWidth,
    setRightPanelWidth,
    isLeftCollapsed, isRightCollapsed,
  } = useStore();

  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const onMouseMove = (moveEvent) => {
      if (side === 'left') {
        const newWidth = Math.max(180, Math.min(520, moveEvent.clientX - 52));
        setLeftPanelWidth(newWidth);
      } else {
        const newWidth = Math.max(180, Math.min(500, window.innerWidth - moveEvent.clientX));
        setRightPanelWidth(newWidth);
      }
    };

    const onMouseUp = () => {
      setIsDragging(false);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  }, [side, setLeftPanelWidth, setRightPanelWidth]);

  const handleDoubleClick = useCallback(() => {
    if (side === 'left') {
      setLeftPanelWidth(300);
    } else {
      setRightPanelWidth(280);
    }
  }, [side, setLeftPanelWidth, setRightPanelWidth]);

  // Hook calls above must run unconditionally on every render
  if (side === 'left' && isLeftCollapsed) return null;
  if (side === 'right' && isRightCollapsed) return null;

  return (
    <div
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
      className={`pro-border-resizer pro-border-resizer-${side} ${isDragging ? 'dragging' : ''}`}
      title={`Drag border to resize ${side} sidebar. Double-click to reset.`}
      role="separator"
      aria-orientation="vertical"
    >
      <div className="pro-border-resizer-line" />
    </div>
  );
};
