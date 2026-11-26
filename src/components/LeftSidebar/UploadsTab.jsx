import React, { useRef, useState } from 'react';
import { useStore } from '../../store/useStore';
import { createDefaultElement } from '../../types';
import { Upload } from 'lucide-react';

export const UploadsTab = () => {
  const { addElement, project, updatePageSetup } = useStore();
  const inputRef = useRef(null);
  const [uploads, setUploads] = useState([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const processFiles = (files) => {
    if (!files) return;
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result;
        setUploads((prev) => [dataUrl, ...prev]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleUploadChange = (e) => {
    processFiles(e.target.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDraggingOver(false);
    processFiles(e.dataTransfer.files);
  };

  const handleAddToCanvas = (src) => {
    const targetPage = project.pageSetup.activeSide === 'back' ? 1 : 0;
    addElement(createDefaultElement('image', { src, width: 280, height: 180, pageIndex: targetPage }));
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
      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all text-center ${
          isDraggingOver
            ? 'border-blue-500 bg-blue-50/20'
            : 'border-gray-200 dark:border-[#282c37] hover:border-blue-500 bg-white dark:bg-[#181a20]'
        }`}
      >
        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-blue-500">
          <Upload size={18} strokeWidth={2} />
        </div>
        <div>
          <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 block">Click or drag images here</span>
          <span className="text-[10px] text-gray-400">Supports PNG, JPG, SVG, WebP (up to 10MB)</span>
        </div>
      </div>
      <input ref={inputRef} type="file" multiple accept="image/*" className="hidden" onChange={handleUploadChange} />

      {/* Asset Grid */}
      {uploads.length > 0 ? (
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
              Uploaded Assets ({uploads.length})
            </h4>
            <button
              type="button"
              onClick={() => setUploads([])}
              className="text-[10px] text-red-500 hover:underline"
            >
              Clear all
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {uploads.map((src, i) => (
              <div
                key={i}
                className="relative group rounded-lg overflow-hidden border border-gray-200 dark:border-[#282c37] aspect-video bg-gray-100 dark:bg-[#232630] cursor-pointer shadow-xs"
                onClick={() => handleAddToCanvas(src)}
              >
                <img src={src} alt="Uploaded graphic" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[10px] font-semibold text-white bg-blue-600 px-2 py-0.5 rounded-full shadow-sm">
                    Insert
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-6 border border-dashed border-gray-200 dark:border-[#282c37] rounded-lg text-gray-400">
          <span className="text-xs">No media uploaded yet.</span>
        </div>
      )}
    </div>
  );
};
