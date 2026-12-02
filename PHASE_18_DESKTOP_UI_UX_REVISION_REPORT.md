# PHASE 18 — DESKTOP UI/UX REVISION REPORT
## Ina-Geoportal Web App Redesign v2.0

**Branch:** `revisi_dekstop` (checked before editing; no team changes removed; not committed/pushed/deployed)  
**Date:** 2026-12-02  
**Scope:** Desktop (`>= 1024px`) navigation shell, consistent desktop header, collapsible left vertical sidebar, and cross-route layout refinement aligned with 10 reference portal screenshots (`https://tanahair.indonesia.go.id/portal-web/`) while preserving Figma mobile (`< 768px`) and tablet (`768px–1023px`) designs.

---

## 1. Reference Screenshot Analysis (`Cuplikan layar 2026-12-02 *.png`)

All 10 desktop reference screenshots fetched from `origin/main` were inspected to map navigation, layout hierarchy, and functional modules:

1. `135051.png` (Beranda / Portal Web): Collapsible left vertical sidebar with active state indicator, top header bar, hero banner with search, and categorized thematic/service sections.
2. `135150.png` (Webmap / Penjelajah Peta): Full-viewport map canvas paired with the left sidebar, floating search bar, and right-side map controls.
3. `135206.png` (Katalog Dataset): Left sidebar navigation, top search/breadcrumb context, filter panel, and multi-column dataset cards.
4. `135255.png` (Detail Dataset): Metadata overview, spatial preview, format/access badges, and action buttons.
5. `135303.png` (Simpul Jaringan): Directory header, institution category tabs, search & status filter, and multi-column node cards.
6. `135319.png` (Unduh Data): Download center search bar and multi-column download cards.
7. `135332.png` (Standar Data Geospasial): Search, priority/non-priority tabs, grid/list toggle, and document cards.
8. `135343.png` (Tools GIS): GIS utility cards (Palapa, Metadata Editor, QGIS Plugin) and interactive coordinate converter.
9. `135351.png` (Kontak Kami & Bantuan): Clean institutional contact layout, helpdesk form, and expandable user guides without mobile-only back buttons on desktop.
10. `135404.png` (Login / Registrasi & Profil Pengguna): Centered auth card and user profile dashboard with download history & bookmarks.

---

## 2. Implemented Changes

### 2.1 Desktop Navigation Shell (`>= 1024px`)
- **`client/src/components/layout/DesktopSidebar.tsx` (New)**
  - Collapsible left vertical sidebar (`248px` expanded / `72px` collapsed, persisted in `localStorage` under `ina_desktop_sidebar_collapsed`).
  - Grouped navigation sections:
    - *Navigasi Utama*: Beranda (`/`), Webmap Peta (`/webmap`), Katalog Dataset (`/katalog`), Unduh Data (`/unduh`).
    - *Jaringan & Standar*: Simpul Jaringan (`/simpul`), Standar Data (`/standar-data`), Tools GIS (`/tools`).
    - *Dukungan*: Pusat Bantuan (`/bantuan`), Kontak Kami (`/kontak`).
  - Active left-bar indicator, brand emblem (`garuda_pancasila.png` / `logo_geospasial.png`), hover tooltips when collapsed, and bottom user/auth quick card.
  - Emits window `resize` event after toggle in `AppLayout` so Leaflet Webmap (`map.invalidateSize()`) adapts smoothly.

- **`client/src/components/layout/DesktopHeader.tsx` (New)**
  - Consistent `64px` sticky top header on desktop (`lg:flex`) across all routes.
  - Dynamic route breadcrumb & page title (`Ina-Geoportal > Section > Page Title`).
  - Global quick search bar (submits to `/katalog?q=...`), quick `Peta Interaktif` shortcut (hidden when already on `/webmap`), `BIG RI` institutional badge, and auth/user dropdown menu.

- **`client/src/components/layout/AppLayout.tsx` (Updated)**
  - Mobile (`< 768px`): Preserves `FigmaHeader`, `max-w-[430px]` container, and sticky `FigmaBottomNav`.
  - Tablet (`768px–1023px`): Uses `DesktopNavbar` (`hidden md:block lg:hidden`) + `Footer`.
  - Desktop (`>= 1024px`): Uses `DesktopSidebar` + `DesktopHeader` + `Outlet` + `Footer` (non-webmap routes), with `lg:h-[calc(100vh-64px)]` for `/webmap`.
  - Added `overflow-x-hidden` on root wrapper to prevent horizontal scroll bleed.

