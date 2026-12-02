import React from 'react';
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
      className={`hidden lg:flex flex-col shrink-0 sticky top-0 h-screen bg-[#00162A] border-r border-[#0E2742] z-40 transition-all duration-200 ease-out select-none ${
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
          <Link to="/" className="flex items-center gap-2.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF] rounded-lg">
            <div className="w-9 h-9 rounded-full border-2 border-[#BFB709] bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
              <img
                src={garudaLogo}
                alt="Garuda Pancasila"
                className="w-6 h-6 object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-[15px] text-white tracking-tight truncate">
                  INA-GEOPORTAL
                </span>
              </div>
              <span className="block text-[10px] font-semibold text-[#8EA4BC] uppercase tracking-wider truncate">
                Portal Geospasial RI
              </span>
            </div>
          </Link>
        )}

        {collapsed && (
          <Link
            to="/"
            title="INA-GEOPORTAL"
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
        <div className="px-2 pt-2.5 flex justify-center">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Luaskan Sidebar"
            title="Luaskan Sidebar"
            className="w-10 h-8 rounded-lg flex items-center justify-center text-[#9AB0C7] hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF] transition-colors"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto py-4 px-2.5 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1">
            {!collapsed ? (
              <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#738CA6]">
                {group.title}
              </div>
            ) : (
              <div className="mx-3 border-t border-[#112C4A] my-1" />
            )}

            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  title={collapsed ? item.label : undefined}
                  className={`group relative flex items-center h-10 rounded-xl text-[13px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF] ${
                    collapsed ? 'justify-center px-0' : 'gap-3 px-3'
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

                  {/* Tooltip when collapsed */}
                  {collapsed && (
                    <span className="pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-[#00162A] border border-[#1E3B5A] text-white text-xs font-medium whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-xl z-50">
                      {item.label}
                    </span>
                  )}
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
            title={collapsed ? `Profil: ${user.name}` : undefined}
            className={`group relative flex items-center rounded-xl p-2 hover:bg-white/10 border border-transparent hover:border-[#1E3B5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1777FF] transition-all ${
              collapsed ? 'justify-center' : 'justify-between gap-2.5'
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
            {collapsed && (
              <span className="pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-[#00162A] border border-[#1E3B5A] text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl z-50">
                Profil: {user.name}
              </span>
            )}
          </Link>
        ) : (
          <Link
            to="/login"
            title={collapsed ? 'Masuk Akun' : undefined}
            className={`group relative flex items-center rounded-xl bg-[#1777FF] hover:bg-[#1366DF] text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
              collapsed ? 'justify-center h-10 w-full' : 'justify-center gap-2 h-10 px-3'
            }`}
          >
            {collapsed ? <User className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
            {!collapsed && <span>Masuk / Daftar</span>}
            {collapsed && (
              <span className="pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-[#00162A] border border-[#1E3B5A] text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl z-50">
                Masuk / Daftar
              </span>
            )}
          </Link>
        )}
      </div>
    </aside>
  );
};
