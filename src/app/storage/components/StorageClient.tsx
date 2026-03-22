'use client';

import React, { useState } from 'react';
import { HardDrive, FileText, Film, Image, Archive, Music, File, TrendingUp, Download, Eye, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { MOCK_FILES, formatBytes, formatMB, getRelativeTime } from '../../../data/mockData';

const STORAGE_TOTAL_MB = 25600; // 25 GB
const STORAGE_USED_MB = 13312;  // ~13 GB used

interface FileTypeBreakdown {
  type: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  sizeMB: number;
  count: number;
}

const FILE_TYPE_BREAKDOWN: FileTypeBreakdown[] = [
  { type: 'video', label: 'Videos', icon: <Film size={16} />, color: '#7C3AED', bg: 'rgba(124,58,237,0.12)', sizeMB: 7168, count: 2 },
  { type: 'archive', label: 'Archives', icon: <Archive size={16} />, color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', sizeMB: 3072, count: 3 },
  { type: 'image', label: 'Images', icon: <Image size={16} />, color: '#10B981', bg: 'rgba(16,185,129,0.12)', sizeMB: 1536, count: 5 },
  { type: 'document', label: 'Documents', icon: <FileText size={16} />, color: '#0066FF', bg: 'rgba(0,102,255,0.12)', sizeMB: 1024, count: 8 },
  { type: 'audio', label: 'Audio', icon: <Music size={16} />, color: '#00D4FF', bg: 'rgba(0,212,255,0.12)', sizeMB: 256, count: 2 },
  { type: 'other', label: 'Other', icon: <File size={16} />, color: '#94A3B8', bg: 'rgba(148,163,184,0.12)', sizeMB: 256, count: 4 },
];

const TYPE_MAP: Record<string, string> = {
  mp4: 'video', mov: 'video',
  zip: 'archive', rar: 'archive',
  jpg: 'image', jpeg: 'image', png: 'image', gif: 'image',
  pdf: 'document', docx: 'document', doc: 'document', pptx: 'document', xlsx: 'document', xls: 'document', txt: 'document',
  mp3: 'audio',
};

function getTypeInfo(ext: string) {
  const type = TYPE_MAP[ext?.toLowerCase()] || 'other';
  return FILE_TYPE_BREAKDOWN.find((t) => t.type === type) || FILE_TYPE_BREAKDOWN[FILE_TYPE_BREAKDOWN.length - 1];
}

function StorageBar({ breakdown }: { breakdown: FileTypeBreakdown[] }) {
  const total = breakdown.reduce((sum, t) => sum + t.sizeMB, 0);
  return (
    <div className="w-full h-3 rounded-full overflow-hidden flex" style={{ background: '#1E2D45' }}>
      {breakdown.map((t) => (
        <div
          key={t.type}
          className="h-full transition-all duration-700"
          style={{ width: `${(t.sizeMB / STORAGE_TOTAL_MB) * 100}%`, background: t.color }}
          title={`${t.label}: ${formatMB(t.sizeMB)}`}
        />
      ))}
      {/* Free space */}
      <div className="h-full flex-1" style={{ background: 'transparent' }} />
    </div>
  );
}

export default function StorageClient() {
  const [sortBy, setSortBy] = useState<'size' | 'name' | 'date'>('size');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [expandedType, setExpandedType] = useState<string | null>(null);

  const usedPercent = (STORAGE_USED_MB / STORAGE_TOTAL_MB) * 100;
  const freeGB = ((STORAGE_TOTAL_MB - STORAGE_USED_MB) / 1024).toFixed(1);

  const sortedFiles = [...MOCK_FILES].sort((a, b) => {
    let cmp = 0;
    if (sortBy === 'size') cmp = a.size - b.size;
    else if (sortBy === 'name') cmp = a.displayName.localeCompare(b.displayName);
    else cmp = new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
    return sortDir === 'desc' ? -cmp : cmp;
  });

  function toggleSort(field: 'size' | 'name' | 'date') {
    if (sortBy === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortBy(field); setSortDir('desc'); }
  }

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {/* ── Main Storage Card ── */}
      <div className="rounded-2xl p-6" style={{ background: 'rgba(26,34,53,0.7)', border: '1px solid #1E2D45' }}>
        <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <HardDrive size={18} style={{ color: '#0066FF' }} />
              <h2 className="text-lg font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>Storage Overview</h2>
            </div>
            <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>Pro Plan — 25 GB total storage</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: 'rgba(0,102,255,0.12)', border: '1px solid rgba(0,102,255,0.25)' }}>
            <span className="w-2 h-2 rounded-full bg-[#0066FF]" />
            <span className="text-xs font-semibold" style={{ color: '#60A5FA', fontFamily: 'DM Sans, sans-serif' }}>Pro Plan</span>
          </div>
        </div>

        {/* Big usage display */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="col-span-3 md:col-span-1 flex flex-col items-center justify-center p-6 rounded-xl" style={{ background: 'rgba(10,15,30,0.5)', border: '1px solid #1E2D45' }}>
            {/* Circular progress */}
            <div className="relative w-28 h-28 mb-3">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#1E2D45" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="40" fill="none"
                  stroke="url(#storageGrad)" strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - usedPercent / 100)}`}
                  style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)' }}
                />
                <defs>
                  <linearGradient id="storageGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0066FF" />
                    <stop offset="100%" stopColor="#00D4FF" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-black" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>{usedPercent.toFixed(0)}%</span>
                <span className="text-[10px]" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>used</span>
              </div>
            </div>
            <p className="text-xs text-center" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
              <span className="font-bold text-white">{formatMB(STORAGE_USED_MB)}</span> of <span className="font-bold text-white">25 GB</span>
            </p>
          </div>

          <div className="col-span-3 md:col-span-2 grid grid-cols-2 gap-3">
            {[
              { label: 'Used', value: formatMB(STORAGE_USED_MB), sub: `${usedPercent.toFixed(1)}% of 25 GB`, color: '#0066FF', icon: <HardDrive size={16} /> },
              { label: 'Available', value: `${freeGB} GB`, sub: `${(100 - usedPercent).toFixed(1)}% free`, color: '#10B981', icon: <TrendingUp size={16} /> },
              { label: 'Total Files', value: `${MOCK_FILES.length}`, sub: 'across all types', color: '#7C3AED', icon: <File size={16} /> },
              { label: 'Max Storage', value: '25 GB', sub: 'Pro plan limit', color: '#F59E0B', icon: <HardDrive size={16} /> },
            ].map((stat) => (
              <div key={stat.label} className="p-4 rounded-xl flex flex-col gap-1" style={{ background: 'rgba(10,15,30,0.5)', border: '1px solid #1E2D45' }}>
                <div className="flex items-center gap-1.5 mb-1">
                  <span style={{ color: stat.color }}>{stat.icon}</span>
                  <span className="text-xs" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{stat.label}</span>
                </div>
                <span className="text-xl font-black" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>{stat.value}</span>
                <span className="text-[11px]" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>{stat.sub}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Segmented storage bar */}
        <div className="mb-3">
          <StorageBar breakdown={FILE_TYPE_BREAKDOWN} />
        </div>
        <div className="flex flex-wrap gap-3">
          {FILE_TYPE_BREAKDOWN.map((t) => (
            <div key={t.type} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: t.color }} />
              <span className="text-xs" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{t.label}</span>
              <span className="text-xs font-mono" style={{ color: t.color, fontFamily: 'JetBrains Mono, monospace' }}>{formatMB(t.sizeMB)}</span>
            </div>
          ))}
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#1E2D45' }} />
            <span className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>Free</span>
            <span className="text-xs font-mono" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>{freeGB} GB</span>
          </div>
        </div>
      </div>

      {/* ── File Type Breakdown ── */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(26,34,53,0.7)', border: '1px solid #1E2D45' }}>
        <div className="px-6 py-4 border-b" style={{ borderColor: '#1E2D45' }}>
          <h3 className="text-base font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>Storage by File Type</h3>
        </div>
        <div className="divide-y" style={{ borderColor: '#1E2D45' }}>
          {FILE_TYPE_BREAKDOWN.map((t) => {
            const pct = (t.sizeMB / STORAGE_TOTAL_MB) * 100;
            const isExpanded = expandedType === t.type;
            const typeFiles = sortedFiles.filter((f) => (TYPE_MAP[f.ext?.toLowerCase()] || 'other') === t.type);
            return (
              <div key={t.type}>
                <button
                  className="w-full flex items-center gap-4 px-6 py-4 hover:bg-[#111827] transition-colors duration-100 text-left"
                  onClick={() => setExpandedType(isExpanded ? null : t.type)}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: t.bg, color: t.color }}>
                    {t.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>{t.label}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{t.count} files</span>
                        <span className="text-sm font-bold font-mono" style={{ color: t.color, fontFamily: 'JetBrains Mono, monospace' }}>{formatMB(t.sizeMB)}</span>
                      </div>
                    </div>
                    <div className="w-full h-1.5 rounded-full" style={{ background: '#1E2D45' }}>
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: t.color }} />
                    </div>
                  </div>
                  <div style={{ color: '#4B5563' }}>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </div>
                </button>
                {isExpanded && typeFiles.length > 0 && (
                  <div className="px-6 pb-4" style={{ background: 'rgba(10,15,30,0.3)' }}>
                    <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #1E2D45' }}>
                      {typeFiles.map((file, idx) => (
                        <div
                          key={file.id}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-[#111827] transition-colors duration-100"
                          style={{ borderTop: idx > 0 ? '1px solid #1E2D45' : 'none' }}
                        >
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: t.bg, color: t.color }}>
                            {t.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium truncate" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>{file.displayName}</p>
                            <p className="text-[10px]" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>{file.name}</p>
                          </div>
                          <div className="flex items-center gap-4 flex-shrink-0">
                            <span className="text-xs font-mono" style={{ color: t.color, fontFamily: 'JetBrains Mono, monospace' }}>{formatBytes(file.size)}</span>
                            <span className="text-[10px]" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>{getRelativeTime(file.uploadedAt)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── All Files Detail Table ── */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(26,34,53,0.7)', border: '1px solid #1E2D45' }}>
        <div className="px-6 py-4 border-b flex items-center justify-between flex-wrap gap-3" style={{ borderColor: '#1E2D45' }}>
          <h3 className="text-base font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>All Files — Storage Details</h3>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>Sort by:</span>
            {(['size', 'name', 'date'] as const).map((field) => (
              <button
                key={field}
                onClick={() => toggleSort(field)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-150"
                style={{
                  background: sortBy === field ? 'rgba(0,102,255,0.15)' : 'rgba(26,34,53,0.6)',
                  color: sortBy === field ? '#60A5FA' : '#94A3B8',
                  border: `1px solid ${sortBy === field ? 'rgba(0,102,255,0.3)' : '#1E2D45'}`,
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                {field.charAt(0).toUpperCase() + field.slice(1)}
                {sortBy === field && (sortDir === 'desc' ? <ChevronDown size={10} /> : <ChevronUp size={10} />)}
              </button>
            ))}
          </div>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-12 gap-2 px-6 py-2.5 text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563', borderBottom: '1px solid #1E2D45', fontFamily: 'DM Sans, sans-serif' }}>
          <div className="col-span-5">File</div>
          <div className="col-span-2 text-right">Size</div>
          <div className="col-span-2 text-center hidden md:block">Visibility</div>
          <div className="col-span-1 text-center hidden md:flex items-center justify-center gap-1"><Eye size={10} /></div>
          <div className="col-span-1 text-center hidden md:flex items-center justify-center gap-1"><Download size={10} /></div>
          <div className="col-span-2 text-right">Uploaded</div>
        </div>

        <div className="divide-y" style={{ borderColor: '#1E2D45' }}>
          {sortedFiles.map((file) => {
            const typeInfo = getTypeInfo(file.ext);
            return (
              <div
                key={file.id}
                className="grid grid-cols-12 gap-2 px-6 py-3.5 items-center hover:bg-[#111827] transition-colors duration-100"
              >
                {/* File info */}
                <div className="col-span-5 flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: typeInfo.bg, color: typeInfo.color }}>
                    {typeInfo.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>{file.displayName}</p>
                    <p className="text-[10px] truncate" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>.{file.ext}</p>
                  </div>
                </div>

                {/* Size */}
                <div className="col-span-2 text-right">
                  <span className="text-xs font-bold font-mono" style={{ color: typeInfo.color, fontFamily: 'JetBrains Mono, monospace' }}>{formatBytes(file.size)}</span>
                </div>

                {/* Visibility */}
                <div className="col-span-2 text-center hidden md:block">
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: file.visibility === 'public' ? 'rgba(16,185,129,0.12)' : 'rgba(148,163,184,0.1)',
                      color: file.visibility === 'public' ? '#10B981' : '#94A3B8',
                      border: `1px solid ${file.visibility === 'public' ? 'rgba(16,185,129,0.2)' : 'rgba(148,163,184,0.15)'}`,
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  >
                    {file.visibility}
                  </span>
                </div>

                {/* Views */}
                <div className="col-span-1 text-center hidden md:block">
                  <span className="text-xs" style={{ color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>{file.views}</span>
                </div>

                {/* Downloads */}
                <div className="col-span-1 text-center hidden md:block">
                  <span className="text-xs" style={{ color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>{file.downloads}</span>
                </div>

                {/* Date */}
                <div className="col-span-2 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Clock size={10} style={{ color: '#4B5563' }} />
                    <span className="text-[10px]" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>{getRelativeTime(file.uploadedAt)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer summary */}
        <div className="px-6 py-4 flex items-center justify-between" style={{ borderTop: '1px solid #1E2D45', background: 'rgba(10,15,30,0.3)' }}>
          <span className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>{MOCK_FILES.length} files total</span>
          <span className="text-xs font-bold font-mono" style={{ color: '#0066FF', fontFamily: 'JetBrains Mono, monospace' }}>
            {formatMB(STORAGE_USED_MB)} / 25 GB used
          </span>
        </div>
      </div>
    </div>
  );
}
