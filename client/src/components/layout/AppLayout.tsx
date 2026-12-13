import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { FigmaHeader } from '../figma/FigmaHeader';
import { FigmaBottomNav } from '../figma/FigmaBottomNav';
import { DesktopNavbar } from './DesktopNavbar';
import { DesktopSidebar } from './DesktopSidebar';
import { DesktopHeader } from './DesktopHeader';
import { Footer } from './Footer';
import { ErrorBoundary } from '../common/ErrorBoundary';

const SIDEBAR_STORAGE_KEY = 'ina_desktop_sidebar_collapsed';

export const AppLayout: React.FC = () => {
  const location = useLocation();
  const isWebmap = location.pathname === '/webmap';

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleSidebar = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  // Notify Leaflet and other responsive containers when sidebar toggles
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 220);
    return () => clearTimeout(timer);
  }, [sidebarCollapsed]);

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#F1F7FA] lg:bg-[#ECECEC] flex flex-col lg:flex-row antialiased overflow-x-hidden">
      {/* Mobile Top Navigation (only < md / < 768px) */}
      <div className="md:hidden w-full max-w-[430px] min-[431px]:max-w-[640px] mx-auto bg-white border-x border-slate-200 shadow-xs">
        <FigmaHeader />
      </div>

      {/* Tablet Top Navigation (only md to < lg / 768px-1023px) */}
      <div className="hidden md:block lg:hidden w-full">
        <DesktopNavbar />
      </div>

      {/* Desktop Collapsible Left Sidebar (only >= lg / >= 1024px) */}
      <DesktopSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
      />

      {/* Right Content Shell (Desktop Header + Main + Footer) */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Consistent Desktop Header (>= lg / >= 1024px) */}
        <DesktopHeader />

        {/* Main Content Area */}
        <main
          className={`min-w-0 flex flex-col relative ${
            isWebmap
              ? 'flex-none h-[calc(100dvh-144px-env(safe-area-inset-bottom))] md:h-[calc(100dvh-72px)] lg:h-[calc(100dvh-64px)] overflow-hidden w-full max-w-[430px] min-[431px]:max-w-[640px] md:max-w-none mx-auto'
              : 'flex-1 w-full max-w-[430px] min-[431px]:max-w-[640px] md:max-w-none mx-auto border-x md:border-x-0 border-slate-200 pb-[calc(76px+env(safe-area-inset-bottom))] md:pb-0'
          }`}
        >
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>

        {/* Mobile Bottom Navigation (only < md / < 768px) */}
        <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] min-[431px]:max-w-[640px] z-30 border-x border-slate-200 shadow-md">
          <FigmaBottomNav />
        </div>

        {/* Desktop & Tablet Footer (>= md and non-webmap) */}
        {!isWebmap && (
          <div className="hidden md:block w-full">
            <Footer />
          </div>
        )}
      </div>
    </div>
  );
};
