import React, { useRef, useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';

export const TextElement = ({ element }) => {
  const { updateElement, selectedIds } = useStore();
  const isSelected = selectedIds.includes(element.id);
  const [editing, setEditing] = useState(false);
  const editRef = useRef(null);

  const style = element.textStyle;

  useEffect(() => {
    if (editing && !isSelected) setEditing(false);
  }, [isSelected, editing]);

  useEffect(() => {
    if (editing && editRef.current) {
      editRef.current.focus();
      const range = document.createRange();
      range.selectNodeContents(editRef.current);
      range.collapse(false);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
  }, [editing]);

  if (!style) return null;

  const textStyles = {
    fontFamily: `"${style.fontFamily}", sans-serif`,
    fontSize: `${style.fontSize}px`,
    fontWeight: style.fontWeight,
    fontStyle: style.fontStyle,
    textDecoration: style.textDecoration,
    textAlign: style.textAlign,
    lineHeight: style.lineHeight,
    letterSpacing: `${style.letterSpacing}px`,
    color: style.color,
    width: '100%',
    height: '100%',
    outline: 'none',
    wordBreak: 'break-word',
    whiteSpace: 'pre-wrap',
    padding: '4px',
  };

  if (editing) {
    return (
      <div
        ref={editRef}
        contentEditable
        suppressContentEditableWarning
        style={textStyles}
        className="cursor-text"
        dangerouslySetInnerHTML={{ __html: element.content || '' }}
        onBlur={(e) => {
          setEditing(false);
          updateElement(element.id, { content: e.currentTarget.innerHTML });
        }}
        onMouseDown={(e) => e.stopPropagation()}
      />
    );
  }

  return (
    <div
      style={textStyles}
      onDoubleClick={(e) => {
        e.stopPropagation();
        if (!element.locked) setEditing(true);
      }}
      dangerouslySetInnerHTML={{ __html: element.content || '' }}
    />
  );
};
