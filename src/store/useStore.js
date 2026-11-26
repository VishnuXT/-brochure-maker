// ============================================================
// Zustand Store – single source of truth for the editor
// ============================================================
import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

const MAX_HISTORY = 60;

function defaultProject() {
  return {
    id: uuidv4(),
    name: 'Untitled Brochure',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    pageSetup: {
      format: 'A4',
      customSize: { width: 210, height: 297, unit: 'mm' },
      layout: 'tri-fold',
      orientation: 'landscape',
      activeSide: 'front',
      viewMode: 'both',
      bleed: 3,
      safeMargin: 5,
      showBleed: false,
      showSafeMargin: false,
      showFoldGuides: true,
      showGrid: false,
      showRulers: true,
      snapToGrid: true,
      gridSize: 10,
    },
    elements: [],
    backgrounds: { 0: { type: 'solid', color: '#ffffff', opacity: 1 } },
    palette: {
      primary: '#3b82f6',
      secondary: '#8b5cf6',
      accent: '#f59e0b',
      background: '#ffffff',
      text: '#1f2937',
      custom: [],
    },
    customFonts: [],
  };
}

function defaultBackground() {
  return { type: 'solid', color: '#ffffff', opacity: 1 };
}

export const useStore = create((set, get) => ({
  project: defaultProject(),

  setProjectName: (name) =>
    set((s) => ({ project: { ...s.project, name, updatedAt: new Date().toISOString() } })),

  updatePageSetup: (partial) =>
    set((s) => ({
      project: { ...s.project, pageSetup: { ...s.project.pageSetup, ...partial }, updatedAt: new Date().toISOString() },
    })),

  selectedIds: [],
  setSelectedIds: (ids) => set({ selectedIds: ids }),

  addElement: (el, targetPage) => {
    get().pushHistory();
    const activeSide = get().project.pageSetup.activeSide;
    const defaultPage = activeSide === 'back' ? 1 : 0;
    const pageIndex = targetPage !== undefined
      ? targetPage
      : (el.pageIndex !== undefined ? el.pageIndex : defaultPage);
    const newEl = { ...el, pageIndex };
    set((s) => ({
      project: { ...s.project, elements: [...s.project.elements, newEl], updatedAt: new Date().toISOString() },
      selectedIds: [newEl.id],
    }));
  },

  updatePageBackground: (pageIndex, bg) =>
    set((s) => {
      const existing = s.project.backgrounds[pageIndex] || s.project.backgrounds[0] || { type: 'solid', color: '#ffffff', opacity: 1 };
      return {
        project: {
          ...s.project,
          backgrounds: { ...s.project.backgrounds, [pageIndex]: { ...existing, ...bg } },
          updatedAt: new Date().toISOString(),
        },
      };
    }),

  moveElementToPage: (id, targetPageIndex) => {
    get().pushHistory();
    set((s) => ({
      project: {
        ...s.project,
        elements: s.project.elements.map((el) => {
          if (el.id !== id) return el;
          let newY = el.y;
          if (targetPageIndex === 1 && newY >= 600) {
            newY = Math.max(40, newY - 794);
          } else if (targetPageIndex === 0 && newY > 750) {
            newY = 40;
          }
          return { ...el, pageIndex: targetPageIndex, y: newY };
        }),
        updatedAt: new Date().toISOString(),
      },
    }));
  },

  updateElement: (id, partial) =>
    set((s) => ({
      project: {
        ...s.project,
        elements: s.project.elements.map((el) => (el.id === id ? { ...el, ...partial } : el)),
        updatedAt: new Date().toISOString(),
      },
    })),

  removeElements: (ids) => {
    get().pushHistory();
    set((s) => ({
      project: { ...s.project, elements: s.project.elements.filter((el) => !ids.includes(el.id)), updatedAt: new Date().toISOString() },
      selectedIds: [],
    }));
  },

  duplicateElements: (ids) => {
    get().pushHistory();
    set((s) => {
      const newEls = s.project.elements
        .filter((el) => ids.includes(el.id))
        .map((el) => ({ ...el, id: uuidv4(), x: el.x + 20, y: el.y + 20, name: el.name + ' copy' }));
      return {
        project: { ...s.project, elements: [...s.project.elements, ...newEls], updatedAt: new Date().toISOString() },
        selectedIds: newEls.map((e) => e.id),
      };
    });
  },

  reorderElement: (id, direction) => {
    set((s) => {
      const els = [...s.project.elements];
      const idx = els.findIndex((e) => e.id === id);
      if (idx === -1) return s;
      if (direction === 'up' && idx < els.length - 1) [els[idx], els[idx + 1]] = [els[idx + 1], els[idx]];
      else if (direction === 'down' && idx > 0) [els[idx], els[idx - 1]] = [els[idx - 1], els[idx]];
      else if (direction === 'top') { const [e] = els.splice(idx, 1); els.push(e); }
      else if (direction === 'bottom') { const [e] = els.splice(idx, 1); els.unshift(e); }
      return { project: { ...s.project, elements: els, updatedAt: new Date().toISOString() } };
    });
  },

  updateBackground: (panelIndex, bg) =>
    set((s) => ({
      project: {
        ...s.project,
        backgrounds: { ...s.project.backgrounds, [panelIndex]: { ...(s.project.backgrounds[panelIndex] || defaultBackground()), ...bg } },
        updatedAt: new Date().toISOString(),
      },
    })),

  updatePalette: (partial) =>
    set((s) => ({ project: { ...s.project, palette: { ...s.project.palette, ...partial }, updatedAt: new Date().toISOString() } })),

  clipboard: [],
  copyElements: () => {
    const { selectedIds, project } = get();
    set({ clipboard: project.elements.filter((el) => selectedIds.includes(el.id)) });
  },
  pasteElements: () => {
    const { clipboard } = get();
    if (!clipboard.length) return;
    get().pushHistory();
    const newEls = clipboard.map((el) => ({ ...el, id: uuidv4(), x: el.x + 30, y: el.y + 30, name: el.name + ' copy' }));
    set((s) => ({
      project: { ...s.project, elements: [...s.project.elements, ...newEls], updatedAt: new Date().toISOString() },
      selectedIds: newEls.map((e) => e.id),
    }));
  },

  history: [],
  historyIndex: -1,

  pushHistory: () =>
    set((s) => {
      const entry = {
        elements: JSON.parse(JSON.stringify(s.project.elements)),
        backgrounds: JSON.parse(JSON.stringify(s.project.backgrounds)),
        timestamp: Date.now(),
      };
      const newHistory = s.history.slice(0, s.historyIndex + 1);
      newHistory.push(entry);
      if (newHistory.length > MAX_HISTORY) newHistory.shift();
      return { history: newHistory, historyIndex: newHistory.length - 1 };
    }),

  undo: () =>
    set((s) => {
      if (s.historyIndex < 0) return s;
      const entry = s.history[s.historyIndex];
      return {
        project: { ...s.project, elements: JSON.parse(JSON.stringify(entry.elements)), backgrounds: JSON.parse(JSON.stringify(entry.backgrounds)), updatedAt: new Date().toISOString() },
        historyIndex: s.historyIndex - 1,
      };
    }),

  redo: () =>
    set((s) => {
      if (s.historyIndex >= s.history.length - 1) return s;
      const entry = s.history[s.historyIndex + 1];
      return {
        project: { ...s.project, elements: JSON.parse(JSON.stringify(entry.elements)), backgrounds: JSON.parse(JSON.stringify(entry.backgrounds)), updatedAt: new Date().toISOString() },
        historyIndex: s.historyIndex + 1,
      };
    }),

  zoom: 80,
  setZoom: (z) => set({ zoom: Math.max(25, Math.min(200, z)) }),

  activeLeftTab: 'elements',
  setActiveLeftTab: (tab) => set({ activeLeftTab: tab }),

  // Resizable & Collapsible Sidebars for maximizing canvas workspace
  leftPanelWidth: 300,
  setLeftPanelWidth: (w) => set({ leftPanelWidth: Math.max(200, Math.min(500, w)) }),
  isLeftCollapsed: false,
  setIsLeftCollapsed: (v) => set({ isLeftCollapsed: v }),
  toggleLeftPanel: () => set((s) => ({ isLeftCollapsed: !s.isLeftCollapsed })),

  rightPanelWidth: 280,
  setRightPanelWidth: (w) => set({ rightPanelWidth: Math.max(200, Math.min(480, w)) }),
  isRightCollapsed: false,
  setIsRightCollapsed: (v) => set({ isRightCollapsed: v }),
  toggleRightPanel: () => set((s) => ({ isRightCollapsed: !s.isRightCollapsed })),

  // Focus Mode (Maximize Canvas: hide both sidebars)
  isFocusMode: false,
  toggleFocusMode: () => set((s) => {
    const next = !s.isFocusMode;
    return {
      isFocusMode: next,
      isLeftCollapsed: next,
      isRightCollapsed: next,
    };
  }),

  editorTheme: { mode: 'light' },
  toggleTheme: () => set((s) => ({ editorTheme: { mode: s.editorTheme.mode === 'light' ? 'dark' : 'light' } })),
  showPreview: false,
  setShowPreview: (v) => set({ showPreview: v }),

  saveToLocalStorage: () => {
    localStorage.setItem('brochure-project', JSON.stringify(get().project));
  },

  loadFromLocalStorage: () => {
    try {
      const data = localStorage.getItem('brochure-project');
      if (data) { set({ project: JSON.parse(data) }); return true; }
    } catch { /* ignore */ }
    return false;
  },

  exportProjectJSON: () => JSON.stringify(get().project, null, 2),

  importProjectJSON: (json) => {
    try {
      set({ project: JSON.parse(json), selectedIds: [], history: [], historyIndex: -1 });
    } catch (e) { console.error('Invalid project JSON', e); }
  },

  applyTemplate: (tmpl) => {
    set((s) => ({
      project: {
        ...s.project, name: tmpl.name, pageSetup: tmpl.pageSetup,
        elements: JSON.parse(JSON.stringify(tmpl.elements)),
        backgrounds: JSON.parse(JSON.stringify(tmpl.backgrounds)),
        palette: tmpl.palette, customFonts: tmpl.customFonts,
        updatedAt: new Date().toISOString(),
      },
      selectedIds: [], history: [], historyIndex: -1,
    }));
  },
}));

// Auto-save every 30 seconds
if (typeof window !== 'undefined') {
  setInterval(() => { useStore.getState().saveToLocalStorage(); }, 30000);
}
