'use client';

import React, { useState, useRef, useCallback } from 'react';
import { CloudUpload, FolderOpen, X, FileText, Image, Film, Archive, Table2, File, AlertCircle } from 'lucide-react';
import { formatBytes } from '../../../data/mockData';
import Icon from '../../../components/ui/AppIcon';


const ACCEPTED_TYPES = ['image/*', 'video/*', 'application/pdf', 'application/zip', 'application/x-zip-compressed', '.docx', '.xlsx', '.pptx', '.txt', '.rar'];
const MAX_SIZE_BYTES = 2 * 1024 * 1024 * 1024; // 2GB

function getFileIcon(file: File) {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) return { Icon: Image, color: '#10B981', bg: 'rgba(16,185,129,0.12)' };
  if (['mp4', 'mov', 'avi'].includes(ext)) return { Icon: Film, color: '#7C3AED', bg: 'rgba(124,58,237,0.12)' };
  if (['zip', 'rar', '7z'].includes(ext)) return { Icon: Archive, color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' };
  if (ext === 'pdf') return { Icon: FileText, color: '#EF4444', bg: 'rgba(239,68,68,0.12)' };
  if (['xlsx', 'xls'].includes(ext)) return { Icon: Table2, color: '#10B981', bg: 'rgba(16,185,129,0.12)' };
  if (['docx', 'doc', 'pptx'].includes(ext)) return { Icon: FileText, color: '#0066FF', bg: 'rgba(0,102,255,0.12)' };
  return { Icon: File, color: '#94A3B8', bg: 'rgba(148,163,184,0.12)' };
}

interface DropZoneStepProps {
  onFilesSelected: (files: File[]) => void;
}

export default function DropZoneStep({ onFilesSelected }: DropZoneStepProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isDragInvalid, setIsDragInvalid] = useState(false);
  const [stagedFiles, setStagedFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateAndStage = useCallback((incoming: File[]) => {
    const errs: string[] = [];
    const valid: File[] = [];
    incoming.forEach((f) => {
      if (f.size > MAX_SIZE_BYTES) {
        errs.push(`"${f.name}" exceeds the 2 GB limit (${formatBytes(f.size)})`);
      } else {
        valid.push(f);
      }
    });
    if (errs.length) setErrors(errs);
    setStagedFiles((prev) => {
      const existingNames = new Set(prev.map((p) => p.name));
      const deduped = valid.filter((v) => !existingNames.has(v.name));
      return [...prev, ...deduped];
    });
  }, []);

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(true);
    setIsDragInvalid(false);
  }

  function handleDragLeave(e: React.DragEvent) {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (!files.length) return;
    validateAndStage(files);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    validateAndStage(files);
    if (inputRef.current) inputRef.current.value = '';
  }

  function removeFile(index: number) {
    setStagedFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function handleContinue() {
    if (stagedFiles.length > 0) onFilesSelected(stagedFiles);
  }

  const totalSize = stagedFiles.reduce((sum, f) => sum + f.size, 0);

  return (
    <div className="space-y-5">
      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`
          relative flex flex-col items-center justify-center p-12 rounded-2xl cursor-pointer
          transition-all duration-200 border-2 border-dashed
          ${isDragOver ? 'upload-zone-pulse scale-[1.01]' : ''}
        `}
        style={{
          borderColor: isDragInvalid ? '#EF4444' : isDragOver ? '#0066FF' : 'rgba(30,45,69,0.8)',
          background: isDragOver
            ? 'rgba(0,102,255,0.06)'
            : 'rgba(10,15,30,0.4)',
          minHeight: 220,
        }}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleInputChange}
        />
        <div
          className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5 transition-all duration-200"
          style={{ background: isDragOver ? 'rgba(0,102,255,0.2)' : 'rgba(0,102,255,0.1)' }}
        >
          <CloudUpload size={40} style={{ color: isDragOver ? '#60A5FA' : '#0066FF' }} />
        </div>
        <p className="text-xl font-bold mb-2" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
          {isDragOver ? 'Release to add files' : 'Drop files here'}
        </p>
        <p className="text-sm mb-5" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
          or click to browse from your device
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {['PDF', 'DOCX', 'ZIP', 'MP4', 'JPG', 'XLSX', 'PPTX', 'PNG'].map((type) => (
            <span
              key={`type-pill-${type}`}
              className="text-[11px] font-mono px-2 py-1 rounded-md"
              style={{ background: 'rgba(0,102,255,0.08)', color: '#60A5FA', fontFamily: 'JetBrains Mono, monospace' }}
            >
              .{type.toLowerCase()}
            </span>
          ))}
        </div>
        <p className="text-xs mt-4" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
          Maximum 2 GB per file · Pro Plan
        </p>
      </div>

      {/* Errors */}
      {errors.length > 0 && (
        <div className="rounded-xl p-4 space-y-1" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
          {errors.map((err, i) => (
            <div key={`err-${i}`} className="flex items-center gap-2">
              <AlertCircle size={14} style={{ color: '#EF4444', flexShrink: 0 }} />
              <p className="text-xs" style={{ color: '#FCA5A5', fontFamily: 'DM Sans, sans-serif' }}>{err}</p>
            </div>
          ))}
          <button onClick={() => setErrors([])} className="text-xs mt-1" style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif' }}>
            Dismiss
          </button>
        </div>
      )}

      {/* Staged files */}
      {stagedFiles.length > 0 && (
        <div className="glass-card overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E2D45]">
            <span className="text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
              {stagedFiles.length} file{stagedFiles.length > 1 ? 's' : ''} selected
            </span>
            <span className="text-xs font-mono" style={{ color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>
              {formatBytes(totalSize)} total
            </span>
          </div>
          <div className="divide-y divide-[#1E2D45] max-h-64 overflow-y-auto scrollbar-thin">
            {stagedFiles.map((file, i) => {
              const { Icon, color, bg } = getFileIcon(file);
              return (
                <div key={`staged-${i}-${file.name}`} className="flex items-center gap-3 px-4 py-3 hover:bg-[#111827] transition-colors duration-100">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>{file.name}</p>
                    <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>{formatBytes(file.size)}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                    className="p-1.5 rounded-lg hover:bg-[#1A2235] transition-colors duration-100"
                    style={{ color: '#4B5563' }}
                    title="Remove file"
                  >
                    <X size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Browse button */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-[#111827]"
          style={{ border: '1px solid #1E2D45', color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
        >
          <FolderOpen size={16} />
          Browse Files
        </button>
        <button
          onClick={handleContinue}
          disabled={stagedFiles.length === 0}
          className="btn-primary flex-1 flex items-center justify-center gap-2 px-6 py-2.5 text-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        >
          Continue with {stagedFiles.length > 0 ? `${stagedFiles.length} file${stagedFiles.length > 1 ? 's' : ''}` : 'files'}
          <span style={{ opacity: 0.7 }}>→</span>
        </button>
      </div>
    </div>
  );
}