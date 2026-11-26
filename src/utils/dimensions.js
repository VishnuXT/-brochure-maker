// ============================================================
// Unit conversions and canvas dimension helpers
// ============================================================
import { PAGE_DIMENSIONS, LAYOUT_PANELS } from '../types';

/** Pixels per mm at 96 DPI (screen standard) */
const PX_PER_MM = 96 / 25.4; // ≈ 3.779527559

/** Convert any unit to px */
export function toPx(value, unit) {
  switch (unit) {
    case 'mm': return value * PX_PER_MM;
    case 'cm': return value * 10 * PX_PER_MM;
    case 'in': return value * 96;
    case 'px': return value;
    default: return value;
  }
}

/**
 * Calculate the flat unfolded sheet size in pixels.
 */
export function getPageSizePx(setup) {
  let size;
  if (setup.format === 'Custom') {
    size = setup.customSize;
  } else {
    size = PAGE_DIMENSIONS[setup.format];
  }

  // Base dimensions of the selected paper size
  const baseW = toPx(size.width, size.unit);
  const baseH = toPx(size.height, size.unit);

  let flatW;
  let flatH;

  if (setup.orientation === 'landscape') {
    flatW = Math.max(baseW, baseH);
    flatH = Math.min(baseW, baseH);
  } else {
    flatW = Math.min(baseW, baseH);
    flatH = Math.max(baseW, baseH);
  }

  // Special case: DL paper format (99mm x 210mm) defines the dimension of a single folded panel.
  if (setup.format === 'DL') {
    if (setup.layout === 'bi-fold') {
      return { width: Math.round(baseW * 2), height: Math.round(baseH) };
    }
    if (setup.layout === 'tri-fold' || setup.layout === 'z-fold' || setup.layout === 'gate-fold') {
      return { width: Math.round(baseW * 3), height: Math.round(baseH) };
    }
    return { width: Math.round(baseW), height: Math.round(baseH) };
  }

  return { width: Math.round(flatW), height: Math.round(flatH) };
}

/**
 * Calculate the flat unfolded sheet size in millimeters for PDF and Print.
 */
export function getPageSizeMm(setup) {
  let size;
  if (setup.format === 'Custom') {
    size = setup.customSize;
  } else {
    size = PAGE_DIMENSIONS[setup.format] || PAGE_DIMENSIONS.A4;
  }

  let w = size.width;
  let h = size.height;
  if (size.unit === 'cm') { w *= 10; h *= 10; }
  else if (size.unit === 'in') { w *= 25.4; h *= 25.4; }
  else if (size.unit === 'px') { w = (w * 25.4) / 96; h = (h * 25.4) / 96; }

  let flatW = setup.orientation === 'landscape' ? Math.max(w, h) : Math.min(w, h);
  let flatH = setup.orientation === 'landscape' ? Math.min(w, h) : Math.max(w, h);

  if (setup.format === 'DL') {
    if (setup.layout === 'bi-fold') flatW *= 2;
    else if (setup.layout !== 'single') flatW *= 3;
  }

  return { width: Math.round(flatW * 10) / 10, height: Math.round(flatH * 10) / 10 };
}

/** Number of panels for the active visible side (front or back) */
export function getPanelCount(layout) {
  const total = LAYOUT_PANELS[layout];
  return total / 2 || 1;
}

/** Get fold line positions (as fractions of width from 0 to 1) */
export function getFoldPositions(layout) {
  switch (layout) {
    case 'bi-fold': return [0.5];
    case 'tri-fold': return [1 / 3, 2 / 3];
    case 'z-fold': return [1 / 3, 2 / 3];
    case 'gate-fold': return [0.25, 0.75];
    default: return [];
  }
}

/** Bleed in pixels */
export function getBleedPx(bleed) {
  return toPx(bleed, 'mm');
}

/** Get human-readable panel names for each panel of a brochure side */
export function getPanelLabels(layout, side = 'front') {
  if (layout === 'tri-fold' || layout === 'z-fold') {
    if (side === 'front') {
      return ['Inside Flap', 'Back Cover', 'Front Cover'];
    }
    return ['Inside Left', 'Inside Center', 'Inside Right'];
  }
  if (layout === 'bi-fold') {
    if (side === 'front') {
      return ['Back Cover', 'Front Cover'];
    }
    return ['Inside Left', 'Inside Right'];
  }
  if (layout === 'gate-fold') {
    if (side === 'front') {
      return ['Left Flap', 'Back Panel', 'Right Flap'];
    }
    return ['Inside Left', 'Inside Center', 'Inside Right'];
  }
  return side === 'front' ? ['Front Page'] : ['Back Page'];
}
