'use client';

import React, { useEffect, useState } from 'react';
import { FileText, Image, Film, Archive, Table2, File, CheckCircle2, Loader2 } from 'lucide-react';
import { formatBytes } from '../../../data/mockData';
import Icon from '../../../components/ui/AppIcon';


function getFileIcon(file: File) {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) return { Icon: Image, color: '#10B981', bg: 'rgba(16,185,129,0.12)' };
  if (['mp4', 'mov'].includes(ext)) return { Icon: Film, color: '#7C3AED', bg: 'rgba(124,58,237,0.12)' };
  if (['zip', 'rar'].includes(ext)) return { Icon: Archive, color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' };
  if (ext === 'pdf') return { Icon: FileText, color: '#EF4444', bg: 'rgba(239,68,68,0.12)' };
  if (['xlsx'].includes(ext)) return { Icon: Table2, color: '#10B981', bg: 'rgba(16,185,129,0.12)' };
  if (['docx', 'pptx'].includes(ext)) return { Icon: FileText, color: '#0066FF', bg: 'rgba(0,102,255,0.12)' };
  return { Icon: File, color: '#94A3B8', bg: 'rgba(148,163,184,0.12)' };
}

interface ProgressStepProps {
  files: File[];
  onComplete: () => void;
}

interface FileProgress {
  progress: number;
  status: 'uploading' | 'processing' | 'done' | 'error';
  speed: string;
}

