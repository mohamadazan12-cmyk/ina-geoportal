import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Map,
  User,
  LogOut,
  ChevronDown,
  ChevronRight,
  Bookmark,
  Download,
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import bigLogo from '../../assets/figma/logo_geospasial.png';

interface RouteMeta {
  title: string;
  section?: string;
}

const resolveRouteMeta = (pathname: string): RouteMeta => {
  if (pathname === '/') return { title: 'Beranda', section: 'Portal Utama' };
  if (pathname.startsWith('/webmap')) return { title: 'Webmap Interaktif', section: 'Penjelajah Peta' };
  if (pathname.startsWith('/katalog/')) return { title: 'Detail Dataset', section: 'Katalog Dataset' };
  if (pathname.startsWith('/katalog')) return { title: 'Katalog Dataset', section: 'Eksplorasi Data' };
  if (pathname.startsWith('/unduh')) return { title: 'Pusat Unduh Data', section: 'Eksplorasi Data' };
  if (pathname.startsWith('/simpul/') || pathname.startsWith('/simpul-jaringan/')) {
    return { title: 'Detail Simpul Jaringan', section: 'Simpul Jaringan' };
  }
  if (pathname.startsWith('/simpul')) return { title: 'Simpul Jaringan (JIGN)', section: 'Jaringan & Standar' };
  if (pathname.startsWith('/standar-data')) return { title: 'Standar Data Geospasial', section: 'Jaringan & Standar' };
  if (pathname.startsWith('/tools')) return { title: 'Tools & Utilitas GIS', section: 'Jaringan & Standar' };
  if (pathname.startsWith('/bantuan')) return { title: 'Pusat Bantuan', section: 'Dukungan' };
  if (pathname.startsWith('/kontak')) return { title: 'Kontak Kami', section: 'Dukungan' };
  if (pathname.startsWith('/profile')) return { title: 'Profil Pengguna', section: 'Akun' };
  if (pathname.startsWith('/login')) return { title: 'Masuk Akun', section: 'Autentikasi' };
  if (pathname.startsWith('/register')) return { title: 'Registrasi Akun', section: 'Autentikasi' };
  return { title: 'Ina-Geoportal', section: 'Portal Nasional' };
};

export const DesktopHeader: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();

  const [quickQuery, setQuickQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const meta = resolveRouteMeta(location.pathname);
  const isWebmap = location.pathname.startsWith('/webmap');

  useEffect(() => {
    setUserMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuery.trim()) return;
    navigate(`/katalog?q=${encodeURIComponent(quickQuery.trim())}`);
    setQuickQuery('');
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="hidden lg:flex h-16 sticky top-0 z-30 bg-white border-b border-slate-200/90 px-5 xl:px-6 items-center justify-between gap-3 xl:gap-4 select-none shrink-0">
      {/* Left: Page Title & Breadcrumb */}
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
          <Link to="/" className="hover:text-[#1777FF] font-medium transition-colors whitespace-nowrap shrink-0">
            Ina-Geoportal
          </Link>
          {meta.section && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 hidden xl:inline shrink-0" />
              <span className="text-slate-500 hidden xl:inline whitespace-nowrap shrink-0">{meta.section}</span>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="font-bold text-[#00162A] truncate">{meta.title}</span>
        </div>
      </div>

      {/* Right: Quick Search + Webmap CTA + Auth */}
      <div className="flex items-center gap-2.5 xl:gap-3 shrink-0">
        {/* Global Quick Search */}
        <form onSubmit={handleQuickSearch} className="relative w-48 xl:w-60 2xl:w-72">
          <div className="h-9 bg-slate-100/80 hover:bg-slate-100 focus-within:bg-white rounded-lg border border-slate-200/80 focus-within:border-[#1777FF] flex items-center px-3 transition-all">
            <Search className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Cari cepat dataset atau peta..."
              className="w-full bg-transparent text-xs text-[#1E1E1E] placeholder:text-slate-400 outline-none"
            />
          </div>
        </form>

        {/* Quick Webmap Shortcut (when not already on webmap) */}
        {!isWebmap && (
          <Link
            to="/webmap"
            className="h-9 px-3 xl:px-3.5 rounded-lg bg-[#1777FF]/10 hover:bg-[#1777FF]/15 text-[#1777FF] text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
          >
            <Map className="w-3.5 h-3.5" />
            <span>Peta Interaktif</span>
          </Link>
        )}

        {/* Institutional BIG badge */}
        <div
          className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50/70"
          title="Badan Informasi Geospasial"
        >
          <img src={bigLogo} alt="BIG" className="h-5 w-auto object-contain" />
          <span className="text-[11px] font-semibold text-slate-600">BIG RI</span>
        </div>

        {/* Auth Control */}
        {isAuthenticated && user ? (
          <div className="relative" ref={userMenuRef}>
            <button
              type="button"
              onClick={() => setUserMenuOpen((prev) => !prev)}
              className="h-9 flex items-center gap-2 pl-1.5 pr-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition-colors"
            >
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-[#1A3BAF] text-white flex items-center justify-center text-[11px] font-bold">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
              <span className="text-xs font-semibold text-[#1E1E1E] max-w-[110px] truncate">
                {user.name}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 animate-fadeIn">
                <div className="px-3.5 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#1E1E1E] truncate">{user.name}</p>
                  <p className="text-[11px] text-[#717171] truncate">{user.email}</p>
                </div>
                <Link
                  to="/profile"
                  className="flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#1A3BAF]"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Profil & Akun Saya</span>
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#1A3BAF]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Riwayat Unduhan</span>
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#1A3BAF]"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Dataset Tersimpan</span>
                </Link>
                <div className="border-t border-slate-100 mt-1 pt-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar Akun</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="h-9 px-3.5 rounded-lg border border-slate-200 hover:border-[#1777FF] text-xs font-semibold text-slate-700 hover:text-[#1777FF] flex items-center transition-colors"
            >
              Masuk
            </Link>
            <Link
              to="/register"
              className="h-9 px-3.5 rounded-lg bg-[#1777FF] hover:bg-[#1366DF] text-white text-xs font-semibold flex items-center shadow-xs transition-colors"
            >
              Daftar
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
