import { useEffect, useState } from 'react';
import { useStore } from './store/useStore';
import { useKeyboard } from './hooks/useKeyboard';
import { TopBar } from './components/TopBar/TopBar';
import { LeftSidebar } from './components/LeftSidebar/LeftSidebar';
import { Canvas } from './components/Canvas/Canvas';
import { RightSidebar } from './components/RightSidebar/RightSidebar';
import { PanelResizer } from './components/PanelResizer';
import { PreviewModal } from './components/Modals/PreviewModal';
import { ContextMenu } from './components/ContextMenu';
import { MobileNotice } from './components/MobileNotice/MobileNotice';
import { Smartphone } from 'lucide-react';

export default function App() {
  const { editorTheme, loadFromLocalStorage } = useStore();
  const [forceDesktop, setForceDesktop] = useState(false);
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
      className={`pro-app-shell ${editorTheme.mode === 'dark' ? 'dark' : 'light-mode'} ${forceDesktop ? 'force-desktop' : ''}`}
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

      {/* Mobile Notice Screen for small screens */}
      {!forceDesktop && (
        <MobileNotice onContinueAnyway={() => setForceDesktop(true)} />
      )}

      {/* Floating pill when mobile user chose to continue in desktop view anyway */}
      {forceDesktop && (
        <button
          type="button"
          className="pro-mobile-floating-pill"
          onClick={() => setForceDesktop(false)}
          title="Switch back to mobile notice screen"
        >
          <Smartphone size={13} />
          <span>Mobile view notice</span>
        </button>
      )}
    </div>
  );
}
