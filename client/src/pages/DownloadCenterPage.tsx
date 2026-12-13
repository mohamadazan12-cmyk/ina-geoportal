import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search, Database, FolderDown, X, Download, AlertCircle } from 'lucide-react';
import { datasetService } from '../services/datasetService';
import { Dataset } from '../types/dataset';
import { DownloadModal } from '../components/catalog/DownloadModal';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Badge } from '../components/common/Badge';
import { useAuthStore } from '../store/useAuthStore';
import { DatasetPreview } from '../components/catalog/DatasetPreview';

export const DownloadCenterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDatasetForDownload, setSelectedDatasetForDownload] = useState<Dataset | null>(null);
  const { isAuthenticated } = useAuthStore();

  // Fetch real datasets from server
  const { data: datasetResult, isLoading, isError, refetch } = useQuery({
    queryKey: ['downloadDatasets'],
    queryFn: () => datasetService.getDatasets({ limit: 20 }),
  });

  const mergedItems = datasetResult?.data || [];

  // Auto-open download modal if returned from login
  useEffect(() => {
    const autoDownloadId = searchParams.get('autoDownload');
    if (autoDownloadId && mergedItems.length > 0) {
      const match = mergedItems.find((d) => d.id === autoDownloadId);
      if (match) {
        setSelectedDatasetForDownload(match);
      }
    }
  }, [searchParams, mergedItems]);

  const filteredItems = mergedItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.abstract && item.abstract.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8 select-none flex flex-col">
      {/* Title Header (exact Figma 86:1468 "Unduh Data") */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 md:mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1E1E1E] tracking-tight">
            Unduh Data Geospasial
          </h1>
          <p className="text-xs md:text-sm text-[#717171] mt-0.5">
            Pusat pengunduhan berkas GeoJSON dari katalog data geospasial
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-[#1A3BAF] text-xs font-semibold w-fit">
          <FolderDown className="w-4 h-4" />
          <span>{filteredItems.length} Data Tersedia</span>
        </div>
      </div>

      {/* Search Input Bar (Figma Frame 86:1432) */}
      <div className="relative w-full max-w-2xl mb-6">
        <div className="w-full h-11 md:h-12 bg-white rounded-xl border border-slate-200 flex items-center px-4 shadow-xs focus-within:ring-2 focus-within:ring-[#1A3BAF] focus-within:border-transparent transition-all">
          <Search className="w-4 h-4 md:w-5 md:h-5 text-[#1A3BAF] mr-2.5 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari data unduhan geospasial, lembar peta, atau format..."
            className="flex-1 bg-transparent text-[#1E1E1E] placeholder-[#717171] text-xs md:text-sm outline-none pr-2"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Download Items List (Frame 54 in Figma 86:1343) */}
      {isLoading ? (
        <div className="py-24">
          <LoadingSpinner label="Memuat daftar data unduhan..." />
        </div>
      ) : isError ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-rose-200 my-4 shadow-xs">
          <AlertCircle className="w-9 h-9 text-rose-500 mx-auto mb-2" />
          <p className="font-bold text-base text-[#1E1E1E]">Daftar Data Gagal Dimuat</p>
          <p className="text-xs text-[#717171] mt-1">Katalog sedang tidak tersedia. Coba muat ulang daftar data.</p>
          <button type="button" onClick={() => refetch()} className="mt-4 px-4 py-2 rounded-lg bg-[#1A3BAF] text-white text-xs font-semibold">Coba Lagi</button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 my-4 shadow-xs">
          <Search className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="font-bold text-base text-[#1E1E1E]">Data Tidak Ditemukan</p>
          <p className="text-xs text-[#717171] mt-1">Coba sesuaikan kata kunci pencarian Anda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
          {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                className="w-full bg-white rounded-2xl p-4 shadow-xs border border-slate-200/80 flex flex-col justify-between gap-3.5 transition-all hover:shadow-md hover:border-[#1A3BAF]/30 animate-cardIn"
                style={{ animationDelay: `${Math.min(idx, 6) * 45}ms` }}
              >
                <div className="space-y-3">
                  {/* Map Preview Image */}
                  <div className="relative w-full h-[160px] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                    <DatasetPreview dataset={item} />
                    <div className="absolute top-2 left-2 flex items-center gap-1.5">
                      <Badge variant={item.accessType === 'restricted' ? 'restricted' : 'public'}>
                        {item.accessType.toUpperCase()}
                      </Badge>
                      <span className="bg-black/60 backdrop-blur-sm text-white px-2 py-0.5 rounded-full text-[10px] font-medium">
                        {item.year || 2024}
                      </span>
                    </div>
                  </div>

                  {/* Title & metadata */}
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1A3BAF] flex items-center justify-center shrink-0 mt-0.5">
                      <Database className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm md:text-base text-[#1E1E1E] leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#717171] mt-1">
                        Berkas: <span className="font-semibold text-slate-700">GeoJSON (.json)</span>
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Diunduh {item.downloadCount || 120}x • BIG Indonesia
                      </p>
                    </div>
                  </div>
                </div>

                {/* Download Button */}
                <button
                  type="button"
                  onClick={() => setSelectedDatasetForDownload(item)}
                  className="w-full h-11 bg-[#1A3BAF] hover:bg-[#153096] text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-2 shadow-sm active:scale-98 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>{item.accessType === 'restricted' && !isAuthenticated ? 'Masuk untuk Mengunduh' : 'Unduh Berkas'}</span>
                </button>
              </div>
          ))}
        </div>
      )}

      {/* Download Modal */}
      <DownloadModal
        dataset={selectedDatasetForDownload}
        isOpen={Boolean(selectedDatasetForDownload)}
        onClose={() => setSelectedDatasetForDownload(null)}
      />
    </div>
  );
};
