import React, { useState, useEffect, useCallback } from 'react';
import { useStore } from '../store/useStore';
import {
  Copy, Trash2, Clipboard, Lock, Unlock, Eye, EyeOff,
  ArrowUpToLine, ArrowDownToLine, MoveUp, MoveDown,
} from 'lucide-react';

export const ContextMenu = () => {
  const [position, setPosition] = useState(null);
  const {
    selectedIds, project, duplicateElements, removeElements,
    copyElements, pasteElements, updateElement, reorderElement,
  } = useStore();

  const el = selectedIds.length === 1
    ? project.elements.find((e) => e.id === selectedIds[0])
    : null;

  const handleContextMenu = useCallback((e) => {
    const target = e.target;
    if (target.closest('[data-canvas="true"]') && selectedIds.length > 0) {
      e.preventDefault();
      // Keep menu safely within viewport bounds
      const menuWidth = 220;
      const menuHeight = 360;
      const x = Math.min(e.clientX, window.innerWidth - menuWidth - 16);
      const y = Math.min(e.clientY, window.innerHeight - menuHeight - 16);
      setPosition({ x: Math.max(16, x), y: Math.max(16, y) });
    }
  }, [selectedIds]);

  const handleClick = useCallback(() => {
    setPosition(null);
  }, []);

  useEffect(() => {
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('click', handleClick);
    };
  }, [handleContextMenu, handleClick]);

  if (!position || selectedIds.length === 0) return null;

  const menuItems = [
    { icon: Copy, label: 'Duplicate', shortcut: 'Ctrl+D', action: () => duplicateElements(selectedIds) },
    { icon: Clipboard, label: 'Copy', shortcut: 'Ctrl+C', action: () => copyElements() },
    { icon: Clipboard, label: 'Paste', shortcut: 'Ctrl+V', action: () => pasteElements() },
    { divider: true },
    ...(el ? [
      {
        icon: el.locked ? Unlock : Lock,
        label: el.locked ? 'Unlock Element' : 'Lock Element',
        action: () => updateElement(el.id, { locked: !el.locked }),
      },
      {
        icon: el.visible ? EyeOff : Eye,
        label: el.visible ? 'Hide Element' : 'Show Element',
        action: () => updateElement(el.id, { visible: !el.visible }),
      },
      { divider: true },
      { icon: ArrowUpToLine, label: 'Bring to Front', action: () => reorderElement(el.id, 'top') },
      { icon: MoveUp, label: 'Move Forward', action: () => reorderElement(el.id, 'up') },
      { icon: MoveDown, label: 'Move Backward', action: () => reorderElement(el.id, 'down') },
      { icon: ArrowDownToLine, label: 'Send to Back', action: () => reorderElement(el.id, 'bottom') },
    ] : []),
    { divider: true },
    { icon: Trash2, label: 'Delete', shortcut: 'Del', action: () => removeElements(selectedIds), danger: true },
  ];

  return (
    <div
      className="pro-context-menu"
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      onClick={(e) => e.stopPropagation()}
    >
      {menuItems.map((item, i) => {
        if (item.divider) {
          return <div key={i} className="pro-context-menu-divider" />;
        }
        const Icon = item.icon;
        return (
          <button
            key={i}
            type="button"
            onClick={() => { item.action?.(); setPosition(null); }}
            className={`pro-context-menu-item ${item.danger ? 'danger' : ''}`}
          >
            <div className="pro-context-menu-item-left">
              <span className="pro-context-menu-icon">
                {Icon && <Icon size={14} strokeWidth={1.8} />}
              </span>
              <span className="pro-context-menu-label">{item.label}</span>
            </div>
            {item.shortcut && (
              <span className="pro-context-menu-shortcut">{item.shortcut}</span>
            )}
          </button>
        );
      })}
    </div>
  );
};
