import React from 'react';
import { useStore } from '../../store/useStore';
import {
  Shapes, Image, Layers, FileText, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { ElementsTab } from './ElementsTab';
import { UploadsTab } from './UploadsTab';
import { LayersTab } from './LayersTab';
import { PageSetupTab } from './PageSetupTab';

const tabs = [
  { id: 'elements', label: 'Elements', icon: Shapes },
  { id: 'uploads', label: 'Uploads', icon: Image },
  { id: 'layers', label: 'Layers', icon: Layers },
  { id: 'page', label: 'Page Setup', icon: FileText },
];

export const LeftSidebar = () => {
  const {
    activeLeftTab, setActiveLeftTab,
    leftPanelWidth,
    isLeftCollapsed, setIsLeftCollapsed,
  } = useStore();

  const handleTabClick = (id) => {
    if (activeLeftTab === id && !isLeftCollapsed) {
      setIsLeftCollapsed(true);
    } else {
      setActiveLeftTab(id);
      setIsLeftCollapsed(false);
    }
  };

  const renderContent = () => {
    switch (activeLeftTab) {
      case 'elements': return <ElementsTab />;
      case 'uploads': return <UploadsTab />;
      case 'layers': return <LayersTab />;
      case 'page': return <PageSetupTab />;
      default: return <ElementsTab />;
    }
  };

  const activeTitle = tabs.find((t) => t.id === activeLeftTab)?.label || 'Panel';

  return (
    <aside className="pro-left-container" aria-label="Editor sidebar navigation">
      {/* 1. Slim Icon Rail (52px) */}
      <nav className="pro-icon-rail" aria-label="Tool selection">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeLeftTab === tab.id && !isLeftCollapsed;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabClick(tab.id)}
              className={`pro-rail-btn ${isActive ? 'active' : ''}`}
              title={`${tab.label} (${isActive ? 'Click to collapse' : 'Click to open'})`}
              aria-label={tab.label}
              aria-selected={isActive}
            >
              <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
            </button>
          );
        })}
      </nav>

      {/* 2. Contextual Resizable & Collapsible Panel */}
      {!isLeftCollapsed && (
        <section
          className="pro-context-panel"
          style={{ width: `${leftPanelWidth}px` }}
          aria-label={`${activeTitle} settings`}
        >
          <div className="pro-panel-header">
            <h2 className="pro-panel-title">{activeTitle}</h2>
            <button
              type="button"
              onClick={() => setIsLeftCollapsed(true)}
              className="btn btn-ghost btn-icon-only"
              title="Collapse panel (give more space to canvas)"
              aria-label="Collapse panel"
            >
              <ChevronLeft size={16} strokeWidth={2} />
            </button>
          </div>

          <div className="pro-panel-body">
            {renderContent()}
          </div>
        </section>
      )}

      {/* Expand trigger when collapsed */}
      {isLeftCollapsed && (
        <button
          type="button"
          onClick={() => setIsLeftCollapsed(false)}
          className="absolute left-[54px] top-1/2 -translate-y-1/2 bg-white dark:bg-[#181a20] border border-gray-200 dark:border-[#282c37] rounded-r-md p-1.5 shadow-md hover:bg-gray-50 dark:hover:bg-[#232630] z-30 flex items-center text-gray-500 hover:text-blue-600 transition-colors"
          title="Expand sidebar panel"
        >
          <ChevronRight size={15} />
        </button>
      )}
    </aside>
  );
};
