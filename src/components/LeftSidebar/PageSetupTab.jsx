import React from 'react';
import { useStore } from '../../store/useStore';

export const PageSetupTab = () => {
  const { project, updatePageSetup } = useStore();
  const setup = project.pageSetup;

  const formats = ['A4', 'A5', 'Letter', 'DL', 'Custom'];
  const layouts = [
    { value: 'single', label: 'Single Page' },
    { value: 'bi-fold', label: 'Bi-Fold (4 panels)' },
    { value: 'tri-fold', label: 'Tri-Fold (6 panels)' },
    { value: 'z-fold', label: 'Z-Fold (6 panels)' },
    { value: 'gate-fold', label: 'Gate-Fold (6 panels)' },
  ];

  return (
    <div className="flex flex-col gap-5 text-xs pb-6">
      {/* 1. Format */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Page Format
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {formats.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => updatePageSetup({ format: f })}
              className={`btn text-xs h-8 font-semibold transition-all ${
                setup.format === f
                  ? 'btn-primary shadow-xs'
                  : 'bg-white dark:bg-[#1f222a] border-gray-200 dark:border-[#282c37] text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#252933]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Custom size inputs */}
      {setup.format === 'Custom' && (
        <div className="grid grid-cols-3 gap-2 p-3 rounded-lg bg-gray-50 dark:bg-[#181a20] border border-gray-200 dark:border-[#282c37]">
          <div>
            <label className="text-[10px] text-gray-500 font-medium block mb-1">Width</label>
            <input
              type="number"
              value={setup.customSize.width}
              onChange={(e) => updatePageSetup({ customSize: { ...setup.customSize, width: +e.target.value } })}
              className="input input-num h-7 text-xs"
            />
          </div>
          <div>
            <label className="text-[10px] text-gray-500 font-medium block mb-1">Height</label>
            <input
              type="number"
              value={setup.customSize.height}
              onChange={(e) => updatePageSetup({ customSize: { ...setup.customSize, height: +e.target.value } })}
              className="input input-num h-7 text-xs"
            />
          </div>
          <div>
            <label className="text-[10px] text-gray-500 font-medium block mb-1">Unit</label>
            <select
              value={setup.customSize.unit}
              onChange={(e) => updatePageSetup({ customSize: { ...setup.customSize, unit: e.target.value } })}
              className="input h-7 text-xs"
            >
              <option value="mm">mm</option>
              <option value="cm">cm</option>
              <option value="in">in</option>
              <option value="px">px</option>
            </select>
          </div>
        </div>
      )}

      {/* 2. Brochure Layout */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Brochure Layout
        </label>
        <select
          value={setup.layout}
          onChange={(e) => updatePageSetup({ layout: e.target.value })}
          className="input h-9 text-xs font-medium cursor-pointer"
        >
          {layouts.map((l) => (
            <option key={l.value} value={l.value}>{l.label}</option>
          ))}
        </select>
      </div>

      {/* 3. Orientation */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Orientation
        </label>
        <div className="grid grid-cols-2 gap-2">
          {['landscape', 'portrait'].map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => updatePageSetup({ orientation: o })}
              className={`btn text-xs h-8 font-semibold transition-all ${
                setup.orientation === o
                  ? 'btn-primary shadow-xs'
                  : 'bg-white dark:bg-[#1f222a] border-gray-200 dark:border-[#282c37] text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#252933]'
              }`}
            >
              {o.charAt(0).toUpperCase() + o.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Canvas View Mode & Sheet Side */}
      {setup.layout !== 'single' && (
        <>
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Screen View Mode
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'both', label: 'Both Sides' },
                { id: 'front', label: 'Front Only' },
                { id: 'back', label: 'Back Only' },
              ].map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => updatePageSetup({ viewMode: v.id, ...(v.id !== 'both' ? { activeSide: v.id } : {}) })}
                  className={`btn text-xs h-8 font-semibold transition-all ${
                    (setup.viewMode || 'both') === v.id
                      ? 'btn-primary shadow-xs'
                      : 'bg-white dark:bg-[#1f222a] border-gray-200 dark:border-[#282c37] text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#252933]'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Active Editing Side
              </label>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded">
                {setup.activeSide === 'front' ? 'Page 1 (Front)' : 'Page 2 (Back)'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['front', 'back'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => updatePageSetup({ activeSide: s })}
                  className={`btn text-xs h-8 font-semibold transition-all ${
                    setup.activeSide === s
                      ? 'btn-primary shadow-xs'
                      : 'bg-white dark:bg-[#1f222a] border-gray-200 dark:border-[#282c37] text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#252933]'
                  }`}
                >
                  {s === 'front' ? 'Page 1 (Front)' : 'Page 2 (Back)'}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* 5. Bleed & Safe Margin */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Print Margins & Bleed
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-white dark:bg-[#1f222a] p-2.5 rounded-lg border border-gray-200 dark:border-[#282c37]">
            <label className="text-[11px] text-gray-500 dark:text-gray-400 font-medium block mb-1.5">Bleed (mm)</label>
            <input
              type="number"
              value={setup.bleed}
              min={0}
              max={25}
              onChange={(e) => updatePageSetup({ bleed: +e.target.value })}
              className="input input-num h-8"
            />
          </div>
          <div className="bg-white dark:bg-[#1f222a] p-2.5 rounded-lg border border-gray-200 dark:border-[#282c37]">
            <label className="text-[11px] text-gray-500 dark:text-gray-400 font-medium block mb-1.5">Safe Margin (mm)</label>
            <input
              type="number"
              value={setup.safeMargin}
              min={0}
              max={50}
              onChange={(e) => updatePageSetup({ safeMargin: +e.target.value })}
              className="input input-num h-8"
            />
          </div>
        </div>
      </div>

      {/* 6. Guide Toggles */}
      <div className="flex flex-col gap-2.5 pt-3 border-t border-gray-200 dark:border-[#282c37]">
        <label className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          View & Guides
        </label>
        <div className="flex flex-col gap-1">
          {[
            { key: 'showFoldGuides', label: 'Show Fold Lines' },
            { key: 'showBleed', label: 'Show Bleed Boundary' },
            { key: 'showSafeMargin', label: 'Show Safe Margins' },
            { key: 'showGrid', label: 'Show Alignment Grid' },
            { key: 'showRulers', label: 'Show Canvas Rulers' },
            { key: 'snapToGrid', label: 'Snap to Grid' },
          ].map(({ key, label }) => (
            <div
              key={key}
              onClick={() => updatePageSetup({ [key]: !setup[key] })}
              className="flex items-center justify-between py-2 px-2.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#1f222a] rounded-lg select-none transition-colors border border-transparent hover:border-gray-200/50 dark:hover:border-[#282c37]"
            >
              <span className="text-gray-700 dark:text-gray-300 font-medium text-xs">{label}</span>
              <button
                type="button"
                role="switch"
                aria-checked={setup[key]}
                onClick={(e) => {
                  e.stopPropagation();
                  updatePageSetup({ [key]: !setup[key] });
                }}
                className={`pro-switch ${setup[key] ? 'active' : ''}`}
              >
                <span className="pro-switch-thumb" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
