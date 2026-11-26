import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { X, ZoomIn, ZoomOut, Printer } from 'lucide-react';
import { getPageSizePx, getFoldPositions, getPanelLabels } from '../../utils/dimensions';
import { CanvasElement } from '../Elements/CanvasElement';

export const PreviewModal = () => {
  const { showPreview, setShowPreview, project, setSelectedIds } = useStore();
  const [previewZoom, setPreviewZoom] = useState(65);

  if (!showPreview) return null;

  const { pageSetup, elements, backgrounds } = project;
  const pageSizePx = getPageSizePx(pageSetup);
  const scale = previewZoom / 100;
  const isMultiPage = pageSetup.layout !== 'single';

  const getBgStyle = (pageIndex) => {
    const bg = backgrounds[pageIndex] || backgrounds[0] || { type: 'solid', color: '#ffffff', opacity: 1 };
    const style = {};
    if (bg.type === 'solid') style.backgroundColor = bg.color;
    else if (bg.type === 'gradient' && bg.gradient) {
      const stops = bg.gradient.stops.map((s) => `${s.color} ${s.position}%`).join(', ');
      style.background = bg.gradient.type === 'linear'
        ? `linear-gradient(${bg.gradient.angle}deg, ${stops})`
        : `radial-gradient(circle, ${stops})`;
    } else if (bg.type === 'image' && bg.imageUrl) {
      style.backgroundImage = `url(${bg.imageUrl})`;
      style.backgroundSize = 'cover';
    }
    return style;
  };

  const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex);
  const elementsPage0 = sortedElements.filter((el) => (el.pageIndex ?? 0) === 0);
  const elementsPage1 = sortedElements.filter((el) => el.pageIndex === 1);

  const panelLabelsFront = getPanelLabels(pageSetup.layout, 'front');
  const panelLabelsBack = getPanelLabels(pageSetup.layout, 'back');
  const folds = getFoldPositions(pageSetup.layout);

  const renderPreviewSheet = (pageIndex, title, sheetElements, panelLabels) => {
    const bgStyle = getBgStyle(pageIndex);
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold text-blue-400 bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-800">
            Page {pageIndex + 1}
          </span>
          <span className="text-xs font-bold text-gray-300">
            {title}
          </span>
          <span className="text-[11px] text-gray-500">
            ({panelLabels.join(' • ')})
          </span>
        </div>

        <div
          className="relative shadow-2xl rounded-xs shrink-0"
          style={{
            width: Math.round(pageSizePx.width * scale),
            height: Math.round(pageSizePx.height * scale),
          }}
        >
          <div
            className="absolute top-0 left-0"
            style={{
              width: pageSizePx.width,
              height: pageSizePx.height,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              ...bgStyle,
            }}
          >
            {/* Subtle fold lines in preview */}
            {folds.map((pos, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 border-l border-dashed border-gray-400/30 pointer-events-none"
                style={{ left: `${pos * 100}%` }}
              />
            ))}

            {/* Render clean artwork without bounding boxes */}
            {sheetElements.map((el) => (
              <CanvasElement key={el.id} element={el} />
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#0c0d10] flex flex-col select-none">
      {/* 1. Preview Top Bar */}
      <header className="h-12 bg-[#181a20] border-b border-[#282c37] flex items-center justify-between px-5 shrink-0">
        <div className="flex items-center gap-2">
          <Printer size={15} className="text-blue-500" />
          <h2 className="text-white text-xs font-bold tracking-tight">Print Preview — {project.name}</h2>
          <span className="text-[10px] text-gray-400 bg-[#272b35] px-2 py-0.5 rounded-full uppercase font-semibold">
            {pageSetup.format} {pageSetup.layout} {isMultiPage ? '• 2-Sided' : ''}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-[#232630] rounded-md px-1 py-0.5 border border-[#282c37]">
            <button
              type="button"
              onClick={() => setPreviewZoom(Math.max(25, previewZoom - 10))}
              className="text-gray-400 hover:text-white p-1"
              title="Zoom out"
            >
              <ZoomOut size={14} />
            </button>
            <span className="text-gray-300 font-mono text-[11px] w-10 text-center">{previewZoom}%</span>
            <button
              type="button"
              onClick={() => setPreviewZoom(Math.min(200, previewZoom + 10))}
              className="text-gray-400 hover:text-white p-1"
              title="Zoom in"
            >
              <ZoomIn size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn-primary text-xs flex items-center gap-1.5 h-8 px-3"
            title="Print brochure or Save as PDF"
          >
            <Printer size={14} />
            <span>Print Brochure</span>
          </button>

          <button
            type="button"
            onClick={() => { setShowPreview(false); setSelectedIds([]); }}
            className="btn btn-ghost btn-icon-only text-gray-300 hover:text-white"
            title="Close Preview (Esc)"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      {/* 2. Preview Canvas Sheet Viewport */}
      <div className="flex-1 overflow-auto flex flex-col items-center gap-10 p-10 bg-[#090a0d]">
        {renderPreviewSheet(0, 'Outside Spread (Front Cover • Back • Inside Flap)', elementsPage0, panelLabelsFront)}
        {isMultiPage && renderPreviewSheet(1, 'Inside Spread (Interior Panels)', elementsPage1, panelLabelsBack)}
      </div>
    </div>
  );
};
