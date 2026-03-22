'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileText, Image, Film, Archive, Table2, File,
  Download, Trash2, Edit2, Globe, Lock, Copy, Check,
  MoreHorizontal, ExternalLink
} from 'lucide-react';
import { formatBytes, getRelativeTime, getFileTypeInfo } from '../../../data/mockData';
import Icon from '../../../components/ui/AppIcon';


function FileTypeIcon({ ext }: { ext: string }) {
  const info = getFileTypeInfo(ext);
  const icons: Record<string, React.ElementType> = {
    pdf: FileText, jpg: Image, jpeg: Image, png: Image,
    mp4: Film, zip: Archive, rar: Archive, xlsx: Table2,
    xls: Table2, pptx: FileText, docx: FileText, doc: FileText,
    default: File,
  };
  const Icon = icons[ext?.toLowerCase()] || icons.default;
  return (
    <div
      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: info.bg }}
    >
      <Icon size={16} style={{ color: info.color }} />
    </div>
  );
}

interface FileListRowProps {
  file: {
    id: string;
    name: string;
    displayName: string;
    ext: string;
    size: number;
    visibility: string;
    shareLink: string | null;
    tags: string[];
    uploadedAt: string;
    downloads: number;
    views: number;
  };
  selected: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleVisibility: (id: string) => void;
}

export default function FileListRow({ file, selected, onSelect, onDelete, onToggleVisibility }: FileListRowProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  function handleCopyLink() {
    if (!file.shareLink) return;
    navigator.clipboard.writeText(`https://${file.shareLink}`).catch(() => {});
    setCopiedLink(true);
    setMenuOpen(false);
    setTimeout(() => setCopiedLink(false), 2000);
  }

  return (
    <div
      className="flex items-center gap-4 px-4 py-3 rounded-xl group transition-all duration-150 hover:bg-[#111827] relative"
      style={{
        background: selected ? 'rgba(0,102,255,0.06)' : 'transparent',
        outline: selected ? '1px solid rgba(0,102,255,0.2)' : 'none',
        outlineOffset: '-1px',
      }}
    >
      {/* Checkbox */}
      <button
        onClick={() => onSelect(file.id)}
        className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-150"
        style={{
          background: selected ? '#0066FF' : 'rgba(10,15,30,0.8)',
          border: selected ? '2px solid #0066FF' : '2px solid #1E2D45',
        }}
      >
        {selected && <Check size={11} style={{ color: 'white' }} />}
      </button>

      {/* Icon */}
      <FileTypeIcon ext={file.ext} />

      {/* Name + filename */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
          {file.displayName}
        </p>
        <p className="text-[11px] truncate" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
          {file.name}
        </p>
      </div>

      {/* Tags — hidden on small */}
      <div className="hidden xl:flex gap-1 flex-shrink-0">
        {file.tags.slice(0, 2).map((tag) => (
          <span
            key={`ltag-${file.id}-${tag}`}
            className="text-[10px] px-2 py-0.5"
            style={{ background: 'rgba(0,102,255,0.08)', color: '#60A5FA', borderRadius: '999px', fontFamily: 'DM Sans, sans-serif' }}
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Visibility */}
      <button
        onClick={() => onToggleVisibility(file.id)}
        className="flex-shrink-0 flex items-center gap-1 text-[10px] font-semibold px-2 py-1 transition-all duration-150 hover:opacity-80"
        style={{
          background: file.visibility === 'public' ? 'rgba(16,185,129,0.12)' : 'rgba(148,163,184,0.1)',
          color: file.visibility === 'public' ? '#10B981' : '#94A3B8',
          borderRadius: '999px',
        }}
        title={`Click to make ${file.visibility === 'public' ? 'private' : 'public'}`}
      >
        {file.visibility === 'public' ? <Globe size={9} /> : <Lock size={9} />}
        {file.visibility === 'public' ? 'Public' : 'Private'}
      </button>

      {/* Size */}
      <span className="text-xs flex-shrink-0 w-16 text-right" style={{ color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace', fontVariantNumeric: 'tabular-nums' }}>
        {formatBytes(file.size)}
      </span>

      {/* Downloads */}
      <span className="text-xs flex-shrink-0 w-12 text-center" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace', fontVariantNumeric: 'tabular-nums' }}>
        {file.downloads} ↓
      </span>

      {/* Date */}
      <span className="text-xs flex-shrink-0 w-20 text-right hidden lg:block" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
        {getRelativeTime(file.uploadedAt)}
      </span>

      {/* Actions — show on hover */}
      <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        <Link
          href={`/file/${file.id}`}
          className="p-1.5 rounded-lg hover:bg-[#1A2235] transition-colors duration-100"
          style={{ color: '#94A3B8' }}
          title="View file details"
        >
          <ExternalLink size={14} />
        </Link>
        <button
          className="p-1.5 rounded-lg hover:bg-[#1A2235] transition-colors duration-100"
          style={{ color: '#94A3B8' }}
          title="Download file"
        >
          <Download size={14} />
        </button>
        {file.shareLink && (
          <button
            onClick={handleCopyLink}
            className="p-1.5 rounded-lg transition-colors duration-100"
            style={{ color: copiedLink ? '#10B981' : '#94A3B8', background: copiedLink ? 'rgba(16,185,129,0.1)' : 'transparent' }}
            title={copiedLink ? 'Copied!' : 'Copy share link'}
          >
            {copiedLink ? <Check size={14} /> : <Copy size={14} />}
          </button>
        )}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1.5 rounded-lg hover:bg-[#1A2235] transition-colors duration-100"
            style={{ color: '#94A3B8' }}
            title="More options"
          >
            <MoreHorizontal size={14} />
          </button>
          {menuOpen && (
            <div
              className="absolute right-0 top-full mt-1 w-40 rounded-xl overflow-hidden shadow-2xl z-50 fade-in"
              style={{ background: '#1A2235', border: '1px solid #1E2D45' }}
            >
              <button
                onClick={() => setMenuOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-[#111827] transition-colors duration-100"
                style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
              >
                <Edit2 size={13} style={{ color: '#94A3B8' }} />
                Rename
              </button>
              <div className="border-t border-[#1E2D45]">
                <button
                  onClick={() => { onDelete(file.id); setMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-[#111827] transition-colors duration-100"
                  style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif' }}
                >
                  <Trash2 size={13} style={{ color: '#EF4444' }} />
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}