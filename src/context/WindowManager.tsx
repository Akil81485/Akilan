import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { PROJECTS, SectionId } from '../data/portfolioData';

export type WindowKind =
  | 'explorer'
  | 'about'
  | 'work'
  | 'projects'
  | 'skills'
  | 'contact'
  | 'project-detail'
  | 'browser'
  | 'vscode' | 'research' | 'certifications' | 'resume' | 'recycle-bin' | 'settings';

export interface AppWindow {
  id: string;
  kind: WindowKind;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  projectId?: string;
}

export type ExplorerFolder =
  | SectionId
  | 'Portfolio'
  | 'Quick Access'
  | 'Desktop'
  | 'Downloads'
  | 'Documents'
  | 'This PC'
  | 'Network' | 'Home' | 'Downloads' | 'Research';

interface WindowManagerContextValue {
  windows: AppWindow[];
  activeWindowId: string | null;
  selectedDesktopIcon: string | null;
  setSelectedDesktopIcon: (id: string | null) => void;
  explorerFolder: ExplorerFolder;
  explorerHistory: ExplorerFolder[];
  explorerHistoryIndex: number;
  canGoBack: boolean;
  canGoForward: boolean;
  navigateExplorer: (folder: ExplorerFolder) => void;
  explorerBack: () => void;
  explorerForward: () => void;
  explorerUp: () => void;
  explorerRefreshTick: number;
  refreshExplorer: () => void;
  openSection: (section: SectionId) => void;
  openProjectDetail: (projectId: string) => void;
  openAppWindow: (kind: 'explorer' | 'browser' | 'vscode' | 'settings') => void;
  focusWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximizeWindow: (id: string) => void;
  toggleTaskbarWindow: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, width: number, height: number, x?: number, y?: number) => void;
  notificationCenterOpen: boolean;
  toggleNotificationCenter: () => void;
  notifications: { id: string; title: string; message: string; time: string }[];
  addNotification: (title: string, message: string) => void;
  clearNotifications: () => void;
  iconSize: "large" | "medium" | "small";
  setIconSize: (s: "large" | "medium" | "small") => void;
  showDesktopIcons: boolean;
  setShowDesktopIcons: (v: boolean) => void;
  wallpaperAccent: "electric-blue" | "lime-cyan" | "midnight";
  setWallpaperAccent: (a: "electric-blue" | "lime-cyan" | "midnight") => void;
  powerState: "active" | "locked" | "sleep";
  setPowerState: (p: "active" | "locked" | "sleep") => void;
  desktopRefreshKey: number;
  refreshDesktop: () => void;
  startMenuOpen: boolean;
  setStartMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  searchOpen: boolean;
  setSearchOpen: React.Dispatch<React.SetStateAction<boolean>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  recentSections: SectionId[];
  closeTransientMenus: () => void;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

function getDefaultGeometry(kind: WindowKind, offsetIndex = 0) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1366;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768;

  if (kind === 'explorer') {
    const width = Math.min(655, Math.max(300, vw - 180));
    const height = Math.min(505, Math.max(320, vh - 220));
    const x = Math.round(Math.min(Math.max(108, vw * 0.085), Math.max(108, vw - width - 20)));
    const y = Math.round(Math.min(Math.max(140, vh * 0.225), Math.max(40, vh - height - 64)));
    return { x, y, width, height };
  }

  const width = Math.min(720, Math.max(320, vw - 140));
  const height = Math.min(540, Math.max(340, vh - 160));
  const stagger = (offsetIndex % 4) * 26;
  const x = Math.round(Math.min(Math.max(120, vw * 0.11 + stagger), Math.max(24, vw - width - 24)));
  const y = Math.round(Math.min(Math.max(56, vh * 0.12 + stagger), Math.max(24, vh - height - 64)));
  return { x, y, width, height };
}

