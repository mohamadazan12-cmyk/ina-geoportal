import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Compass,
  Map,
  Database,
  Download,
  Network,
  FileText,
  Wrench,
  HelpCircle,
  PhoneCall,
  PanelLeftClose,
  PanelLeftOpen,
  User,
  LogIn,
  ChevronRight,
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import garudaLogo from '../../assets/figma/garuda_pancasila.png';
import bigLogo from '../../assets/figma/logo_geospasial.png';

interface DesktopSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPaths?: string[];
}

interface TooltipState {
  label: string;
  top: number;
  left: number;
}

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Navigasi Utama',
    items: [
      { to: '/', label: 'Beranda', icon: Compass },
      { to: '/webmap', label: 'Webmap Peta', icon: Map },
      { to: '/katalog', label: 'Katalog Dataset', icon: Database, matchPaths: ['/katalog'] },
      { to: '/unduh', label: 'Unduh Data', icon: Download },
    ],
  },
  {
    title: 'Jaringan & Standar',
    items: [
      { to: '/simpul', label: 'Simpul Jaringan', icon: Network, matchPaths: ['/simpul', '/simpul-jaringan'] },
      { to: '/standar-data', label: 'Standar Data', icon: FileText },
      { to: '/tools', label: 'Tools GIS', icon: Wrench },
    ],
  },
  {
    title: 'Dukungan',
    items: [
      { to: '/bantuan', label: 'Pusat Bantuan', icon: HelpCircle },
      { to: '/kontak', label: 'Kontak Kami', icon: PhoneCall },
    ],
  },
];

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  collapsed,
  onToggleCollapse,
}) => {
  const { user, isAuthenticated } = useAuthStore();
  const location = useLocation();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  useEffect(() => {
    setTooltip(null);
  }, [collapsed, location.pathname]);

  const showTooltip = (el: HTMLElement, label: string) => {
    if (!collapsed) return;
    const rect = el.getBoundingClientRect();
    setTooltip({
      label,
      top: rect.top + rect.height / 2,
      left: rect.right + 12,
    });
  };

  const hideTooltip = () => setTooltip(null);

  const isItemActive = (item: NavItem) => {
    if (item.to === '/') {
      return location.pathname === '/';
    }
    if (item.matchPaths) {
      return item.matchPaths.some((p) => location.pathname.startsWith(p));
    }
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
  };

  return (
    <aside
      aria-label="Navigasi Sidebar Desktop"
      className={`hidden lg:flex flex-col shrink-0 sticky top-0 h-screen bg-[#00162A] border-r border-[#0E2742] z-40 transition-all duration-200 ease-out select-none overflow-x-hidden ${
        collapsed ? 'w-[72px]' : 'w-[248px]'
      }`}
    >
      {/* Top Brand & Collapse Toggle */}
      <div
        className={`h-16 flex items-center border-b border-[#0E2742] px-3 shrink-0 ${
          collapsed ? 'justify-center' : 'justify-between'
        }`}
      >
        {!collapsed && (
          <Link
            to="/"
            className="flex items-center gap-2.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF] rounded-lg"
          >
            <div className="w-9 h-9 rounded-full border-2 border-[#BFB709] bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
              <img
                src={garudaLogo}
                alt="Garuda Pancasila"
                className="w-6 h-6 object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="block font-extrabold text-[15px] text-white tracking-tight truncate">
                INA-GEOPORTAL
              </span>
              <span className="block text-[10px] font-semibold text-[#8EA4BC] uppercase tracking-wider truncate">
                Portal Geospasial RI
              </span>
            </div>
          </Link>
        )}

        {collapsed && (
          <Link
            to="/"
            aria-label="INA-GEOPORTAL"
            onMouseEnter={(e) => showTooltip(e.currentTarget, 'INA-GEOPORTAL')}
            onMouseLeave={hideTooltip}
            onFocus={(e) => showTooltip(e.currentTarget, 'INA-GEOPORTAL')}
            onBlur={hideTooltip}
            className="w-9 h-9 rounded-full border-2 border-[#BFB709] bg-white flex items-center justify-center overflow-hidden shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF]"
          >
            <img src={bigLogo} alt="BIG" className="w-6 h-6 object-contain" />
          </Link>
        )}

        {!collapsed && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Ciutkan Sidebar"
            title="Ciutkan Sidebar"
            className="p-1.5 rounded-lg text-[#9AB0C7] hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF] transition-colors shrink-0"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Expand button when collapsed */}
      {collapsed && (
        <div className="pt-2.5 pb-1 flex justify-center shrink-0">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Luaskan Sidebar"
            onMouseEnter={(e) => showTooltip(e.currentTarget, 'Luaskan Sidebar')}
            onMouseLeave={hideTooltip}
            onFocus={(e) => showTooltip(e.currentTarget, 'Luaskan Sidebar')}
            onBlur={hideTooltip}
            className="w-10 h-9 rounded-xl flex items-center justify-center text-[#9AB0C7] hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF] transition-colors"
          >
            <PanelLeftOpen className="w-[18px] h-[18px]" />
          </button>
        </div>
      )}

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2.5 px-2.5 space-y-3">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="space-y-0.5">
            {!collapsed ? (
              <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#738CA6]">
                {group.title}
              </div>
            ) : (
              <div className="mx-auto w-6 border-t border-[#112C4A] my-1.5" />
            )}

            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onMouseEnter={(e) => showTooltip(e.currentTarget, item.label)}
                  onMouseLeave={hideTooltip}
                  onFocus={(e) => showTooltip(e.currentTarget, item.label)}
                  onBlur={hideTooltip}
                  className={`group flex items-center h-9 rounded-xl text-[13px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF] ${
                    collapsed ? 'w-10 mx-auto justify-center px-0' : 'gap-3 px-3'
                  } ${
                    active
                      ? 'bg-[#1777FF] text-white font-semibold shadow-sm'
                      : 'text-[#A8BCD0] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      active ? 'text-white stroke-[2.2]' : 'text-[#8CA3BC] group-hover:text-white'
                    }`}
                  />

                  {!collapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom User / Auth Card */}
      <div className="p-2.5 border-t border-[#0E2742] bg-[#001D38] shrink-0">
        {isAuthenticated && user ? (
          <Link
            to="/profile"
            onMouseEnter={(e) => showTooltip(e.currentTarget, `Profil: ${user.name}`)}
            onMouseLeave={hideTooltip}
            onFocus={(e) => showTooltip(e.currentTarget, `Profil: ${user.name}`)}
            onBlur={hideTooltip}
            className={`group flex items-center rounded-xl hover:bg-white/10 border border-transparent hover:border-[#1E3B5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF] transition-all ${
              collapsed ? 'w-10 h-10 mx-auto justify-center p-0' : 'justify-between gap-2.5 p-2'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover shrink-0 border border-[#1E3B5A]"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-[#1777FF] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
              {!collapsed && (
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {user.name}
                  </div>
                  <div className="text-[10px] text-[#8EA4BC] truncate">
                    {user.institution || 'Pengguna Terdaftar'}
                  </div>
                </div>
              )}
            </div>
            {!collapsed && <ChevronRight className="w-3.5 h-3.5 text-[#8EA4BC] shrink-0" />}
          </Link>
        ) : (
          <Link
            to="/login"
            onMouseEnter={(e) => showTooltip(e.currentTarget, 'Masuk / Daftar')}
            onMouseLeave={hideTooltip}
            onFocus={(e) => showTooltip(e.currentTarget, 'Masuk / Daftar')}
            onBlur={hideTooltip}
            className={`group flex items-center rounded-xl bg-[#1777FF] hover:bg-[#1366DF] text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
              collapsed ? 'w-10 h-10 mx-auto justify-center' : 'justify-center gap-2 h-10 px-3'
            }`}
          >
            {collapsed ? <User className="w-[18px] h-[18px]" /> : <LogIn className="w-4 h-4" />}
            {!collapsed && <span>Masuk / Daftar</span>}
          </Link>
        )}
      </div>

      {/* Portal Tooltip for Collapsed State (prevents overflow inside scroll container) */}
      {collapsed && tooltip && typeof document !== 'undefined' &&
        createPortal(
          <div
            role="tooltip"
            style={{ top: tooltip.top, left: tooltip.left }}
            className="pointer-events-none fixed -translate-y-1/2 px-2.5 py-1.5 rounded-lg bg-[#00162A] border border-[#1E3B5A] text-white text-xs font-medium whitespace-nowrap shadow-xl z-[9999]"
          >
            {tooltip.label}
          </div>,
          document.body
        )}
    </aside>
  );
};
