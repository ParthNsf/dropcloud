'use client';

import React from 'react';
import { Download, Trash2, Globe, Lock, X, CheckSquare } from 'lucide-react';

interface BulkActionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onBulkDelete: () => void;
  onBulkDownload: () => void;
  onBulkMakePublic: () => void;
  onBulkMakePrivate: () => void;
}

export default function BulkActionBar({
  selectedCount,
  onClearSelection,
  onBulkDelete,
  onBulkDownload,
  onBulkMakePublic,
  onBulkMakePrivate,
}: BulkActionBarProps) {
  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl shadow-2xl slide-up"
      style={{
        background: '#1A2235',
        border: '1px solid rgba(0,102,255,0.3)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,102,255,0.15)',
        display: selectedCount > 0 ? 'flex' : 'none',
      }}
    >
      <div className="flex items-center gap-2 pr-3 border-r border-[#1E2D45]">
        <CheckSquare size={16} style={{ color: '#0066FF' }} />
        <span className="text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
          {selectedCount} selected
        </span>
      </div>

      <button
        onClick={onBulkDownload}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 hover:bg-[#111827]"
        style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
      >
        <Download size={15} />
        Download
      </button>

      <button
        onClick={onBulkMakePublic}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 hover:bg-[#111827]"
        style={{ color: '#10B981', fontFamily: 'DM Sans, sans-serif' }}
      >
        <Globe size={15} />
        Make Public
      </button>

      <button
        onClick={onBulkMakePrivate}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 hover:bg-[#111827]"
        style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
      >
        <Lock size={15} />
        Make Private
      </button>

      <button
        onClick={onBulkDelete}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 hover:bg-red-950"
        style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif' }}
      >
        <Trash2 size={15} />
        Delete
      </button>

      <button
        onClick={onClearSelection}
        className="ml-1 p-1.5 rounded-lg transition-all duration-150 hover:bg-[#111827]"
        style={{ color: '#4B5563' }}
        title="Clear selection"
      >
        <X size={16} />
      </button>
    </div>
  );
}