import React from 'react';
import { Layers3, Map } from 'lucide-react';
import { Dataset } from '../../types/dataset';

interface DatasetPreviewProps {
  dataset: Dataset;
}

export const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  const format = dataset.formatList?.split(',')[0]?.trim() || 'Data spasial';

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#e7f3ef] via-[#edf4f7] to-[#dbe9f2]" aria-hidden="true">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(#9dbbb7 1px, transparent 1px), linear-gradient(90deg, #9dbbb7 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
        <path d="M-15 108 C34 73 67 116 112 82 S194 36 235 75 S296 111 340 61" stroke="#ffffff" strokeWidth="18" opacity=".78" />
        <path d="M-15 108 C34 73 67 116 112 82 S194 36 235 75 S296 111 340 61" stroke="#77a8b4" strokeWidth="2" strokeDasharray="5 5" opacity=".7" />
        <path d="M-10 35 C40 54 70 20 112 37 S183 82 225 46 S295 19 330 33" stroke="#86c8ad" strokeWidth="4" opacity=".8" />
        <path d="M35 172 C72 135 115 154 140 119 S212 111 250 151" stroke="#86c8ad" strokeWidth="4" opacity=".8" />
        <circle cx="112" cy="82" r="6" fill="#1A3BAF" stroke="white" strokeWidth="3" />
      </svg>
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-white/80 bg-white/90 px-3 py-2 text-[#234668] shadow-sm backdrop-blur-sm">
        <span className="flex min-w-0 items-center gap-2 text-xs font-semibold"><Map className="h-4 w-4 shrink-0" /> <span className="truncate">Ilustrasi data geospasial</span></span>
        <span className="ml-2 flex shrink-0 items-center gap-1 text-[10px] font-medium text-slate-500"><Layers3 className="h-3 w-3" />{format}</span>
      </div>
    </div>
  );
};
