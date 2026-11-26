import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { HexColorPicker } from 'react-colorful';
import {
  Trash2, Copy, Lock, Unlock, MoveUp, MoveDown,
  ArrowUpToLine, ArrowDownToLine,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Bold, Italic, Underline, Strikethrough,
  ChevronLeft, ChevronRight,
} from 'lucide-react';

export const RightSidebar = () => {
  const {
    project, selectedIds, updateElement, removeElements,
    duplicateElements, reorderElement, moveElementToPage,
    rightPanelWidth,
    isRightCollapsed, setIsRightCollapsed,
  } = useStore();

  const selected = project.elements.filter((el) => selectedIds.includes(el.id));
  const el = selected.length === 1 ? selected[0] : null;

  const countFront = project.elements.filter((e) => (e.pageIndex ?? 0) === 0).length;
  const countBack = project.elements.filter((e) => e.pageIndex === 1).length;

  // Floating trigger when collapsed
  if (isRightCollapsed) {
    return (
      <button
        type="button"
        onClick={() => setIsRightCollapsed(false)}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white dark:bg-[#181a20] border-l border-y border-gray-200 dark:border-[#282c37] rounded-l-md p-1.5 shadow-md hover:bg-gray-50 dark:hover:bg-[#232630] z-30 flex items-center text-gray-500 hover:text-blue-600 transition-colors"
        title="Expand Document Inspector"
      >
        <ChevronLeft size={15} />
      </button>
    );
  }

  if (!el) {
    return (
      <aside
        className="pro-properties-panel"
        style={{ width: `${rightPanelWidth}px` }}
        aria-label="Properties inspector"
      >
        <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-[#282c37] mb-4">
          <h3 className="pro-prop-heading m-0">Document Inspector</h3>
          <button
            type="button"
            onClick={() => setIsRightCollapsed(true)}
            className="btn btn-ghost btn-icon-only w-7 h-7 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            title="Collapse Inspector (give more space to canvas)"
          >
            <ChevronRight size={15} />
          </button>
        </div>

        <div className="text-center py-6 px-3 bg-gray-50 dark:bg-[#181a20] border border-gray-200 dark:border-[#282c37] rounded-xl mb-4">
          <p className="text-xs font-bold text-gray-800 dark:text-gray-200">No element selected</p>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">Select any element on canvas to adjust its properties.</p>
        </div>

        {/* Global Brand Palette */}
        <div className="pro-prop-section">
          <h4 className="pro-prop-heading">Brand Palette</h4>
          <div className="grid grid-cols-5 gap-2">
            {Object.entries(project.palette).filter(([k]) => k !== 'custom').map(([key, color]) => (
              <div key={key} className="flex flex-col items-center gap-1.5">
                <div
                  className="w-8 h-8 rounded-md border border-gray-300 dark:border-gray-600 cursor-pointer shadow-xs hover:scale-105 transition-transform"
                  style={{ backgroundColor: color }}
                  title={`${key}: ${color}`}
                />
                <span className="text-[9px] text-gray-500 dark:text-gray-400 uppercase font-semibold">{key.slice(0, 3)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Document Geometry Overview */}
        <div className="pro-prop-section">
          <h4 className="pro-prop-heading">Document Specs</h4>
          <div className="space-y-1.5 text-xs text-gray-600 dark:text-gray-400">
            <div className="flex justify-between py-1.5 border-b border-gray-200 dark:border-[#232630]">
              <span className="text-gray-600 dark:text-gray-400">Format</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">{project.pageSetup.format}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-gray-200 dark:border-[#232630]">
              <span className="text-gray-600 dark:text-gray-400">Layout</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100 capitalize">{project.pageSetup.layout}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-gray-200 dark:border-[#232630]">
              <span className="text-gray-600 dark:text-gray-400">Orientation</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100 capitalize">{project.pageSetup.orientation}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-gray-200 dark:border-[#232630]">
              <span className="text-gray-600 dark:text-gray-400">Front (P1)</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">{countFront} elements</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-gray-600 dark:text-gray-400">Back (P2)</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">{countBack} elements</span>
            </div>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside
      className="pro-properties-panel"
      style={{ width: `${rightPanelWidth}px` }}
      aria-label="Element properties inspector"
    >
      {/* 1. Header with Element Type, Lock, Duplicate, Delete */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-[#282c37]">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-bold text-gray-900 dark:text-white capitalize">{el.type}</span>
          <button
            type="button"
            onClick={() => moveElementToPage(el.id, (el.pageIndex === 1 ? 0 : 1))}
            className="text-[10px] bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 px-1.5 py-0.5 rounded font-semibold hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors"
            title="Click to move this element to the other side of the brochure"
          >
            {el.pageIndex === 1 ? 'Page 2 (Back)' : 'Page 1 (Front)'} ⇄
          </button>
        </div>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => updateElement(el.id, { locked: !el.locked })}
            title={el.locked ? 'Unlock element' : 'Lock element'}
            className="btn btn-ghost btn-icon-only w-7 h-7"
          >
            {el.locked ? <Lock size={13} className="text-amber-500" /> : <Unlock size={13} />}
          </button>
          <button
            type="button"
            onClick={() => duplicateElements([el.id])}
            title="Duplicate (Ctrl+D)"
            className="btn btn-ghost btn-icon-only w-7 h-7"
          >
            <Copy size={13} />
          </button>
          <button
            type="button"
            onClick={() => removeElements([el.id])}
            title="Delete (Del)"
            className="btn btn-ghost btn-icon-only w-7 h-7 hover:text-red-500"
          >
            <Trash2 size={13} />
          </button>
          <button
            type="button"
            onClick={() => setIsRightCollapsed(true)}
            title="Collapse Inspector"
            className="btn btn-ghost btn-icon-only w-7 h-7 ml-0.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* 2. Position & Dimensions */}
      <Section title="Transform & Layout">
        <div className="grid grid-cols-2 gap-2">
          <PropNumInput label="X Pos" value={el.x} onChange={(v) => updateElement(el.id, { x: v })} />
          <PropNumInput label="Y Pos" value={el.y} onChange={(v) => updateElement(el.id, { y: v })} />
          <PropNumInput label="Width" value={el.width} onChange={(v) => updateElement(el.id, { width: v })} min={10} />
          <PropNumInput label="Height" value={el.height} onChange={(v) => updateElement(el.id, { height: v })} min={10} />
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <PropNumInput label="Rotation" value={el.rotation} onChange={(v) => updateElement(el.id, { rotation: v })} suffix="°" />
          <PropNumInput label="Opacity" value={Math.round(el.opacity * 100)} onChange={(v) => updateElement(el.id, { opacity: v / 100 })} min={0} max={100} suffix="%" />
        </div>
      </Section>

      {/* 3. Layer Stacking Order */}
      <Section title="Layer Stacking">
        <div className="grid grid-cols-4 gap-1">
          <button
            type="button"
            onClick={() => reorderElement(el.id, 'top')}
            className="btn btn-ghost text-xs h-7"
            title="Bring to front"
          >
            <ArrowUpToLine size={13} />
          </button>
          <button
            type="button"
            onClick={() => reorderElement(el.id, 'up')}
            className="btn btn-ghost text-xs h-7"
            title="Move forward"
          >
            <MoveUp size={13} />
          </button>
          <button
            type="button"
            onClick={() => reorderElement(el.id, 'down')}
            className="btn btn-ghost text-xs h-7"
            title="Move backward"
          >
            <MoveDown size={13} />
          </button>
          <button
            type="button"
            onClick={() => reorderElement(el.id, 'bottom')}
            className="btn btn-ghost text-xs h-7"
            title="Send to back"
          >
            <ArrowDownToLine size={13} />
          </button>
        </div>
      </Section>

      {/* 4. Color / Fill */}
      {el.type !== 'image' && (
        <Section title="Fill Color">
          <ColorPickerInput color={el.fill} onChange={(c) => updateElement(el.id, { fill: c })} />
        </Section>
      )}

      {/* 5. Typography Engine (Text Elements) */}
      {el.textStyle && (
        <Section title="Typography">
          <div className="space-y-2.5">
            <div>
              <label className="pro-prop-label">Font Family</label>
              <select
                value={el.textStyle.fontFamily}
                onChange={(e) => updateElement(el.id, { textStyle: { ...el.textStyle, fontFamily: e.target.value } })}
                className="input"
              >
                {['Inter', 'Arial', 'Georgia', 'Courier New', 'Verdana', 'Trebuchet MS', 'Palatino', 'Garamond', 'Impact'].map((f) => (
                  <option key={f} value={f} style={{ fontFamily: f }}>{f}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <PropNumInput
                label="Size (px)"
                value={el.textStyle.fontSize}
                onChange={(v) => updateElement(el.id, { textStyle: { ...el.textStyle, fontSize: v } })}
                min={6}
                max={200}
              />
              <div>
                <label className="pro-prop-label">Weight</label>
                <select
                  value={el.textStyle.fontWeight}
                  onChange={(e) => updateElement(el.id, { textStyle: { ...el.textStyle, fontWeight: +e.target.value } })}
                  className="input"
                >
                  <option value={300}>Light (300)</option>
                  <option value={400}>Regular (400)</option>
                  <option value={500}>Medium (500)</option>
                  <option value={600}>SemiBold (600)</option>
                  <option value={700}>Bold (700)</option>
                  <option value={800}>ExtraBold (800)</option>
                  <option value={900}>Black (900)</option>
                </select>
              </div>
            </div>

            {/* Formatting Toggles */}
            <div>
              <label className="pro-prop-label">Style & Alignment</label>
              <div className="flex gap-1 mb-1">
                <button
                  type="button"
                  onClick={() => updateElement(el.id, { textStyle: { ...el.textStyle, fontWeight: el.textStyle.fontWeight >= 600 ? 400 : 700 } })}
                  className={`btn btn-ghost flex-1 h-7 ${el.textStyle.fontWeight >= 600 ? 'active' : ''}`}
                  title="Bold"
                >
                  <Bold size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => updateElement(el.id, { textStyle: { ...el.textStyle, fontStyle: el.textStyle.fontStyle === 'italic' ? 'normal' : 'italic' } })}
                  className={`btn btn-ghost flex-1 h-7 ${el.textStyle.fontStyle === 'italic' ? 'active' : ''}`}
                  title="Italic"
                >
                  <Italic size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => updateElement(el.id, { textStyle: { ...el.textStyle, textDecoration: el.textStyle.textDecoration === 'underline' ? 'none' : 'underline' } })}
                  className={`btn btn-ghost flex-1 h-7 ${el.textStyle.textDecoration === 'underline' ? 'active' : ''}`}
                  title="Underline"
                >
                  <Underline size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => updateElement(el.id, { textStyle: { ...el.textStyle, textDecoration: el.textStyle.textDecoration === 'line-through' ? 'none' : 'line-through' } })}
                  className={`btn btn-ghost flex-1 h-7 ${el.textStyle.textDecoration === 'line-through' ? 'active' : ''}`}
                  title="Strikethrough"
                >
                  <Strikethrough size={13} />
                </button>
              </div>

              {/* Alignments */}
              <div className="flex gap-1">
                {['left', 'center', 'right', 'justify'].map((a) => {
                  const icons = { left: AlignLeft, center: AlignCenter, right: AlignRight, justify: AlignJustify };
                  const Icon = icons[a];
                  return (
                    <button
                      key={a}
                      type="button"
                      onClick={() => updateElement(el.id, { textStyle: { ...el.textStyle, textAlign: a } })}
                      className={`btn btn-ghost flex-1 h-7 ${el.textStyle.textAlign === a ? 'active' : ''}`}
                      title={`Align ${a}`}
                    >
                      <Icon size={13} />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <PropNumInput
                label="Line Height"
                value={el.textStyle.lineHeight}
                onChange={(v) => updateElement(el.id, { textStyle: { ...el.textStyle, lineHeight: v } })}
                min={0.5}
                max={4}
                step={0.1}
              />
              <PropNumInput
                label="Spacing"
                value={el.textStyle.letterSpacing}
                onChange={(v) => updateElement(el.id, { textStyle: { ...el.textStyle, letterSpacing: v } })}
                min={-3}
                max={15}
                step={0.5}
              />
            </div>

            <div>
              <label className="pro-prop-label">Text Color</label>
              <ColorPickerInput color={el.textStyle.color} onChange={(c) => updateElement(el.id, { textStyle: { ...el.textStyle, color: c } })} />
            </div>
          </div>
        </Section>
      )}

      {/* 6. Image Adjustments & Filters */}
      {el.type === 'image' && el.imageFilters && (
        <Section title="Image Filters">
          <div className="space-y-2">
            <PropSliderInput label="Brightness" value={el.imageFilters.brightness} onChange={(v) => updateElement(el.id, { imageFilters: { ...el.imageFilters, brightness: v } })} min={0} max={200} />
            <PropSliderInput label="Contrast" value={el.imageFilters.contrast} onChange={(v) => updateElement(el.id, { imageFilters: { ...el.imageFilters, contrast: v } })} min={0} max={200} />
            <PropSliderInput label="Blur" value={el.imageFilters.blur} onChange={(v) => updateElement(el.id, { imageFilters: { ...el.imageFilters, blur: v } })} min={0} max={20} />
            <PropSliderInput label="Grayscale" value={el.imageFilters.grayscale} onChange={(v) => updateElement(el.id, { imageFilters: { ...el.imageFilters, grayscale: v } })} min={0} max={100} />
          </div>
        </Section>
      )}

      {/* 7. Border & Corner Radius */}
      <Section title="Stroke & Border">
        <label className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300 mb-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={el.border.enabled}
            onChange={(e) => updateElement(el.id, { border: { ...el.border, enabled: e.target.checked } })}
            className="rounded accent-blue-600"
          />
          <span className="font-medium">Enable Border</span>
        </label>
        {el.border.enabled && (
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <PropNumInput label="Width (px)" value={el.border.width} onChange={(v) => updateElement(el.id, { border: { ...el.border, width: v } })} min={0} max={20} />
              <PropNumInput label="Radius (px)" value={el.border.radius} onChange={(v) => updateElement(el.id, { border: { ...el.border, radius: v } })} min={0} max={120} />
            </div>
            <select
              value={el.border.style}
              onChange={(e) => updateElement(el.id, { border: { ...el.border, style: e.target.value } })}
              className="input"
            >
              <option value="solid">Solid Stroke</option>
              <option value="dashed">Dashed Stroke</option>
              <option value="dotted">Dotted Stroke</option>
            </select>
            <ColorPickerInput color={el.border.color} onChange={(c) => updateElement(el.id, { border: { ...el.border, color: c } })} />
          </div>
        )}
      </Section>

      {/* 8. Drop Shadow */}
      <Section title="Drop Shadow">
        <label className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300 mb-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={el.shadow.enabled}
            onChange={(e) => updateElement(el.id, { shadow: { ...el.shadow, enabled: e.target.checked } })}
            className="rounded accent-blue-600"
          />
          <span className="font-medium">Enable Shadow</span>
        </label>
        {el.shadow.enabled && (
          <div className="grid grid-cols-2 gap-2">
            <PropNumInput label="X Offset" value={el.shadow.x} onChange={(v) => updateElement(el.id, { shadow: { ...el.shadow, x: v } })} />
            <PropNumInput label="Y Offset" value={el.shadow.y} onChange={(v) => updateElement(el.id, { shadow: { ...el.shadow, y: v } })} />
            <PropNumInput label="Blur" value={el.shadow.blur} onChange={(v) => updateElement(el.id, { shadow: { ...el.shadow, blur: v } })} min={0} />
            <PropNumInput label="Spread" value={el.shadow.spread} onChange={(v) => updateElement(el.id, { shadow: { ...el.shadow, spread: v } })} />
          </div>
        )}
      </Section>

      {/* 9. Specialized Element Inputs */}
      {el.type === 'qrcode' && (
        <Section title="QR Code Target">
          <label className="pro-prop-label">Destination URL or Content</label>
          <input
            type="text"
            value={el.qrValue || ''}
            placeholder="https://yourwebsite.com"
            onChange={(e) => updateElement(el.id, { qrValue: e.target.value })}
            className="input"
          />
        </Section>
      )}

      {el.type === 'button' && el.buttonStyle && (
        <Section title="Button Setup">
          <div className="space-y-2">
            <div>
              <label className="pro-prop-label">Label Text</label>
              <input
                type="text"
                value={el.content || ''}
                placeholder="Button CTA"
                onChange={(e) => updateElement(el.id, { content: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <label className="pro-prop-label">Variant</label>
              <select
                value={el.buttonStyle.variant}
                onChange={(e) => updateElement(el.id, { buttonStyle: { ...el.buttonStyle, variant: e.target.value } })}
                className="input"
              >
                <option value="filled">Filled Background</option>
                <option value="outlined">Outlined Border</option>
                <option value="text">Flat Text</option>
              </select>
            </div>
          </div>
        </Section>
      )}

      {el.type === 'contact' && el.contactInfo && (
        <Section title="Contact Details">
          <div className="space-y-2">
            {['phone', 'email', 'address', 'website'].map((f) => (
              <div key={f}>
                <label className="pro-prop-label capitalize">{f}</label>
                <input
                  type="text"
                  value={el.contactInfo[f] || ''}
                  onChange={(e) => updateElement(el.id, { contactInfo: { ...el.contactInfo, [f]: e.target.value } })}
                  className="input"
                />
              </div>
            ))}
          </div>
        </Section>
      )}
    </aside>
  );
};

// ---- Supporting Subcomponents ----

const Section = ({ title, children }) => (
  <div className="pro-prop-section">
    <h4 className="pro-prop-heading">{title}</h4>
    {children}
  </div>
);

const PropNumInput = ({ label, value, onChange, min, max, step = 1, suffix }) => (
  <div>
    <label className="pro-prop-label">{label}</label>
    <div className="relative flex items-center">
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(+e.target.value)}
        className="input input-num pr-6"
      />
      {suffix && (
        <span className="absolute right-2 text-[10px] text-gray-400 pointer-events-none">{suffix}</span>
      )}
    </div>
  </div>
);

const PropSliderInput = ({ label, value, onChange, min, max }) => (
  <div>
    <div className="flex justify-between text-[11px] text-gray-400 mb-1">
      <span>{label}</span>
      <span className="font-mono text-gray-700 dark:text-gray-300">{value}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(+e.target.value)}
      className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
    />
  </div>
);

const ColorPickerInput = ({ color, onChange }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-md border border-gray-300 dark:border-gray-600 cursor-pointer flex-shrink-0 shadow-xs"
          style={{ backgroundColor: color }}
          onClick={() => setOpen(!open)}
          title="Click to pick color"
        />
        <input
          type="text"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="input font-mono text-xs"
        />
      </div>
      {open && (
        <div className="absolute z-50 mt-2 p-2.5 bg-white dark:bg-[#1f222a] border border-gray-200 dark:border-[#282c37] rounded-xl shadow-2xl">
          <HexColorPicker color={color} onChange={onChange} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="btn btn-ghost w-full mt-2 h-7 text-xs"
          >
            Close Picker
          </button>
        </div>
      )}
    </div>
  );
};