### 2.2 Page-Level Desktop & Responsive Refinements
- **`client/src/pages/HomePage.tsx`**:
  - Preserved `Pencarian Data` and `Info Simpul Jaringan` tab switcher; replaced fixed `w-[171px]` tab buttons with `flex-1 md:w-[200px]` for clean `360px` mobile fit.
  - Fixed popular tags row (`flex-wrap`) so tags wrap cleanly on `768px` tablet without clipping.
  - Added Desktop *Eksplorasi Tema Geospasial* 6-card quick-access strip (`hidden lg:block`) linking directly to `/katalog?q=...`.
- **`client/src/pages/CatalogPage.tsx`**:
  - Added desktop result summary bar & removable active filter chips (`Kata kunci`, `Kategori`, `Format`, `Akses`) above the dataset grid.
- **`client/src/pages/BantuanPage.tsx`, `KontakKamiPage.tsx`, `StandarDataPage.tsx`, `ToolsGISPage.tsx`**:
  - Scoped mobile-only `/lainnya` back button with `lg:hidden` so desktop users navigate cleanly via the left sidebar and header breadcrumb.

---

## 3. Verification Results

### 3.1 Build, Typecheck & Automated Tests
- **Full Root Production Build (`npm run build`)**: **Passed** (`typecheck:api` + `server` Prisma generate, `tsc`, `copy-assets` + `client` `tsc && vite build`, 2144 modules transformed in 20.76s).
- **API Typecheck (`npm run typecheck:api`)**: **Passed** (0 errors).
- **Client Test Suite (`npm test --workspace=client`)**: **66/66 tests passed** across 5 test files (`mobileLayout.test.ts`, `locationSearch.test.ts`, `phase14Provider.test.ts`, `authAndDownload.test.ts`, `workflow.test.ts`).
- **Server Test Suite (`npm test --workspace=server`)**: **251/260 tests passed** (7/11 test files fully passed; 9 pre-existing failures in `phase16_2.test.ts`, `phase16_4.test.ts`, `phase16_7.test.ts` due to 126 MB `ds-jalan-nasional` R2/BBOX timeouts and `phase17_1.test.ts` due to live Neon row-count assertions `7 vs 5` and `345 vs 328`, unrelated to frontend UI/UX changes).
- **Note on local preview API**: In static `vite preview` (without the Express backend running on port 3001), `/api/v1/*` requests return `ECONNREFUSED` / 500, which is expected for standalone frontend preview; all backend routes, Prisma/Neon PostgreSQL, R2 storage, and auth logic were left untouched.

### 3.2 Viewport & Implementation Screenshots (`docs/phase18-screenshots/`)
Captured via headless Microsoft Edge (`vite preview` on `http://localhost:4173`):
- Desktop `1366x768`: `desktop-1366-home.png`, `desktop-1366-katalog.png`, `desktop-1366-webmap.png`, `desktop-1366-simpul.png`, `desktop-1366-unduh.png`, `desktop-1366-standar.png`, `desktop-1366-tools.png`, `desktop-1366-bantuan.png`, `desktop-1366-kontak.png`, `desktop-1366-login.png`
- Desktop `1024x768` & `1920x1080`: `desktop-1024-home.png`, `desktop-1920-home.png`
- Tablet `768x1024`: `tablet-768-home.png`
- Mobile `360x800`, `390x844`, `430x932`: `mobile-360-home.png`, `mobile-390-home.png`, `mobile-430-katalog.png`

---

## 4. Modified & Created Files
- Created: `client/src/components/layout/DesktopSidebar.tsx`
- Created: `client/src/components/layout/DesktopHeader.tsx`
- Created: `docs/phase18-screenshots/*.png` (16 screenshots)
- Created: `PHASE_18_DESKTOP_UI_UX_REVISION_REPORT.md`
- Modified: `client/src/components/layout/AppLayout.tsx`
- Modified: `client/src/pages/HomePage.tsx`
- Modified: `client/src/pages/CatalogPage.tsx`
- Modified: `client/src/pages/BantuanPage.tsx`
- Modified: `client/src/pages/KontakKamiPage.tsx`
- Modified: `client/src/pages/StandarDataPage.tsx`
- Modified: `client/src/pages/ToolsGISPage.tsx`
