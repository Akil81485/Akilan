import React, { useRef, useState } from 'react';
import { AppWindow, useWindowManager } from '../context/WindowManager';

interface WindowFrameProps {
  win: AppWindow;
  icon: React.ReactNode;
  children: React.ReactNode;
  variant?: 'explorer' | 'app';
}

export const WindowFrame: React.FC<WindowFrameProps> = ({ win, icon, children, variant = 'app' }) => {
  const { activeWindowId, focusWindow, closeWindow, minimizeWindow, toggleMaximizeWindow, moveWindow, resizeWindow } =
    useWindowManager();
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef<{ startX: number; startY: number; winX: number; winY: number } | null>(null);

  if (!win.isOpen || win.isMinimized) return null;

  const isActive = activeWindowId === win.id;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    focusWindow(win.id);
    if (win.isMaximized || window.innerWidth <= 768) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragOrigin.current = {
      startX: e.clientX,
      startY: e.clientY,
      winX: win.x,
      winY: win.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragOrigin.current) return;
    const dx = e.clientX - dragOrigin.current.startX;
    const dy = e.clientY - dragOrigin.current.startY;
    const maxX = Math.max(0, window.innerWidth - Math.min(win.width, 280));
    const maxY = Math.max(0, window.innerHeight - 96);
    const nextX = Math.min(Math.max(0, dragOrigin.current.winX + dx), maxX);
    const nextY = Math.min(Math.max(0, dragOrigin.current.winY + dy), maxY);
    moveWindow(win.id, nextX, nextY);
  };

  const startResize = (dir: string, e: React.PointerEvent) => { e.stopPropagation(); const sx = e.clientX, sy = e.clientY, sw = win.width, sh = win.height; const onM = (ev: PointerEvent) => { const nw = dir.includes('e') ? Math.max(320, sw + ev.clientX - sx) : sw; const nh = dir.includes('s') ? Math.max(220, sh + ev.clientY - sy) : sh; resizeWindow(win.id, nw, nh); }; const onU = () => { window.removeEventListener('pointermove', onM); window.removeEventListener('pointerup', onU); }; window.addEventListener('pointermove', onM); window.addEventListener('pointerup', onU); };
  const handlePointerUp = () => {
    setDragging(false);
    dragOrigin.current = null;
  };

  const style: React.CSSProperties = win.isMaximized
    ? {
        left: 0,
        top: 0,
        width: '100vw',
        height: 'calc(100vh - 52px)',
        zIndex: win.zIndex,
        borderRadius: 0,
      }
    : {
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      };

  return (
    <section
      className={`win-window ${variant === 'explorer' ? 'win-window--explorer' : 'win-window--app'} ${
        isActive ? 'is-active' : ''
      } ${win.isMaximized ? 'is-maximized' : ''} ${dragging ? 'is-dragging' : ''}`}
      style={style}
      role="dialog"
      aria-label={win.title}
      onMouseDown={() => focusWindow(win.id)}
    >
      <header
        className="win-titlebar"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={() => toggleMaximizeWindow(win.id)}
      >
        {variant === 'explorer' ? (
          <div className="win-tab-strip">
            <div className="win-tab is-current">
              <span className="win-tab-icon">{icon}</span>
              <span className="win-tab-title">{win.title}</span>
              <button
                type="button"
                className="win-tab-close"
                aria-label={`Close ${win.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  closeWindow(win.id);
                }}
              >
                ×
              </button>
            </div>
            <span className="win-tab-plus" aria-hidden="true">
              +
            </span>
          </div>
        ) : (
          <div className="win-titlebar-brand">
            <span className="win-tab-icon">{icon}</span>
            <h2 className="win-titlebar-text">{win.title}</h2>
          </div>
        )}

        <div className="win-controls">
          <button
            type="button"
            className="win-ctrl-btn"
            aria-label={`Minimize ${win.title}`}
            title="Minimize"
            onClick={() => minimizeWindow(win.id)}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 6h8" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
          <button
            type="button"
            className="win-ctrl-btn"
            aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
            title={win.isMaximized ? 'Restore' : 'Maximize'}
            onClick={() => toggleMaximizeWindow(win.id)}
          >
            {win.isMaximized ? (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <rect x="2" y="3.5" width="6.5" height="6.5" rx="0.8" stroke="currentColor" strokeWidth="1.1" fill="none" />
                <path d="M4 3.5V2h6v6H8.5" stroke="currentColor" strokeWidth="1.1" fill="none" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <rect x="2" y="2" width="8" height="8" rx="0.8" stroke="currentColor" strokeWidth="1.1" fill="none" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="win-ctrl-btn is-close"
            aria-label={`Close ${win.title}`}
            title="Close"
            onClick={() => closeWindow(win.id)}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>
      <div className="win-body">{children}</div>
    {!win.isMaximized&&<><div className="win-resize win-resize-e" onPointerDown={e=>startResize("e",e)}/><div className="win-resize win-resize-s" onPointerDown={e=>startResize("s",e)}/><div className="win-resize win-resize-se" onPointerDown={e=>startResize("se",e)}/></>}
</section>
  );
};
