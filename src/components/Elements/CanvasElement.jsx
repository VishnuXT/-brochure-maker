import React, { useRef, useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { TextElement } from './TextElement';
import { ImageElement } from './ImageElement';
import { ShapeElement } from './ShapeElement';
import { IconElement } from './IconElement';
import { ButtonElement } from './ButtonElement';
import { QRCodeElement } from './QRCodeElement';
import { ContactElement } from './ContactElement';
import { TableElement } from './TableElement';
import { DividerElement } from './DividerElement';

export const CanvasElement = ({ element }) => {
  const { selectedIds, setSelectedIds, updateElement, pushHistory, zoom, project } = useStore();
  const isSelected = selectedIds.includes(element.id);
  const elRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, elX: 0, elY: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, w: 0, h: 0, handle: '' });

  const scale = zoom / 100;
  const { snapToGrid, gridSize } = project.pageSetup;

  const snap = (val) => {
    if (!snapToGrid) return Math.round(val);
    return Math.round(val / gridSize) * gridSize;
  };

  const handleMouseDown = (e) => {
    e.stopPropagation();
    if (element.locked) {
      setSelectedIds([element.id]);
      return;
    }

    if (e.shiftKey) {
      setSelectedIds(isSelected ? selectedIds.filter((id) => id !== element.id) : [...selectedIds, element.id]);
    } else if (!isSelected) {
      setSelectedIds([element.id]);
    }

    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY, elX: element.x, elY: element.y });
    pushHistory();
  };

  const handleResizeStart = (e, handle) => {
    e.stopPropagation();
    e.preventDefault();
    if (element.locked) return;
    setIsResizing(true);
    setResizeStart({ x: e.clientX, y: e.clientY, w: element.width, h: element.height, handle });
    pushHistory();
  };

  useEffect(() => {
    if (!isDragging && !isResizing) return;

    const handleMouseMove = (e) => {
      if (isDragging) {
        const dx = (e.clientX - dragStart.x) / scale;
        const dy = (e.clientY - dragStart.y) / scale;
        updateElement(element.id, {
          x: snap(dragStart.elX + dx),
          y: snap(dragStart.elY + dy),
        });
      }
      if (isResizing) {
        const dx = (e.clientX - resizeStart.x) / scale;
        const dy = (e.clientY - resizeStart.y) / scale;
        const h = resizeStart.handle;
        let newW = resizeStart.w;
        let newH = resizeStart.h;

        if (h.includes('e')) newW = Math.max(20, resizeStart.w + dx);
        if (h.includes('w')) newW = Math.max(20, resizeStart.w - dx);
        if (h.includes('s')) newH = Math.max(10, resizeStart.h + dy);
        if (h.includes('n')) newH = Math.max(10, resizeStart.h - dy);

        const updates = {
          width: snap(newW),
          height: snap(newH),
        };

        if (h.includes('w')) updates.x = snap(element.x + (resizeStart.w - newW));
        if (h.includes('n')) updates.y = snap(element.y + (resizeStart.h - newH));

        updateElement(element.id, updates);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragStart, resizeStart, scale, element]);

  if (!element.visible) return null;

  const renderContent = () => {
    switch (element.type) {
      case 'text': return <TextElement element={element} />;
      case 'image': return <ImageElement element={element} />;
      case 'shape': return <ShapeElement element={element} />;
      case 'icon': return <IconElement element={element} />;
      case 'button': return <ButtonElement element={element} />;
      case 'qrcode': return <QRCodeElement element={element} />;
      case 'contact': return <ContactElement element={element} />;
      case 'table': return <TableElement element={element} />;
      case 'divider': return <DividerElement element={element} />;
      default: return null;
    }
  };

  const shadow = element.shadow;
  const shadowStyle = shadow?.enabled
    ? `${shadow.x}px ${shadow.y}px ${shadow.blur}px ${shadow.spread}px ${shadow.color}`
    : undefined;

  const resizeHandles = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];

  return (
    <div
      ref={elRef}
      onMouseDown={handleMouseDown}
      className={`absolute select-none cursor-move ${
        isSelected
          ? 'ring-2 ring-blue-500 ring-offset-1 dark:ring-offset-gray-900'
          : 'hover:ring-1 hover:ring-blue-300'
      } ${element.locked ? 'cursor-not-allowed' : ''}`}
      style={{
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        transform: `rotate(${element.rotation}deg)`,
        opacity: element.opacity,
        zIndex: element.zIndex,
        boxShadow: shadowStyle,
      }}
    >
      {renderContent()}

      {/* Resize handles */}
      {isSelected && !element.locked && (
        <>
          {resizeHandles.map((h) => {
            let posClass = '';
            let cursorClass = '';
            if (h === 'nw') { posClass = '-top-1.5 -left-1.5'; cursorClass = 'cursor-nwse-resize'; }
            if (h === 'n') { posClass = '-top-1.5 left-1/2 -translate-x-1/2'; cursorClass = 'cursor-ns-resize'; }
            if (h === 'ne') { posClass = '-top-1.5 -right-1.5'; cursorClass = 'cursor-nesw-resize'; }
            if (h === 'e') { posClass = 'top-1/2 -right-1.5 -translate-y-1/2'; cursorClass = 'cursor-ew-resize'; }
            if (h === 'se') { posClass = '-bottom-1.5 -right-1.5'; cursorClass = 'cursor-nwse-resize'; }
            if (h === 's') { posClass = '-bottom-1.5 left-1/2 -translate-x-1/2'; cursorClass = 'cursor-ns-resize'; }
            if (h === 'sw') { posClass = '-bottom-1.5 -left-1.5'; cursorClass = 'cursor-nesw-resize'; }
            if (h === 'w') { posClass = 'top-1/2 -left-1.5 -translate-y-1/2'; cursorClass = 'cursor-ew-resize'; }

            return (
              <div
                key={h}
                onMouseDown={(e) => handleResizeStart(e, h)}
                className={`absolute w-3 h-3 bg-white border-2 border-blue-600 rounded-sm z-50 ${posClass} ${cursorClass}`}
              />
            );
          })}

          {/* Quick rotation indicator/handle */}
          <div
            className="absolute -top-7 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-blue-600 cursor-grab z-50 flex items-center justify-center hover:scale-125 transition-transform"
            title={`Rotation: ${element.rotation}° (Drag to rotate or edit in properties)`}
            onMouseDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
              const rect = elRef.current?.getBoundingClientRect();
              if (!rect) return;
              const cx = rect.left + rect.width / 2;
              const cy = rect.top + rect.height / 2;
              const onMove = (moveEv) => {
                const angle = Math.round(Math.atan2(moveEv.clientY - cy, moveEv.clientX - cx) * (180 / Math.PI) + 90);
                updateElement(element.id, { rotation: (angle + 360) % 360 });
              };
              const onUp = () => {
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('mouseup', onUp);
              };
              window.addEventListener('mousemove', onMove);
              window.addEventListener('mouseup', onUp);
            }}
          >
            <div className="w-1 h-1 bg-blue-600 rounded-full" />
          </div>
        </>
      )}
    </div>
  );
};
