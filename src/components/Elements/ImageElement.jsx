import React, { useRef } from 'react';
import { useStore } from '../../store/useStore';
import { ImagePlus } from 'lucide-react';

export const ImageElement = ({ element }) => {
  const { updateElement } = useStore();
  const inputRef = useRef(null);
  const filters = element.imageFilters;

  const filterStyle = filters
    ? `brightness(${filters.brightness}%) contrast(${filters.contrast}%) blur(${filters.blur}px) grayscale(${filters.grayscale}%) opacity(${filters.opacity}%)`
    : undefined;

  if (!element.src) {
    return (
      <div
        className="w-full h-full bg-gray-200 dark:bg-gray-700 flex flex-col items-center justify-center gap-2 cursor-pointer rounded border border-dashed border-gray-400"
        onDoubleClick={() => inputRef.current?.click()}
        style={{ borderRadius: element.border?.radius }}
      >
        <ImagePlus className="w-8 h-8 text-gray-400" />
        <span className="text-xs text-gray-500 font-medium">Double-click to add image</span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (ev) => {
                updateElement(element.id, { src: ev.target?.result });
              };
              reader.readAsDataURL(file);
            }
          }}
        />
      </div>
    );
  }

  return (
    <img
      src={element.src}
      alt={element.name}
      className="w-full h-full object-cover pointer-events-none"
      style={{ filter: filterStyle, borderRadius: element.border?.radius }}
      draggable={false}
    />
  );
};
