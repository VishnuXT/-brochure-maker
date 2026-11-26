import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import {
  Eye, EyeOff, Lock, Unlock, ChevronUp, ChevronDown,
  Trash2, Copy, Type, Image, Square, Zap, MousePointer, QrCode, Phone, Table, Minus,
} from 'lucide-react';

export const LayersTab = () => {
  const {
    project, selectedIds, setSelectedIds, updateElement,
    reorderElement, removeElements, duplicateElements, updatePageSetup,
  } = useStore();
  const [editingId, setEditingId] = useState(null);
  const [sideFilter, setSideFilter] = useState('all');

  const isMultiPage = project.pageSetup.layout !== 'single';
  const allLayers = [...project.elements].reverse();
  const layers = allLayers.filter((el) => {
    if (sideFilter === 'all') return true;
    if (sideFilter === 'front') return (el.pageIndex ?? 0) === 0;
    if (sideFilter === 'back') return el.pageIndex === 1;
    return true;
  });

  const getElementIcon = (type) => {
    switch (type) {
      case 'text': return Type;
      case 'image': return Image;
      case 'shape': return Square;
      case 'icon': return Zap;
      case 'button': return MousePointer;
      case 'qrcode': return QrCode;
      case 'contact': return Phone;
      case 'table': return Table;
      case 'divider': return Minus;
      default: return Square;
    }
  };

  return (
    <div className="space-y-2">
      {/* Side Filter Bar */}
      {isMultiPage && (
        <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-[#181a20] rounded-lg text-xs">
          {[
            { id: 'all', label: `All (${allLayers.length})` },
            { id: 'front', label: `Front (${allLayers.filter((e) => (e.pageIndex ?? 0) === 0).length})` },
            { id: 'back', label: `Back (${allLayers.filter((e) => e.pageIndex === 1).length})` },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSideFilter(f.id)}
              className={`flex-1 py-1 rounded text-[11px] font-semibold transition-colors ${
                sideFilter === f.id
                  ? 'bg-white dark:bg-[#232630] text-blue-600 dark:text-blue-300 shadow-xs'
                  : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-1">
        {layers.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p className="text-xs font-medium">No elements found.</p>
            <p className="text-[11px] text-gray-400 mt-1">Add items from the Elements tab.</p>
          </div>
        ) : (
          layers.map((el) => {
            const isSelected = selectedIds.includes(el.id);
            const Icon = getElementIcon(el.type);
            return (
              <div
                key={el.id}
                onClick={() => {
                  setSelectedIds([el.id]);
                  updatePageSetup({ activeSide: el.pageIndex === 1 ? 'back' : 'front' });
                }}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md cursor-pointer text-xs transition-colors border ${
                  isSelected
                    ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-400 dark:border-blue-700 text-blue-900 dark:text-blue-200 font-medium'
                    : 'hover:bg-gray-100 dark:hover:bg-[#232630] border-transparent text-gray-700 dark:text-gray-300'
                }`}
              >
                {/* Type Icon */}
                <Icon size={14} className="text-gray-400 flex-shrink-0" strokeWidth={1.8} />

                {/* Page Pill */}
                {isMultiPage && (
                  <span className={`text-[9px] font-bold px-1 py-0.2 rounded shrink-0 ${
                    el.pageIndex === 1
                      ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300'
                      : 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300'
                  }`}>
                    {el.pageIndex === 1 ? 'P2' : 'P1'}
                  </span>
                )}

              {/* Name / Inline Rename */}
              {editingId === el.id ? (
                <input
                  autoFocus
                  className="flex-1 bg-white dark:bg-[#181a20] border border-blue-500 rounded px-1.5 py-0.5 outline-none text-xs"
                  defaultValue={el.name}
                  onBlur={(e) => { updateElement(el.id, { name: e.target.value }); setEditingId(null); }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      updateElement(el.id, { name: e.target.value });
                      setEditingId(null);
                    }
                    if (e.key === 'Escape') setEditingId(null);
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <span
                  className="flex-1 truncate select-none text-[12px]"
                  onDoubleClick={(e) => { e.stopPropagation(); setEditingId(el.id); }}
                  title="Double-click to rename layer"
                >
                  {el.name}
                </span>
              )}

              {/* Actions */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); updateElement(el.id, { visible: !el.visible }); }}
                  className="p-1 hover:text-blue-500 text-gray-400 rounded"
                  title={el.visible ? 'Hide' : 'Show'}
                >
                  {el.visible ? <Eye size={13} /> : <EyeOff size={13} className="text-gray-500" />}
                </button>

                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); updateElement(el.id, { locked: !el.locked }); }}
                  className="p-1 hover:text-blue-500 text-gray-400 rounded"
                  title={el.locked ? 'Unlock' : 'Lock'}
                >
                  {el.locked ? <Lock size={13} className="text-amber-500" /> : <Unlock size={13} />}
                </button>

                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); reorderElement(el.id, 'up'); }}
                  className="p-1 hover:text-blue-500 text-gray-400 rounded"
                  title="Move forward"
                >
                  <ChevronUp size={13} />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); reorderElement(el.id, 'down'); }}
                  className="p-1 hover:text-blue-500 text-gray-400 rounded"
                  title="Move backward"
                >
                  <ChevronDown size={13} />
                </button>

                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); duplicateElements([el.id]); }}
                  className="p-1 hover:text-blue-500 text-gray-400 rounded"
                  title="Duplicate"
                >
                  <Copy size={13} />
                </button>

                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeElements([el.id]); }}
                  className="p-1 hover:text-red-500 text-gray-400 rounded"
                  title="Delete"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          );
        })
      )}
      </div>
    </div>
  );
};
