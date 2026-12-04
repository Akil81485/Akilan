import React from 'react';
import { DesktopShell } from './components/DesktopShell';
import { WindowManagerProvider } from './context/WindowManager';

export const App: React.FC = () => {
  return (
    <WindowManagerProvider>
      <DesktopShell />
    </WindowManagerProvider>
  );
};

export default App;
