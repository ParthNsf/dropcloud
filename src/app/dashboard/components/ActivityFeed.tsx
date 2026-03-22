'use client';

import React from 'react';
import { Upload, Share2, Download, Eye, Trash2, ArrowUpRight } from 'lucide-react';
import { ACTIVITY_FEED, getRelativeTime } from '../../../data/mockData';
import Icon from '../../../components/ui/AppIcon';


const ACTIVITY_ICONS: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  upload: { icon: Upload, color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
  share: { icon: Share2, color: '#0066FF', bg: 'rgba(0,102,255,0.12)' },
  download: { icon: Download, color: '#00D4FF', bg: 'rgba(0,212,255,0.12)' },
  view: { icon: Eye, color: '#7C3AED', bg: 'rgba(124,58,237,0.12)' },
  delete: { icon: Trash2, color: '#EF4444', bg: 'rgba(239,68,68,0.12)' },
};

export default function ActivityFeed() {
  return (
    <div className="glass-card h-full flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1E2D45]">
        <h2 className="text-base font-bold" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
          Activity Feed
        </h2>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full" style={{ background: '#10B981' }} />
          <span className="text-[11px]" style={{ color: '#10B981', fontFamily: 'DM Sans, sans-serif' }}>Live</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {ACTIVITY_FEED.map((item, i) => {
          const config = ACTIVITY_ICONS[item.type] || ACTIVITY_ICONS.upload;
          const Icon = config.icon;
          const isLast = i === ACTIVITY_FEED.length - 1;
          return (
            <div
              key={`activity-${item.id}`}
              className="flex items-start gap-3 px-5 py-3.5 hover:bg-[#111827] transition-colors duration-100 relative"
            >
              {/* Timeline connector */}
              {!isLast && (
                <div
                  className="absolute left-[29px] top-[52px] w-px"
                  style={{ height: 'calc(100% - 20px)', background: 'rgba(30,45,69,0.6)' }}
                />
              )}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
                style={{ background: config.bg }}
              >
                <Icon size={14} style={{ color: config.color }} />
              </div>
              <div className="flex-1 min-w-0 pt-0.5">
                <p className="text-sm leading-snug" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
                  <span className="font-semibold">{item.userName}</span>{' '}
                  <span style={{ color: '#94A3B8' }}>{item.detail}</span>{' '}
                  {item.fileId ? (
                    <a
                      href={`/file/${item.fileId}`}
                      className="font-medium hover:underline transition-colors duration-100"
                      style={{ color: '#60A5FA' }}
                    >
                      {item.fileName}
                    </a>
                  ) : (
                    <span style={{ color: '#94A3B8' }}>{item.fileName}</span>
                  )}
                </p>
                <p className="text-[11px] mt-0.5" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
                  {getRelativeTime(item.timestamp)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="px-5 py-3 border-t border-[#1E2D45]">
        <button
          className="w-full flex items-center justify-center gap-2 py-2 text-xs font-medium rounded-lg transition-all duration-150 hover:bg-[#111827]"
          style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
        >
          View full history
          <ArrowUpRight size={12} />
        </button>
      </div>
    </div>
  );
}