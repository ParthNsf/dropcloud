'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileText, Image, Film, Archive, Table2, File,
  Download, Share2, Eye, Trash2, Edit2, Globe, Lock,
  Copy, Check, MoreHorizontal, ExternalLink
} from 'lucide-react';
import { formatBytes, getRelativeTime, getFileTypeInfo } from '../../../data/mockData';
import Icon from '../../../components/ui/AppIcon';


function FileTypeIcon({ ext, large = false }: { ext: string; large?: boolean }) {
  const info = getFileTypeInfo(ext);
  const size = large ? 28 : 20;
  const icons: Record<string, React.ElementType> = {
    pdf: FileText, jpg: Image, jpeg: Image, png: Image,
    mp4: Film, zip: Archive, rar: Archive, xlsx: Table2,
    xls: Table2, pptx: FileText, docx: FileText, doc: FileText,
    default: File,
  };
  const Icon = icons[ext?.toLowerCase()] || icons.default;
  return (
    <div
      className="rounded-2xl flex items-center justify-center flex-shrink-0"
      style={{
        background: info.bg,
        width: large ? 56 : 40,
        height: large ? 56 : 40,
      }}
    >
      <Icon size={size} style={{ color: info.color }} />
    </div>
  );
}

interface FileGridCardProps {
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

export default function FileGridCard({ file, selected, onSelect, onDelete, onToggleVisibility }: FileGridCardProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  function handleCopyLink() {
    if (!file.shareLink) return;
    navigator.clipboard.writeText(`https://${file.shareLink}`).catch(() => {});
    setCopiedLink(true);
    setMenuOpen(false);
    setTimeout(() => setCopiedLink(false), 2000);
  }

  return (
    <div
      className="glass-card file-card-hover relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setMenuOpen(false); }}
      style={{
        outline: selected ? '2px solid rgba(0,102,255,0.6)' : 'none',
        outlineOffset: '2px',
      }}
    >
      {/* Selection checkbox */}
      <div
        className="absolute top-3 left-3 z-10 transition-all duration-150"
        style={{ opacity: isHovered || selected ? 1 : 0 }}
      >
        <button
          onClick={() => onSelect(file.id)}
          className="w-5 h-5 rounded-md flex items-center justify-center transition-all duration-150"
          style={{
            background: selected ? '#0066FF' : 'rgba(10,15,30,0.8)',
            border: selected ? '2px solid #0066FF' : '2px solid #1E2D45',
          }}
        >
          {selected && <Check size={11} style={{ color: 'white' }} />}
        </button>
      </div>

      {/* 3-dot menu */}
      <div className="absolute top-3 right-3 z-10" style={{ opacity: isHovered ? 1 : 0, transition: 'opacity 150ms' }}>
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-150"
            style={{ background: 'rgba(10,15,30,0.8)', border: '1px solid #1E2D45', color: '#94A3B8' }}
          >
            <MoreHorizontal size={14} />
          </button>
          {menuOpen && (
            <div
              className="absolute right-0 top-full mt-1 w-44 rounded-xl overflow-hidden shadow-2xl z-50 fade-in"
              style={{ background: '#1A2235', border: '1px solid #1E2D45' }}
            >
              {[
                { icon: Eye, label: 'View Details', action: () => { setMenuOpen(false); }, href: `/file/${file.id}` },
                { icon: Download, label: 'Download', action: () => setMenuOpen(false) },
                { icon: Edit2, label: 'Rename', action: () => setMenuOpen(false) },
                { icon: file.visibility === 'public' ? Lock : Globe, label: file.visibility === 'public' ? 'Make Private' : 'Make Public', action: () => { onToggleVisibility(file.id); setMenuOpen(false); } },
                ...(file.shareLink ? [{ icon: copiedLink ? Check : Copy, label: copiedLink ? 'Copied!' : 'Copy Link', action: handleCopyLink }] : []),
              ].map((item, idx) => {
                const Icon = item.icon;
                if (item.href) {
                  return (
                    <Link
                      key={`menu-${file.id}-${idx}`}
                      href={item.href}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-[#111827] transition-colors duration-100"
                      style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
                      onClick={() => setMenuOpen(false)}
                    >
                      <Icon size={14} style={{ color: '#94A3B8' }} />
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <button
                    key={`menu-${file.id}-${idx}`}
                    onClick={item.action}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-[#111827] transition-colors duration-100"
                    style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
                  >
                    <Icon size={14} style={{ color: '#94A3B8' }} />
                    {item.label}
                  </button>
                );
              })}
              <div className="border-t border-[#1E2D45]">
                <button
                  onClick={() => { onDelete(file.id); setMenuOpen(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-[#111827] transition-colors duration-100"
                  style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif' }}
                >
                  <Trash2 size={14} style={{ color: '#EF4444' }} />
                  Delete File
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4">
        {/* File icon + visibility */}
        <div className="flex items-center justify-between mb-4 pt-2">
          <FileTypeIcon ext={file.ext} large />
          <span
            className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5"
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

        {/* Name */}
        <p
          className="text-sm font-semibold truncate mb-1"
          style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
          title={file.displayName}
        >
          {file.displayName}
        </p>
        <p className="text-[11px] truncate mb-3" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
          {file.name}
        </p>

        {/* Tags */}
        {file.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {file.tags.slice(0, 2).map((tag) => (
              <span
                key={`gtag-${file.id}-${tag}`}
                className="text-[10px] px-2 py-0.5"
                style={{ background: 'rgba(0,102,255,0.08)', color: '#60A5FA', borderRadius: '999px', fontFamily: 'DM Sans, sans-serif' }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Meta row */}
        <div className="flex items-center justify-between text-[11px]" style={{ color: '#4B5563' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{formatBytes(file.size)}</span>
          <span style={{ fontFamily: 'DM Sans, sans-serif' }}>{getRelativeTime(file.uploadedAt)}</span>
        </div>
      </div>

      {/* Bottom actions */}
      <div
        className="flex items-center gap-1 px-4 pb-3 transition-all duration-200"
        style={{ opacity: isHovered ? 1 : 0, transform: isHovered ? 'translateY(0)' : 'translateY(4px)' }}
      >
        <Link
          href={`/file/${file.id}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 hover:bg-[#111827]"
          style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
        >
          <ExternalLink size={12} />
          Open
        </Link>
        <button
          className="flex items-center justify-center p-1.5 rounded-lg transition-all duration-150 hover:bg-[#111827]"
          style={{ color: '#94A3B8' }}
          title="Download"
        >
          <Download size={14} />
        </button>
        {file.shareLink && (
          <button
            onClick={handleCopyLink}
            className="flex items-center justify-center p-1.5 rounded-lg transition-all duration-150"
            style={{
              background: copiedLink ? 'rgba(16,185,129,0.1)' : 'transparent',
              color: copiedLink ? '#10B981' : '#94A3B8',
            }}
            title={copiedLink ? 'Copied!' : 'Copy share link'}
          >
            {copiedLink ? <Check size={14} /> : <Share2 size={14} />}
          </button>
        )}
      </div>
    </div>
  );
}