'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, CloudUpload, Plus } from 'lucide-react';

export default function QuickUploadZone() {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave() {
    setIsDragOver(false);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
    router.push('/upload');
  }

  function handleClick() {
    router.push('/upload');
  }

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
          Quick Upload
        </h2>
        <button
          onClick={() => router.push('/upload')}
          className="btn-primary flex items-center gap-2 px-3 py-1.5 text-xs"
        >
          <Plus size={13} />
          New Upload
        </button>
      </div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          relative flex flex-col items-center justify-center p-8 rounded-xl cursor-pointer
          transition-all duration-200 border-2 border-dashed
          ${isDragOver ? 'upload-zone-pulse scale-[1.01]' : ''}
        `}
        style={{
          borderColor: isDragOver ? '#0066FF' : 'rgba(30,45,69,0.8)',
          background: isDragOver ? 'rgba(0,102,255,0.06)' : 'rgba(10,15,30,0.4)',
        }}
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-200"
          style={{
            background: isDragOver ? 'rgba(0,102,255,0.2)' : 'rgba(0,102,255,0.1)',
          }}
        >
          <CloudUpload size={28} style={{ color: isDragOver ? '#60A5FA' : '#0066FF' }} />
        </div>
        <p className="text-sm font-semibold mb-1" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
          {isDragOver ? 'Drop to upload' : 'Drag & drop files here'}
        </p>
        <p className="text-xs text-center" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
          or click to browse — PDF, ZIP, MP4, Images and more
        </p>
        <p className="text-[11px] mt-3 px-3 py-1 rounded-full" style={{ background: 'rgba(0,102,255,0.08)', color: '#60A5FA', fontFamily: 'DM Sans, sans-serif' }}>
          Max 2 GB per file on Pro plan
        </p>
      </div>

      {/* Recent upload shortcuts */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { label: 'PDF Document', color: '#EF4444', bg: 'rgba(239,68,68,0.1)' },
          { label: 'Image / Photo', color: '#10B981', bg: 'rgba(16,185,129,0.1)' },
          { label: 'Video File', color: '#7C3AED', bg: 'rgba(124,58,237,0.1)' },
        ].map((item) => (
          <button
            key={`quick-${item.label}`}
            onClick={() => router.push('/upload')}
            className="flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all duration-150 hover:scale-105"
            style={{ background: item.bg }}
          >
            <Upload size={16} style={{ color: item.color }} />
            <span className="text-[10px] font-medium text-center leading-tight" style={{ color: item.color, fontFamily: 'DM Sans, sans-serif' }}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}