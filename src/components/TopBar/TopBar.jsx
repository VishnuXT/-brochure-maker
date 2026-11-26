import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import {
  Undo2, Redo2, ZoomIn, ZoomOut, Eye, Save,
  Moon, Sun, Printer, PanelLeft, PanelRight, Maximize2, Minimize2,
} from 'lucide-react';

export const TopBar = () => {
  const {
    project, setProjectName, undo, redo, zoom, setZoom,
    setShowPreview, saveToLocalStorage,
    editorTheme, toggleTheme,
    history, historyIndex,
    isLeftCollapsed, toggleLeftPanel,
    isRightCollapsed, toggleRightPanel,
    isFocusMode, toggleFocusMode,
  } = useStore();

  const [editingName, setEditingName] = useState(false);
  const [saveStatus, setSaveStatus] = useState('saved');

  const handleManualSave = () => {
    setSaveStatus('saving');
    saveToLocalStorage();
    setTimeout(() => setSaveStatus('saved'), 600);
  };

  return (
    <header className="pro-topbar" role="banner">
      {/* 1. Left Group: Logo, Editable Project Title, Save Indicator */}
      <div className="pro-topbar-left">
        <div className="pro-brand-badge" title="Brochure Creator Studio">
          <div className="pro-brand-icon">
            <Printer size={15} strokeWidth={2.2} />
          </div>
          <span>Brochure Studio</span>
        </div>

        <div className="pro-divider" />

        {editingName ? (
          <input
            autoFocus
            className="pro-project-title-input"
            value={project.name}
            onChange={(e) => setProjectName(e.target.value)}
            onBlur={() => setEditingName(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setEditingName(false);
              if (e.key === 'Escape') setEditingName(false);
            }}
            placeholder="Project title"
            maxLength={40}
          />
        ) : (
          <button
            type="button"
            className="pro-project-title-btn"
            onClick={() => setEditingName(true)}
            title="Click to rename project"
          >
            {project.name}
          </button>
        )}

        <div className="pro-save-indicator" title="Project is kept in local browser memory">
          <span className={`pro-save-dot ${saveStatus === 'saving' ? 'animate-pulse bg-amber-400' : ''}`} />
          <span>{saveStatus === 'saving' ? 'Saving...' : 'Saved'}</span>
        </div>
      </div>

      {/* 2. Center Group: Undo/Redo, Zoom Controls, Layout Controls */}
      <div className="pro-topbar-center">
        {/* Undo / Redo */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            className="btn btn-ghost btn-icon-only"
            onClick={undo}
            disabled={historyIndex < 0}
            title="Undo (Ctrl+Z)"
            aria-label="Undo"
          >
            <Undo2 size={15} />
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-icon-only"
            onClick={redo}
            disabled={historyIndex >= history.length - 1}
            title="Redo (Ctrl+Y)"
            aria-label="Redo"
          >
            <Redo2 size={15} />
          </button>
        </div>

        <div className="pro-divider" />

        {/* Zoom Controls */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="btn btn-ghost btn-icon-only"
            onClick={() => setZoom(zoom - 10)}
            disabled={zoom <= 25}
            title="Zoom Out (Ctrl+-)"
            aria-label="Zoom Out"
          >
            <ZoomOut size={14} />
          </button>
          <button
            type="button"
            className="btn btn-ghost px-2 font-mono text-xs w-12 text-center"
            onClick={() => setZoom(80)}
            title="Reset Zoom to 80%"
          >
            {zoom}%
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-icon-only"
            onClick={() => setZoom(zoom + 10)}
            disabled={zoom >= 200}
            title="Zoom In (Ctrl++)"
            aria-label="Zoom In"
          >
            <ZoomIn size={14} />
          </button>
        </div>

        <div className="pro-divider" />

        {/* Sidebar Visibility & Canvas Maximize Controls */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            className={`btn btn-ghost btn-icon-only ${!isLeftCollapsed ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40' : 'text-gray-400'}`}
            onClick={toggleLeftPanel}
            title={isLeftCollapsed ? 'Show Elements Sidebar' : 'Hide Elements Sidebar'}
            aria-label="Toggle left sidebar"
          >
            <PanelLeft size={15} />
          </button>
          <button
            type="button"
            className={`btn btn-ghost btn-icon-only ${!isRightCollapsed ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40' : 'text-gray-400'}`}
            onClick={toggleRightPanel}
            title={isRightCollapsed ? 'Show Properties Inspector' : 'Hide Properties Inspector'}
            aria-label="Toggle right sidebar"
          >
            <PanelRight size={15} />
          </button>
          <button
            type="button"
            className={`btn btn-ghost btn-icon-only ${isFocusMode ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-950/40' : 'text-gray-400'}`}
            onClick={toggleFocusMode}
            title={isFocusMode ? 'Exit Maximize Canvas Mode' : 'Maximize Canvas (Focus Mode)'}
            aria-label="Maximize Canvas"
          >
            {isFocusMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
        </div>
      </div>

      {/* 3. Right Group: Dark Mode Toggle, Print Preview, Quick Save, Export */}
      <div className="pro-topbar-right">
        {/* Dark/Light Theme Toggle */}
        <button
          type="button"
          className="btn btn-ghost btn-icon-only"
          onClick={toggleTheme}
          title={editorTheme.mode === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          aria-label="Toggle editor theme"
        >
          {editorTheme.mode === 'dark' ? (
            <Sun size={15} className="text-amber-400" />
          ) : (
            <Moon size={15} className="text-gray-500" />
          )}
        </button>

        <div className="pro-divider" />

        {/* Preview Button */}
        <button
          type="button"
          className="btn btn-ghost text-xs"
          onClick={() => setShowPreview(true)}
          title="Full Page Print Preview"
        >
          <Eye size={14} />
          <span>Preview</span>
        </button>

        {/* Quick Save */}
        <button
          type="button"
          className="btn btn-ghost text-xs"
          onClick={handleManualSave}
          title="Save changes to local storage"
        >
          <Save size={14} />
          <span>Save</span>
        </button>

        {/* Primary Print Button */}
        <button
          type="button"
          className="btn btn-primary text-xs"
          onClick={() => window.print()}
          title="Print brochure or save as PDF"
        >
          <Printer size={14} />
          <span>Print</span>
        </button>
      </div>
    </header>
  );
};
