// ============================================================
// Keyboard shortcuts hook
// ============================================================
import { useEffect } from 'react';
import { useStore } from '../store/useStore';

export function useKeyboard() {
  const {
    selectedIds, removeElements, copyElements, pasteElements,
    duplicateElements, undo, redo, updateElement, project,
    setSelectedIds, setZoom, zoom,
  } = useStore();

  useEffect(() => {
    const handler = (e) => {
      const target = e.target;
      // Don't intercept when typing in inputs
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) return;

      const ctrl = e.ctrlKey || e.metaKey;

      // Delete
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedIds.length) {
        e.preventDefault();
        removeElements(selectedIds);
      }
      // Ctrl+Z undo
      if (ctrl && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      // Ctrl+Shift+Z or Ctrl+Y redo
      if ((ctrl && e.shiftKey && e.key === 'z') || (ctrl && e.key === 'y')) { e.preventDefault(); redo(); }
      // Ctrl+C copy
      if (ctrl && e.key === 'c') { e.preventDefault(); copyElements(); }
      // Ctrl+V paste
      if (ctrl && e.key === 'v') { e.preventDefault(); pasteElements(); }
      // Ctrl+D duplicate
      if (ctrl && e.key === 'd' && selectedIds.length) { e.preventDefault(); duplicateElements(selectedIds); }
      // Ctrl+A select all
      if (ctrl && e.key === 'a') { e.preventDefault(); setSelectedIds(project.elements.map((el) => el.id)); }
      // Escape deselect
      if (e.key === 'Escape') { setSelectedIds([]); }
      // Arrow keys nudge
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key) && selectedIds.length) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 1;
        selectedIds.forEach((id) => {
          const el = project.elements.find((el) => el.id === id);
          if (!el || el.locked) return;
          const dx = e.key === 'ArrowRight' ? step : e.key === 'ArrowLeft' ? -step : 0;
          const dy = e.key === 'ArrowDown' ? step : e.key === 'ArrowUp' ? -step : 0;
          updateElement(id, { x: el.x + dx, y: el.y + dy });
        });
      }
      // Ctrl+= zoom in, Ctrl+- zoom out
      if (ctrl && (e.key === '=' || e.key === '+')) { e.preventDefault(); setZoom(zoom + 10); }
      if (ctrl && e.key === '-') { e.preventDefault(); setZoom(zoom - 10); }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedIds, project.elements, zoom]);
}