export default function ProgressStep({ files, onComplete }: ProgressStepProps) {
  const [progressMap, setProgressMap] = useState<Record<string, FileProgress>>(() => {
    const init: Record<string, FileProgress> = {};
    files.forEach((f, i) => {
      init[`${i}-${f.name}`] = { progress: 0, status: 'uploading', speed: '0 KB/s' };
    });
    return init;
  });
  const [allDone, setAllDone] = useState(false);

  useEffect(() => {
    // Simulate staggered upload progress for each file
    const intervals: ReturnType<typeof setInterval>[] = [];

    files.forEach((file, i) => {
      const key = `${i}-${file.name}`;
      const startDelay = i * 400;
      const speeds = ['1.2 MB/s', '2.4 MB/s', '890 KB/s', '3.1 MB/s', '1.8 MB/s'];
      const speed = speeds[i % speeds.length];

      setTimeout(() => {
        const interval = setInterval(() => {
          setProgressMap((prev) => {
            const current = prev[key];
            if (!current || current.status === 'done') return prev;

            const increment = file.size > 50 * 1024 * 1024 ? 3 : file.size > 10 * 1024 * 1024 ? 5 : 8;
            const newProgress = Math.min(current.progress + increment + (Math.random() * 4 - 2), 100);

            let newStatus: FileProgress['status'] = 'uploading';
            if (newProgress >= 95 && newProgress < 100) newStatus = 'processing';
            if (newProgress >= 100) newStatus = 'done';

            return {
              ...prev,
              [key]: {
                progress: newProgress >= 100 ? 100 : newProgress,
                status: newStatus,
                speed: newStatus === 'done' ? 'Complete' : newStatus === 'processing' ? 'Processing...' : speed,
              },
            };
          });
        }, 150);
        intervals.push(interval);
      }, startDelay);
    });

    return () => intervals.forEach(clearInterval);
  }, [files]);

  useEffect(() => {
    const values = Object.values(progressMap);
    if (values.length > 0 && values.every((v) => v.status === 'done')) {
      const t = setTimeout(() => {
        setAllDone(true);
        setTimeout(onComplete, 800);
      }, 600);
      return () => clearTimeout(t);
    }
  }, [progressMap, onComplete]);

  const doneCount = Object.values(progressMap).filter((v) => v.status === 'done').length;
  const overallProgress = files.length > 0
    ? Object.values(progressMap).reduce((sum, v) => sum + v.progress, 0) / files.length
    : 0;

  return (
    <div className="space-y-6">
      {/* Overall progress */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
              Uploading {files.length} file{files.length > 1 ? 's' : ''}
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
              {doneCount} of {files.length} complete
            </p>
          </div>
          <div className="flex items-center gap-2">
            {allDone ? (
              <CheckCircle2 size={20} style={{ color: '#10B981' }} />
            ) : (
              <Loader2 size={18} className="animate-spin" style={{ color: '#0066FF' }} />
            )}
            <span
              className="text-sm font-bold font-mono"
              style={{ color: allDone ? '#10B981' : '#F1F5F9', fontVariantNumeric: 'tabular-nums', fontFamily: 'JetBrains Mono, monospace' }}
            >
              {Math.round(overallProgress)}%
            </span>
          </div>
        </div>
        <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: '#1E2D45' }}>
          <div
            className="h-full rounded-full progress-bar-animated"
            style={{
              width: `${overallProgress}%`,
              background: allDone
                ? 'linear-gradient(90deg, #10B981, #059669)'
                : 'linear-gradient(90deg, #0066FF, #00D4FF)',
              transition: 'width 300ms ease, background 500ms ease',
            }}
          />
        </div>
      </div>

      {/* Individual file progress */}
      <div className="space-y-3">
        {files.map((file, i) => {
          const key = `${i}-${file.name}`;
          const prog = progressMap[key] || { progress: 0, status: 'uploading', speed: '0 KB/s' };
          const { Icon, color, bg } = getFileIcon(file);
          const isDone = prog.status === 'done';
          const isProcessing = prog.status === 'processing';

          return (
            <div
              key={`upload-progress-${i}-${file.name}`}
              className="glass-card p-4 transition-all duration-300"
              style={{
                borderColor: isDone ? 'rgba(16,185,129,0.2)' : 'rgba(30,45,69,0.8)',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
                    {file.name}
                  </p>
                  <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
                    {formatBytes(file.size)}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {isDone ? (
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={16} style={{ color: '#10B981' }} />
                      <span className="text-xs font-medium" style={{ color: '#10B981', fontFamily: 'DM Sans, sans-serif' }}>Done</span>
                    </div>
                  ) : isProcessing ? (
                    <div className="flex items-center gap-1.5">
                      <Loader2 size={14} className="animate-spin" style={{ color: '#00D4FF' }} />
                      <span className="text-xs" style={{ color: '#00D4FF', fontFamily: 'DM Sans, sans-serif' }}>Processing</span>
                    </div>
                  ) : (
                    <span className="text-xs font-mono" style={{ color: '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>
                      {prog.speed}
                    </span>
                  )}
                  <span
                    className="text-xs font-bold font-mono w-10 text-right"
                    style={{ color: isDone ? '#10B981' : '#F1F5F9', fontVariantNumeric: 'tabular-nums', fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {Math.round(prog.progress)}%
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: '#1E2D45' }}>
                {isDone ? (
                  <div className="h-full w-full rounded-full" style={{ background: 'linear-gradient(90deg, #10B981, #059669)' }} />
                ) : isProcessing ? (
                  <div
                    className="h-full rounded-full shimmer"
                    style={{
                      width: `${prog.progress}%`,
                      background: 'linear-gradient(90deg, #0066FF, #00D4FF)',
                    }}
                  />
                ) : (
                  <div
                    className="h-full rounded-full progress-bar-animated"
                    style={{
                      width: `${prog.progress}%`,
                      background: 'linear-gradient(90deg, #0066FF, #00D4FF)',
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {allDone && (
        <div
          className="flex items-center gap-3 p-4 rounded-xl slide-up"
          style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}
        >
          <CheckCircle2 size={20} style={{ color: '#10B981', flexShrink: 0 }} />
          <p className="text-sm font-medium" style={{ color: '#10B981', fontFamily: 'DM Sans, sans-serif' }}>
            All files uploaded successfully! Setting up your file details...
          </p>
        </div>
      )}
    </div>
  );
}