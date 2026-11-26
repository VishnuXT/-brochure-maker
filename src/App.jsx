import { useEffect } from 'react';
import { useStore } from './store/useStore';
import { useKeyboard } from './hooks/useKeyboard';
import { TopBar } from './components/TopBar/TopBar';
import { LeftSidebar } from './components/LeftSidebar/LeftSidebar';
import { Canvas } from './components/Canvas/Canvas';
import { RightSidebar } from './components/RightSidebar/RightSidebar';
import { PanelResizer } from './components/PanelResizer';
import { PreviewModal } from './components/Modals/PreviewModal';
import { ContextMenu } from './components/ContextMenu';

export default function App() {
  const { editorTheme, loadFromLocalStorage } = useStore();
  useKeyboard();

  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  // Synchronize documentElement theme with store
  useEffect(() => {
    const isDark = editorTheme.mode === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [editorTheme.mode]);

  return (
    <div
      className={`pro-app-shell ${editorTheme.mode === 'dark' ? 'dark' : 'light-mode'}`}
      data-theme={editorTheme.mode}
    >
      <TopBar />
      <div className="pro-workspace">
        <LeftSidebar />
        <PanelResizer side="left" />
        <Canvas />
        <PanelResizer side="right" />
        <RightSidebar />
      </div>

      {/* Floating modals & interactive overlays */}
      <PreviewModal />
      <ContextMenu />
    </div>
  );
}
