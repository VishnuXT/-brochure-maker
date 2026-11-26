// ============================================================
// Brochure Creator – Constants & Default Element Helpers
// ============================================================
import { v4 as uuidv4 } from 'uuid';

export const PAGE_DIMENSIONS = {
  A4: { width: 210, height: 297, unit: 'mm' },
  A5: { width: 148, height: 210, unit: 'mm' },
  Letter: { width: 215.9, height: 279.4, unit: 'mm' },
  DL: { width: 99, height: 210, unit: 'mm' },
};

export const LAYOUT_PANELS = {
  single: 1,
  'bi-fold': 4,
  'tri-fold': 6,
  'z-fold': 6,
  'gate-fold': 6,
};

export function createDefaultElement(type, overrides = {}) {
  const base = {
    id: uuidv4(),
    type,
    name: type.charAt(0).toUpperCase() + type.slice(1),
    x: 100,
    y: 100,
    width: 200,
    height: type === 'divider' ? 4 : 150,
    rotation: 0,
    opacity: 1,
    locked: false,
    visible: true,
    zIndex: Date.now(),
    fill: type === 'text' ? 'transparent' : '#3b82f6',
    border: { enabled: false, width: 1, style: 'solid', color: '#000000', radius: 0 },
    shadow: { enabled: false, x: 2, y: 2, blur: 4, spread: 0, color: 'rgba(0,0,0,0.25)' },
  };

  if (type === 'text') {
    base.content = 'Edit this text';
    base.width = 250;
    base.height = 60;
    base.textStyle = {
      fontFamily: 'Inter',
      fontSize: 18,
      fontWeight: 400,
      fontStyle: 'normal',
      textDecoration: 'none',
      textAlign: 'left',
      lineHeight: 1.5,
      letterSpacing: 0,
      color: '#1f2937',
    };
  } else if (type === 'image') {
    base.width = 300;
    base.height = 200;
    base.fill = '#e5e7eb';
    base.imageFilters = { brightness: 100, contrast: 100, blur: 0, grayscale: 0, opacity: 100 };
  } else if (type === 'shape') {
    base.shapeVariant = 'rectangle';
    base.border.radius = 8;
  } else if (type === 'icon') {
    base.width = 48;
    base.height = 48;
    base.iconName = 'Star';
    base.fill = '#3b82f6';
  } else if (type === 'button') {
    base.width = 180;
    base.height = 48;
    base.content = 'Click Me';
    base.fill = '#3b82f6';
    base.border.radius = 8;
    base.buttonStyle = { variant: 'filled', cornerRadius: 8 };
    base.textStyle = {
      fontFamily: 'Inter',
      fontSize: 16,
      fontWeight: 600,
      fontStyle: 'normal',
      textDecoration: 'none',
      textAlign: 'center',
      lineHeight: 1.4,
      letterSpacing: 0.5,
      color: '#ffffff',
    };
  } else if (type === 'qrcode') {
    base.width = 128;
    base.height = 128;
    base.qrValue = 'https://example.com';
    base.fill = '#000000';
  } else if (type === 'contact') {
    base.width = 280;
    base.height = 160;
    base.contactInfo = {
      phone: '+1 234 567 890',
      email: 'info@example.com',
      address: '123 Street, City',
      website: 'www.example.com',
    };
  } else if (type === 'table') {
    base.width = 400;
    base.height = 200;
    base.tableData = {
      rows: 3,
      cols: 3,
      cells: Array(3).fill(null).map(() => Array(3).fill('')),
      headerRow: true,
    };
  } else if (type === 'divider') {
    base.width = 300;
    base.height = 4;
    base.fill = '#d1d5db';
  }

  return { ...base, ...overrides };
}
