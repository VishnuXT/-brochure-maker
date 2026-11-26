import React, { useRef, useCallback, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { getPageSizePx, getFoldPositions, getBleedPx, getPanelLabels } from '../../utils/dimensions';
import { CanvasElement } from '../Elements/CanvasElement';
import { ArrowDownUp, Check } from 'lucide-react';

export const Canvas = () => {
  const canvasRef0 = useRef(null);
  const canvasRef1 = useRef(null);
  const {
    project, zoom, setSelectedIds, updatePageSetup, updateElement,
  } = useStore();

  const { pageSetup, elements, backgrounds } = project;
  const pageSizePx = getPageSizePx(pageSetup);
  const scale = zoom / 100;
  const bleedPx = getBleedPx(pageSetup.bleed);
  const folds = getFoldPositions(pageSetup.layout);
  const isMultiPage = pageSetup.layout !== 'single';
  const viewMode = pageSetup.viewMode || 'both';

  // Automatically heal any elements that were dragged past Page 1's height into Page 2
  useEffect(() => {
    if (!isMultiPage) return;
    elements.forEach((el) => {
      if ((el.pageIndex ?? 0) === 0 && el.y >= pageSizePx.height * 0.85) {
        updateElement(el.id, {
          pageIndex: 1,
          y: Math.max(40, Math.round(el.y - pageSizePx.height)),
        });
      }
    });
  }, [elements, isMultiPage, pageSizePx.height, updateElement]);

  const handleCanvasClick = useCallback((e) => {
    if (e.target === e.currentTarget || e.target.dataset?.canvas) {
      setSelectedIds([]);
    }
  }, [setSelectedIds]);

  const getBackgroundStyle = (pageIndex) => {
    const bg = backgrounds[pageIndex] || backgrounds[0] || { type: 'solid', color: '#ffffff', opacity: 1 };
    const style = {};
    if (bg.type === 'solid') {
      style.backgroundColor = bg.color;
    } else if (bg.type === 'gradient' && bg.gradient) {
      const stops = bg.gradient.stops.map((s) => `${s.color} ${s.position}%`).join(', ');
      style.background = bg.gradient.type === 'linear'
        ? `linear-gradient(${bg.gradient.angle}deg, ${stops})`
        : `radial-gradient(circle, ${stops})`;
    } else if (bg.type === 'image' && bg.imageUrl) {
      style.backgroundImage = `url(${bg.imageUrl})`;
      style.backgroundSize = 'cover';
      style.backgroundPosition = 'center';
    }
    return style;
  };

  const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex);
  const elementsPage0 = sortedElements.filter((el) => (el.pageIndex ?? 0) === 0);
  const elementsPage1 = sortedElements.filter((el) => el.pageIndex === 1);

  const panelLabelsFront = getPanelLabels(pageSetup.layout, 'front');
  const panelLabelsBack = getPanelLabels(pageSetup.layout, 'back');

  const renderSheet = ({
    pageIndex,
    title,
    subtitle,
    badge,
    panelLabels,
    sheetElements,
    ref,
    id,
    isActive,
    onActivate,
  }) => {
    const bgStyle = getBackgroundStyle(pageIndex);
    const panelCount = panelLabels.length;

    return (
      <div
        className="pro-sheet-wrapper"
        onClick={(e) => {
          e.stopPropagation();
          onActivate();
        }}
      >
        {/* Top Sheet Header Bar */}
        <div
          className={`pro-sheet-header cursor-pointer transition-all ${
            isActive
              ? 'active border-blue-500 ring-2 ring-blue-500/30 bg-blue-50/20 dark:bg-blue-950/20'
              : 'hover:border-gray-300 dark:hover:border-gray-600'
          }`}
          style={{ width: Math.round(pageSizePx.width * scale) }}
          onClick={(e) => {
            e.stopPropagation();
            onActivate();
          }}
        >
          <div className="flex items-center gap-2">
            <span className={`pro-sheet-badge ${isActive ? 'active' : 'inactive'}`}>
              {badge}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-gray-900 dark:text-white">
                {title}
              </span>
              <span className="text-[11px] text-gray-400 dark:text-gray-500 hidden sm:inline">
                • {subtitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] text-gray-500 font-medium">
              {sheetElements.length} {sheetElements.length === 1 ? 'element' : 'elements'}
            </span>
            {isActive ? (
              <span className="text-[11px] font-bold flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-600 text-white shadow-xs">
                <Check size={11} strokeWidth={3} />
                <span>Active Working Page</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onActivate();
                }}
                className="text-[11px] font-semibold flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 hover:bg-blue-50 hover:text-blue-600 dark:bg-[#232630] dark:hover:bg-blue-950/60 text-gray-600 dark:text-gray-300 transition-all border border-gray-200 dark:border-gray-700"
              >
                <span>Click to Work on this Page</span>
              </button>
            )}
          </div>
        </div>

        {/* Scaled Sheet Viewport */}
        <div
          className={`pro-canvas-viewport transition-all ${
            isActive ? 'ring-2 ring-blue-500/60 shadow-lg' : ''
          }`}
          style={{
            width: Math.round(pageSizePx.width * scale),
            height: Math.round(pageSizePx.height * scale),
          }}
          data-canvas="true"
        >
          <div
            id={id}
            ref={ref}
            className="pro-canvas-sheet"
            style={{
              width: pageSizePx.width,
              height: pageSizePx.height,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              ...bgStyle,
            }}
            data-canvas="true"
            onClick={(e) => {
              if (e.target === e.currentTarget || e.target.dataset?.canvas) {
                setSelectedIds([]);
              }
              onActivate();
            }}
          >
            {/* Outer Bleed Boundary */}
            {pageSetup.showBleed && (
              <div
                className="absolute border border-dashed border-red-500 pointer-events-none z-40"
                style={{
                  top: -bleedPx,
                  left: -bleedPx,
                  width: pageSizePx.width + bleedPx * 2,
                  height: pageSizePx.height + bleedPx * 2,
                }}
              >
                <span className="absolute -top-5 left-0 text-[9px] font-bold text-red-500 bg-white dark:bg-gray-900 border border-red-200 dark:border-red-900 px-1 rounded shadow-xs">
                  Bleed ({pageSetup.bleed}mm)
                </span>
              </div>
            )}

            {/* Inner Safe Margin Boundary */}
            {pageSetup.showSafeMargin && (
              <div
                className="absolute border border-dashed border-emerald-500 pointer-events-none z-40"
                style={{
                  top: getBleedPx(pageSetup.safeMargin),
                  left: getBleedPx(pageSetup.safeMargin),
                  width: pageSizePx.width - getBleedPx(pageSetup.safeMargin) * 2,
                  height: pageSizePx.height - getBleedPx(pageSetup.safeMargin) * 2,
                }}
              >
                <span className="absolute -top-5 left-0 text-[9px] font-bold text-emerald-600 bg-white dark:bg-gray-900 border border-emerald-200 dark:border-emerald-900 px-1 rounded shadow-xs">
                  Safe Margin ({pageSetup.safeMargin}mm)
                </span>
              </div>
            )}

            {/* Panel Name Badges (Inside Flap, Front Cover, Back Cover, etc.) */}
            {pageSetup.showFoldGuides && panelLabels.map((name, i) => {
              const centerPct = ((i + 0.5) / panelCount) * 100;
              return (
                <div
                  key={name}
                  className="pro-panel-name-badge"
                  style={{ left: `${centerPct}%` }}
                >
                  {name}
                </div>
              );
            })}

            {/* Dynamic Fold Guides */}
            {pageSetup.showFoldGuides && folds.map((pos, i) => (
              <div
                key={i}
                className="pro-fold-line"
                style={{ left: `${pos * 100}%` }}
              >
                <span className="pro-fold-badge">
                  Fold {i + 1}
                </span>
              </div>
            ))}

            {/* Alignment Grid Overlay */}
            {pageSetup.showGrid && (
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id={`grid-${pageIndex}`} width={pageSetup.gridSize} height={pageSetup.gridSize} patternUnits="userSpaceOnUse">
                    <path d={`M ${pageSetup.gridSize} 0 L 0 0 0 ${pageSetup.gridSize}`} fill="none" stroke="var(--canvas-grid-line)" strokeWidth="0.7" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#grid-${pageIndex})`} />
              </svg>
            )}

            {/* Render Layer Elements */}
            {sheetElements.map((el) => (
              <CanvasElement key={el.id} element={el} />
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <main
      className="pro-canvas-container"
      onClick={handleCanvasClick}
      data-canvas="true"
      role="region"
      aria-label="Brochure canvas workspace"
    >
      {/* 1. Precision Canvas Rulers */}
      {pageSetup.showRulers && (
        <>
          {/* Top Horizontal Ruler */}
          <div className="pro-ruler-top" aria-hidden="true">
            {Array.from({ length: Math.ceil((pageSizePx.width * scale) / 50) + 1 }, (_, i) => (
              <div key={i} className="flex-shrink-0" style={{ width: 50 * scale }}>
                <span className="pro-ruler-num ml-1">{Math.round((i * 50) / scale)}</span>
                <div className="w-px h-1.5 bg-gray-400 dark:bg-gray-600 opacity-60" />
              </div>
            ))}
          </div>

          {/* Left Vertical Ruler */}
          <div className="pro-ruler-left" aria-hidden="true">
            {Array.from({ length: Math.ceil((pageSizePx.height * scale) / 50) + 1 }, (_, i) => (
              <div key={i} className="flex-shrink-0 flex items-start" style={{ height: 50 * scale }}>
                <span className="pro-ruler-num origin-top-left -rotate-90 translate-y-3 whitespace-nowrap">
                  {Math.round((i * 50) / scale)}
                </span>
                <div className="h-px w-1.5 bg-gray-400 dark:bg-gray-600 opacity-60 self-end" />
              </div>
            ))}
          </div>
        </>
      )}

      {/* 2. Floating Viewport Switcher Pill (Both Spreads | Front Only | Back Only) */}
      {isMultiPage && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40">
          <div className="pro-view-switcher">
            <button
              type="button"
              className={viewMode === 'both' ? 'active' : ''}
              onClick={() => updatePageSetup({ viewMode: 'both' })}
              title="View both Front and Back spreads simultaneously"
            >
              Both Sides (Spread View)
            </button>
            <button
              type="button"
              className={viewMode === 'front' ? 'active' : ''}
              onClick={() => updatePageSetup({ viewMode: 'front', activeSide: 'front' })}
              title="Focus on Front Side (Outside)"
            >
              Front Side
            </button>
            <button
              type="button"
              className={viewMode === 'back' ? 'active' : ''}
              onClick={() => updatePageSetup({ viewMode: 'back', activeSide: 'back' })}
              title="Focus on Back Side (Inside)"
            >
              Back Side
            </button>
          </div>
        </div>
      )}

      {/* 3. Multi-Sheet Canvas Workspace Stack */}
      <div className="pro-canvas-stack">
        {/* Page 1: Outside / Front Spread (Always mounted so export can capture it) */}
        <div
          className="pro-page-container"
          style={{ display: (!isMultiPage || viewMode === 'both' || viewMode === 'front') ? 'block' : 'none' }}
        >
          {renderSheet({
            pageIndex: 0,
            title: isMultiPage ? 'Outside Spread' : 'Main Page',
            subtitle: isMultiPage ? panelLabelsFront.join(' • ') : 'Full Document',
            badge: isMultiPage ? 'Page 1 — Outside' : 'Page 1',
            panelLabels: panelLabelsFront,
            sheetElements: elementsPage0,
            ref: canvasRef0,
            id: 'brochure-canvas',
            isActive: pageSetup.activeSide === 'front',
            onActivate: () => updatePageSetup({ activeSide: 'front' }),
          })}
        </div>

        {/* Spread Divider when both sides are shown */}
        {isMultiPage && viewMode === 'both' && (
          <div className="pro-spread-divider flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500 font-semibold select-none">
            <div className="w-16 h-px bg-gray-300 dark:bg-gray-700" />
            <div className="flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-[#181a20] border border-gray-200 dark:border-[#282c37] rounded-full shadow-xs">
              <ArrowDownUp size={12} className="text-blue-500" />
              <span>Flip Sheet • Reverse Side</span>
            </div>
            <div className="w-16 h-px bg-gray-300 dark:bg-gray-700" />
          </div>
        )}

        {/* Page 2: Inside / Back Spread (Always mounted so export can capture it) */}
        {isMultiPage && (
          <div
            className="pro-page-container"
            style={{ display: (viewMode === 'both' || viewMode === 'back') ? 'block' : 'none' }}
          >
            {renderSheet({
              pageIndex: 1,
              title: 'Inside Spread',
              subtitle: panelLabelsBack.join(' • '),
              badge: 'Page 2 — Inside',
              panelLabels: panelLabelsBack,
              sheetElements: elementsPage1,
              ref: canvasRef1,
              id: 'brochure-canvas-1',
              isActive: pageSetup.activeSide === 'back',
              onActivate: () => updatePageSetup({ activeSide: 'back' }),
            })}
          </div>
        )}
      </div>
    </main>
  );
};