export const WindowManagerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<AppWindow[]>(() => {
    const expGeo = getDefaultGeometry('explorer', 0);
    return [
      {
        id: 'explorer',
        kind: 'explorer',
        title: 'Social Media',
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: 10,
        ...expGeo,
      },
    ];
  });
  const topZRef = useRef(11);
  const [activeWindowId, setActiveWindowId] = useState<string | null>('explorer');
  const [selectedDesktopIcon, setSelectedDesktopIcon] = useState<string | null>(null);

  const [explorerHistory, setExplorerHistory] = useState<ExplorerFolder[]>(['Social Media']);
  const [explorerHistoryIndex, setExplorerHistoryIndex] = useState(0);
  const [explorerRefreshTick, setExplorerRefreshTick] = useState(0);

  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationCenterOpen, setNotificationCenterOpen] = useState(false);
  const [notifications, setNotifications] = useState([{ id: 'n1', title: 'AKILAN OS Ready', message: 'Double-click any desktop icon or open Start to explore.', time: 'Just now' }]);
  const [iconSize, setIconSize] = useState<'large'|'medium'|'small'>('medium');
  const [showDesktopIcons, setShowDesktopIcons] = useState(true);
  const [wallpaperAccent, setWallpaperAccent] = useState<'electric-blue'|'lime-cyan'|'midnight'>('electric-blue');
  const [powerState, setPowerState] = useState<'active'|'locked'|'sleep'>('active');
  const [desktopRefreshKey, setDesktopRefreshKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSections, setRecentSections] = useState<SectionId[]>(['Social Media']);

  const explorerFolder = explorerHistory[explorerHistoryIndex] ?? 'Social Media';

  const recordRecent = useCallback((section: SectionId) => {
    setRecentSections((prev) => [section, ...prev.filter((s) => s !== section)].slice(0, 6));
  }, []);

  const closeTransientMenus = useCallback(() => {
    setStartMenuOpen(false);
    setSearchOpen(false);
    setNotificationCenterOpen(false);
  }, []);
  const toggleNotificationCenter = useCallback(() => { setStartMenuOpen(false); setSearchOpen(false); setNotificationCenterOpen(p => !p); }, []);
  const addNotification = useCallback((title: string, message: string) => setNotifications(p => [{ id: Date.now()+'', title, message, time: 'Just now' }, ...p.slice(0, 7)]), []);
  const clearNotifications = useCallback(() => setNotifications([]), []);
  const refreshDesktop = useCallback(() => setDesktopRefreshKey(k => k + 1), []);
  const resizeWindow = useCallback((id: string, width: number, height: number, x?: number, y?: number) => setWindows(p => p.map(w => w.id === id ? { ...w, width: Math.max(360, width), height: Math.max(260, height), x: x !== undefined ? x : w.x, y: y !== undefined ? y : w.y } : w)), []);

  const focusWindow = useCallback((id: string) => {
    const nextZ = ++topZRef.current;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: true, isMinimized: false, zIndex: nextZ } : w)),
    );
    setActiveWindowId(id);
  }, []);

  const navigateExplorer = useCallback(
    (folder: ExplorerFolder) => {
      setExplorerHistory((prev) => {
        const sliced = prev.slice(0, explorerHistoryIndex + 1);
        if (sliced[sliced.length - 1] === folder) return prev;
        const next = [...sliced, folder];
        setExplorerHistoryIndex(next.length - 1);
        return next;
      });
      const nextZ = ++topZRef.current;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === 'explorer' ? { ...w, title: folder, isOpen: true, isMinimized: false, zIndex: nextZ } : w,
        ),
      );
      setActiveWindowId('explorer');
      if (
        folder === 'About' ||
        folder === 'Work' ||
        folder === 'Projects' ||
        folder === 'Skills' ||
        folder === 'Contact' ||
        folder === 'Social Media'
      ) {
        recordRecent(folder);
      }
    },
    [explorerHistoryIndex, recordRecent],
  );

  const explorerBack = useCallback(() => {
    if (explorerHistoryIndex <= 0) return;
    const nextIdx = explorerHistoryIndex - 1;
    const folder = explorerHistory[nextIdx];
    setExplorerHistoryIndex(nextIdx);
    setWindows((prev) => prev.map((w) => (w.id === 'explorer' ? { ...w, title: folder } : w)));
  }, [explorerHistory, explorerHistoryIndex]);

  const explorerForward = useCallback(() => {
    if (explorerHistoryIndex >= explorerHistory.length - 1) return;
    const nextIdx = explorerHistoryIndex + 1;
    const folder = explorerHistory[nextIdx];
    setExplorerHistoryIndex(nextIdx);
    setWindows((prev) => prev.map((w) => (w.id === 'explorer' ? { ...w, title: folder } : w)));
  }, [explorerHistory, explorerHistoryIndex]);

  const explorerUp = useCallback(() => {
    if (
      explorerFolder === 'Social Media' ||
      explorerFolder === 'About' ||
      explorerFolder === 'Work' ||
      explorerFolder === 'Projects' ||
      explorerFolder === 'Skills' ||
      explorerFolder === 'Contact'
    ) {
      navigateExplorer('Portfolio');
    } else if (explorerFolder === 'Portfolio' || explorerFolder === 'Desktop' || explorerFolder === 'Documents' || explorerFolder === 'Downloads') {
      navigateExplorer('This PC');
    }
  }, [explorerFolder, navigateExplorer]);

  const refreshExplorer = useCallback(() => {
    setExplorerRefreshTick((t) => t + 1);
  }, []);

  const openOrFocusKind = useCallback(
    (id: string, kind: WindowKind, title: string, projectId?: string) => {
      const nextZ = ++topZRef.current;
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === id);
        if (existing) {
          return prev.map((w) =>
            w.id === id
              ? { ...w, isOpen: true, isMinimized: false, title, projectId: projectId ?? w.projectId, zIndex: nextZ }
              : w,
          );
        }
        const geo = getDefaultGeometry(kind, prev.length);
        return [
          ...prev,
          {
            id,
            kind,
            title,
            isOpen: true,
            isMinimized: false,
            isMaximized: false,
            zIndex: nextZ,
            projectId,
            ...geo,
          },
        ];
      });
      setActiveWindowId(id);
      closeTransientMenus();
    },
    [closeTransientMenus],
  );

  const openSection = useCallback(
    (section: SectionId) => {
      recordRecent(section);
      if (section === 'Social Media') {
        navigateExplorer('Social Media');
        closeTransientMenus();
        return;
      }
      setSelectedDesktopIcon(section);
      const kindMap: Record<Exclude<SectionId,'Social Media'>,{kind:WindowKind;title:string}> = { ThisPC: { kind: 'explorer', title: 'This PC — File Explorer' }, About: { kind: 'about', title: 'About Me — Akilan K.' }, Work: { kind: 'work', title: 'My Experience — Akilan K.' }, Projects: { kind: 'projects', title: 'Projects — Portfolio Explorer' }, Skills: { kind: 'skills', title: 'Skills & Technologies' }, Research: { kind: 'research', title: 'Research & Publications' }, Certifications: { kind: 'certifications', title: 'Certifications & Credentials' }, Resume: { kind: 'resume', title: 'Resume — Akilan K.' }, Contact: { kind: 'contact', title: 'Contact — Akilan K.' }, RecycleBin: { kind: 'recycle-bin', title: 'Recycle Bin' } };
      const meta = kindMap[section];
      openOrFocusKind(section.toLowerCase(), meta.kind, meta.title);
    },
    [closeTransientMenus, navigateExplorer, openOrFocusKind, recordRecent],
  );

  const openProjectDetail = useCallback(
    (projectId: string) => {
      const proj = PROJECTS.find((p) => p.id === projectId);
      if (!proj) return;
      openOrFocusKind(`project:${proj.id}`, 'project-detail', proj.name, proj.id);
    },
    [openOrFocusKind],
  );

  const openAppWindow = useCallback(
    (kind: 'explorer' | 'browser' | 'vscode' | 'settings') => {
      if (kind === 'explorer') {
        openOrFocusKind('explorer', 'explorer', explorerFolder);
      } else if (kind === 'browser') {
        openOrFocusKind('browser', 'browser', 'Edge — Akilan K. Portfolio Links');
      } else {
        openOrFocusKind('vscode', 'vscode', 'Visual Studio Code — akilan-portfolio');
      }
    },
    [explorerFolder, openOrFocusKind],
  );

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const next = prev.map((w) => (w.id === id ? { ...w, isOpen: false, isMaximized: false } : w));
      const topRemaining = next
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];
      setActiveWindowId(topRemaining ? topRemaining.id : null);
      return next;
    });
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const next = prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w));
      const topRemaining = next
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];
      setActiveWindowId(topRemaining ? topRemaining.id : null);
      return next;
    });
  }, []);

  const toggleMaximizeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w)));
    focusWindow(id);
  }, [focusWindow]);

  const toggleTaskbarWindow = useCallback(
    (id: string) => {
      const win = windows.find((w) => w.id === id);
      if (!win || !win.isOpen) {
        if (id === 'explorer') openAppWindow('explorer');
        return;
      }
      if (win.isMinimized) {
        focusWindow(id);
      } else if (activeWindowId === id) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    },
    [activeWindowId, focusWindow, minimizeWindow, openAppWindow, windows],
  );

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  const value = useMemo<WindowManagerContextValue>(
    () => ({
      windows,
      activeWindowId,
      selectedDesktopIcon,
      setSelectedDesktopIcon,
      explorerFolder,
      explorerHistory,
      explorerHistoryIndex,
      canGoBack: explorerHistoryIndex > 0,
      canGoForward: explorerHistoryIndex < explorerHistory.length - 1,
      navigateExplorer,
      explorerBack,
      explorerForward,
      explorerUp,
      explorerRefreshTick,
      refreshExplorer,
      openSection,
      openProjectDetail,
      openAppWindow,
      focusWindow,
      closeWindow,
      minimizeWindow,
      toggleMaximizeWindow,
      toggleTaskbarWindow,
      moveWindow,
      startMenuOpen,
      setStartMenuOpen,
      searchOpen,
      setSearchOpen,
      searchQuery,
      setSearchQuery,
      recentSections,
      closeTransientMenus,resizeWindow,notificationCenterOpen,toggleNotificationCenter,notifications,addNotification,clearNotifications,iconSize,setIconSize,showDesktopIcons,setShowDesktopIcons,wallpaperAccent,setWallpaperAccent,powerState,setPowerState,desktopRefreshKey,refreshDesktop,
    }),
    [
      windows,
      activeWindowId,
      selectedDesktopIcon,
      explorerFolder,
      explorerHistory,
      explorerHistoryIndex,
      navigateExplorer,
      explorerBack,
      explorerForward,
      explorerUp,
      explorerRefreshTick,
      refreshExplorer,
      openSection,
      openProjectDetail,
      openAppWindow,
      focusWindow,
      closeWindow,
      minimizeWindow,
      toggleMaximizeWindow,
      toggleTaskbarWindow,
      moveWindow,
      startMenuOpen,
      searchOpen,
      searchQuery,
      recentSections,
      closeTransientMenus,
    ],
  );

  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>;
};

export function useWindowManager() {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) throw new Error('useWindowManager must be used inside WindowManagerProvider');
  return ctx;
}
