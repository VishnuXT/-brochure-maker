import React from 'react';
import { useStore } from '../../store/useStore';

export const TableElement = ({ element }) => {
  const { updateElement } = useStore();
  const data = element.tableData;
  if (!data) return null;

  const updateCell = (r, c, value) => {
    const cells = data.cells.map((row) => [...row]);
    cells[r][c] = value;
    updateElement(element.id, { tableData: { ...data, cells } });
  };

  return (
    <table className="w-full h-full border-collapse text-xs select-text" style={{ color: element.textStyle?.color || '#374151' }}>
      <tbody>
        {data.cells.map((row, r) => (
          <tr key={r}>
            {row.map((cell, c) => (
              <td
                key={c}
                className={`border border-gray-300 dark:border-gray-600 px-2 py-1 ${
                  r === 0 && data.headerRow ? 'font-bold bg-gray-100 dark:bg-gray-700' : 'bg-white/90 dark:bg-gray-800/90'
                }`}
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => updateCell(r, c, e.currentTarget.textContent || '')}
                onMouseDown={(e) => e.stopPropagation()}
              >
                {cell || `R${r+1}C${c+1}`}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
