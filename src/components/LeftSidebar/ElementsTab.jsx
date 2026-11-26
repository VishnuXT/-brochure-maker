import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { createDefaultElement } from '../../types';
import {
  Type, Image, Square, Circle, Triangle, Star, ArrowRight, Minus,
  MousePointer, QrCode, Phone, Table, GripHorizontal, Zap, Search, X,
} from 'lucide-react';

const elementOptions = [
  { type: 'text', label: 'Heading', category: 'Text', icon: Type },
  { type: 'text', label: 'Paragraph', category: 'Text', icon: Type },
  { type: 'image', label: 'Image Container', category: 'Media', icon: Image },
  { type: 'shape', label: 'Rectangle', category: 'Shapes', icon: Square, variant: 'rectangle' },
  { type: 'shape', label: 'Circle', category: 'Shapes', icon: Circle, variant: 'circle' },
  { type: 'shape', label: 'Triangle', category: 'Shapes', icon: Triangle, variant: 'triangle' },
  { type: 'shape', label: 'Star', category: 'Shapes', icon: Star, variant: 'star' },
  { type: 'shape', label: 'Line', category: 'Shapes', icon: Minus, variant: 'line' },
  { type: 'shape', label: 'Arrow', category: 'Shapes', icon: ArrowRight, variant: 'arrow' },
  { type: 'icon', label: 'Lucide Icon', category: 'Graphics', icon: Zap },
  { type: 'button', label: 'CTA Button', category: 'Interactive', icon: MousePointer },
  { type: 'qrcode', label: 'QR Code', category: 'Interactive', icon: QrCode },
  { type: 'contact', label: 'Contact Card', category: 'Blocks', icon: Phone },
  { type: 'table', label: 'Data Table', category: 'Blocks', icon: Table },
  { type: 'divider', label: 'Divider', category: 'Shapes', icon: GripHorizontal },
];

export const ElementsTab = () => {
  const { addElement, project, updatePageSetup } = useStore();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  const categories = ['All', 'Text', 'Shapes', 'Media', 'Graphics', 'Interactive', 'Blocks'];

  const filtered = elementOptions.filter((opt) => {
    const matchesSearch = opt.label.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCat === 'All' || opt.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  const handleAdd = (opt) => {
    const targetPage = project.pageSetup.activeSide === 'back' ? 1 : 0;
    const overrides = { pageIndex: targetPage };
    if (opt.variant) overrides.shapeVariant = opt.variant;
    if (opt.label === 'Heading') {
      overrides.content = 'Engaging Heading';
      overrides.textStyle = {
        fontFamily: 'Inter', fontSize: 26, fontWeight: 700, fontStyle: 'normal',
        textDecoration: 'none', textAlign: 'left', lineHeight: 1.25, letterSpacing: -0.5,
        color: project.palette.text || '#1f2937',
      };
      overrides.width = 260; overrides.height = 45;
    } else if (opt.label === 'Paragraph') {
      overrides.content = 'Provide details about your products or services here. Keep it concise, engaging, and easy to scan for the reader.';
      overrides.textStyle = {
        fontFamily: 'Inter', fontSize: 13, fontWeight: 400, fontStyle: 'normal',
        textDecoration: 'none', textAlign: 'left', lineHeight: 1.6, letterSpacing: 0,
        color: '#4b5563',
      };
      overrides.width = 280; overrides.height = 75;
    }
    addElement(createDefaultElement(opt.type, overrides));
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Active Working Page Segmented Switcher */}
      {project.pageSetup.layout !== 'single' && (
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between px-0.5">
            <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400">Target Page</span>
            <span className="text-[10px] font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-1.5 py-0.5 rounded">
              {project.pageSetup.activeSide === 'front' ? 'Front Side (P1)' : 'Back Side (P2)'}
            </span>
          </div>
          <div className="bg-gray-100 dark:bg-[#1f222a] p-1 rounded-lg flex items-center gap-1 border border-gray-200/80 dark:border-[#282c37]">
            <button
              type="button"
              onClick={() => updatePageSetup({ activeSide: 'front' })}
              className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                project.pageSetup.activeSide === 'front'
                  ? 'bg-white dark:bg-[#282c37] text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${project.pageSetup.activeSide === 'front' ? 'bg-blue-500' : 'bg-transparent'}`} />
              <span>Page 1 (Front)</span>
            </button>
            <button
              type="button"
              onClick={() => updatePageSetup({ activeSide: 'back' })}
              className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                project.pageSetup.activeSide === 'back'
                  ? 'bg-white dark:bg-[#282c37] text-blue-600 dark:text-blue-400 shadow-xs'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${project.pageSetup.activeSide === 'back' ? 'bg-blue-500' : 'bg-transparent'}`} />
              <span>Page 2 (Back)</span>
            </button>
          </div>
        </div>
      )}
      {/* Precision Search Box */}
      <div className="pro-search-box">
        <Search size={14} className="pro-search-icon" />
        <input
          type="text"
          placeholder="Search elements..."
          className="pro-search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            className="pro-search-clear"
            title="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Category Pills (Clean wrapping, no scrollbars) */}
      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`pro-filter-pill ${selectedCat === cat ? 'active' : ''}`}
          >
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* 2-Column Element Grid */}
      <div className="pro-card-grid">
        {filtered.map((opt, i) => {
          const Icon = opt.icon;
          return (
            <div
              key={i}
              onClick={() => handleAdd(opt)}
              className="pro-element-card"
              title={`Click to insert ${opt.label} on canvas`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(opt); }}
            >
              <div className="pro-element-icon-box">
                <Icon size={18} strokeWidth={1.8} />
              </div>
              <span className="pro-element-title">{opt.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
