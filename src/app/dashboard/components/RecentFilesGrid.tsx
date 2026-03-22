'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FileText, Image, Film, Archive, Table2, Presentation, File, Download, Eye, MoreHorizontal, Lock, Globe, Copy, Check } from 'lucide-react';
import { MOCK_FILES, getRelativeTime, formatBytes, getFileTypeInfo } from '../../../data/mockData';
import Icon from '../../../components/ui/AppIcon';


const RECENT_FILES = MOCK_FILES.slice(0, 6);

function FileTypeIcon({ ext, size = 20 }: { ext: string; size?: number }) {
  const info = getFileTypeInfo(ext);
  const icons: Record<string, React.ElementType> = {
    pdf: FileText,
    jpg: Image,
    jpeg: Image,
    png: Image,
    mp4: Film,
    zip: Archive,
    rar: Archive,
    xlsx: Table2,
    xls: Table2,
    pptx: Presentation,
    docx: FileText,
    doc: FileText,
    default: File,
  };
  const Icon = icons[ext?.toLowerCase()] || icons.default;
  return (
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: info.bg }}
    >
      <Icon size={size} style={{ color: info.color }} />
    </div>
  );
}

export default function RecentFilesGrid() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  function handleCopyLink(fileId: string, shareLink: string | null) {
    if (!shareLink) return;
    navigator.clipboard.writeText(`https://${shareLink}`).catch(() => {});
    setCopiedId(fileId);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
          Recent Files
        </h2>
        <Link
          href="/my-files"
          className="text-sm font-medium transition-colors duration-150 hover:text-white"
          style={{ color: '#0066FF', fontFamily: 'DM Sans, sans-serif' }}
        >
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
        {RECENT_FILES.map((file) => {
          const info = getFileTypeInfo(file.ext);
          const isHovered = hoveredId === file.id;
          const isCopied = copiedId === file.id;
          return (
            <div
              key={`recent-${file.id}`}
              className="glass-card p-4 file-card-hover cursor-pointer group relative"
              onMouseEnter={() => setHoveredId(file.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Top row */}
              <div className="flex items-start gap-3 mb-3">
                <FileTypeIcon ext={file.ext} size={20} />
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold truncate"
                    style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
                    title={file.displayName}
                  >
                    {file.displayName}
                  </p>
                  <p className="text-xs truncate mt-0.5" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
                    {file.name}
                  </p>
                </div>
                {/* Visibility badge */}
                <span
                  className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 flex-shrink-0"
                  style={{
                    background: file.visibility === 'public' ? 'rgba(16,185,129,0.12)' : 'rgba(148,163,184,0.1)',
                    color: file.visibility === 'public' ? '#10B981' : '#94A3B8',
                    borderRadius: '999px',
                  }}
                >
                  {file.visibility === 'public' ? <Globe size={9} /> : <Lock size={9} />}
                  {file.visibility === 'public' ? 'Public' : 'Private'}
                </span>
              </div>

              {/* Metadata */}
              <div className="flex items-center gap-3 text-[11px] mb-3" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatBytes(file.size)}</span>
                <span>·</span>
                <span>{getRelativeTime(file.uploadedAt)}</span>
                {file.downloads > 0 && (
                  <>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Download size={10} />
                      {file.downloads}
                    </span>
                  </>
                )}
              </div>

              {/* Tags */}
              {file.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {file.tags.slice(0, 3).map((tag) => (
                    <span
                      key={`tag-${file.id}-${tag}`}
                      className="text-[10px] px-2 py-0.5"
                      style={{
                        background: 'rgba(0,102,255,0.08)',
                        color: '#60A5FA',
                        borderRadius: '999px',
                        fontFamily: 'DM Sans, sans-serif',
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Action row — visible on hover */}
              <div
                className="flex items-center gap-2 pt-3 border-t border-[#1E2D45] transition-all duration-200"
                style={{ opacity: isHovered ? 1 : 0, transform: isHovered ? 'translateY(0)' : 'translateY(4px)' }}
              >
                <Link
                  href={`/file/${file.id}`}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 hover:bg-[#111827]"
                  style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
                >
                  <Eye size={13} />
                  View
                </Link>
                {file.shareLink && (
                  <button
                    onClick={() => handleCopyLink(file.id, file.shareLink)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150"
                    style={{
                      background: isCopied ? 'rgba(16,185,129,0.12)' : 'rgba(0,102,255,0.1)',
                      color: isCopied ? '#10B981' : '#60A5FA',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    {isCopied ? 'Copied!' : 'Copy Link'}
                  </button>
                )}
                <button
                  className="p-1.5 rounded-lg transition-all duration-150 hover:bg-[#111827]"
                  style={{ color: '#4B5563' }}
                  title="More options"
                >
                  <MoreHorizontal size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}