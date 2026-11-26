# Customizable Brochure Creator Web App

A modern, responsive, print-ready **Brochure Creator** web application built with **React 18 + Vite**, **TypeScript**, **Tailwind CSS**, and **Zustand**.

---

## 🚀 Features

### 1. Three-Panel Responsive Architecture
- **Left Sidebar**: 
  - **Elements**: Drag-and-drop or click-to-add for Headings, Paragraphs, Images, Shapes (Rectangle, Circle, Triangle, Star, Line, Arrow), Lucide Icons, CTA Buttons, QR Code Generator, Contact Information Blocks, Data Tables, and Dividers.
  - **Templates**: 8 pre-built starter templates across diverse industries (Business, Real Estate, Travel, Dining, Tech Summit, Healthcare, Academy, Product Launch) + Blank Canvas.
  - **Uploads**: Instant local file upload manager for PNG, JPG, SVG, and WebP graphics.
  - **Layers**: Full layer management hierarchy (reorder, rename, hide/unhide, lock/unlock, duplicate, delete).
  - **Page Setup**: Formats (A4, A5, Letter, DL, Custom in mm/cm/in/px), Fold Layouts (Single, Bi-Fold, Tri-Fold, Z-Fold, Gate-Fold), Orientation (Portrait/Landscape), Front/Back covers, Bleed/Safe Margin overlays, Fold Guides, and Snap-to-Grid.
- **Center Canvas**:
  - Live WYSIWYG editing canvas with dynamic scaling (25%–200%).
  - Integrated millimeter / pixel rulers on top and left axes.
  - Configurable pitch alignment grid with real-time snap-to-grid.
  - Interactive transform handles for dragging, multi-directional resizing (8 handles), and 360° circular rotation.
- **Right Sidebar (Dynamic Properties Panel)**:
  - Contextual controls for the selected element.
  - Position (X, Y) and Dimensions (Width, Height).
  - Rotation (degrees) and Opacity slider (0–100%).
  - Typography engine (Google fonts, font weight 100–900, size, line-height, letter-spacing, text alignment, bold, italic, underline, strikethrough, color).
  - Color picker (powered by `react-colorful` with hex input) for fills, strokes, and backgrounds.
  - Border customization (width, radius, solid/dashed/dotted styles, color).
  - Box Shadow generator (X, Y, blur, spread, color).
  - Image adjustments (CSS filters: brightness, contrast, blur, grayscale).
  - QR Code real-time content generator.
  - Z-Index depth controls (Bring to Front, Move Forward, Move Backward, Send to Back).
  - Global brand color palette.
- **Top Bar**:
  - Editable project name.
  - Multi-level Undo / Redo engine (60+ history snapshots).
  - Step-based Zoom In / Zoom Out.
  - Light / Dark editor theme toggle.
  - Interactive Full-Screen Print Preview.
  - Local browser auto-save + JSON project import/export.
  - High-resolution print-ready PDF, PNG, and JPG export engine with custom DPI (72, 150, 300), bleed area, and crop marks.

---

## 🛠️ Tech Stack
- **Framework**: React 18, Vite 6+, TypeScript
- **State Management**: Zustand
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: Lucide React
- **Color Tools**: React Colorful
- **Exporting**: jsPDF + html2canvas

---

## 📦 Setup & Installation

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Build for production
npm run build
```

---

## 🧩 Extending the Application

### Adding New Element Types
1. **Define Schema** in `src/types/index.ts`:
   - Add your element type to `ElementType` (e.g. `'barcode' | 'chart'`).
   - Add any type-specific properties to `BrochureElement`.
2. **Default Factory** in `src/types/index.ts`:
   - Add a branch in `createDefaultElement(type, overrides)` to initialize default dimensions, styles, and data.
3. **Element Component** in `src/components/Elements/`:
   - Create your element component (e.g., `BarcodeElement.tsx`) and register it in `CanvasElement.tsx`.
4. **Left Sidebar Option** in `src/components/LeftSidebar/ElementsTab.tsx`:
   - Add an entry with icon and label to `elementOptions`.
5. **Properties Panel** in `src/components/RightSidebar/RightSidebar.tsx`:
   - Add specialized parameter controls inside the sidebar for your new element.

### Adding New Templates
Edit `src/templates/index.ts` and add a new `BrochureTemplate` object:
```ts
{
  id: 'my-custom-template',
  name: 'Creative Agency',
  category: 'business',
  thumbnail: '🎨',
  description: 'Bold modern tri-fold layout with geometric accents.',
  project: {
    name: 'Creative Agency Brochure',
    pageSetup: { ... },
    elements: [ ... ],
    backgrounds: { 0: { type: 'solid', color: '#ffffff', opacity: 1 } },
    palette: { primary: '#6366f1', secondary: '#4338ca', accent: '#f59e0b', background: '#ffffff', text: '#111827', custom: [] },
    customFonts: []
  }
}
```

### Adding New Google Fonts
1. Open `src/index.css` and add the font import URL:
   ```css
   @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
   ```
2. Open `src/components/RightSidebar/RightSidebar.tsx` and add `'Poppins'` to the font family dropdown options array.
