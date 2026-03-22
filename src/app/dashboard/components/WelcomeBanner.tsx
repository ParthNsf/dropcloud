'use client';

import React from 'react';
import Link from 'next/link';
import { Upload, Sparkles, TrendingUp } from 'lucide-react';

export default function WelcomeBanner() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-6 flex items-center justify-between"
      style={{
        background: 'linear-gradient(135deg, rgba(0,102,255,0.2) 0%, rgba(124,58,237,0.15) 50%, rgba(0,212,255,0.1) 100%)',
        border: '1px solid rgba(0,102,255,0.25)',
      }}
    >
      {/* Background glow orbs */}
      <div
        className="absolute -top-10 -left-10 w-40 h-40 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-10 right-20 w-32 h-32 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)' }}
      />

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={16} style={{ color: '#00D4FF' }} />
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#00D4FF', fontFamily: 'DM Sans, sans-serif' }}>
            Pro Plan Active
          </span>
        </div>
        <h2 className="text-2xl font-bold mb-1" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
          Welcome back, Arjun 👋
        </h2>
        <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
          You have 48 files stored · 13 GB of 100 GB used · 12 active share links
        </p>
      </div>
      <div className="relative z-10 flex items-center gap-3 flex-shrink-0">
        <div className="hidden md:flex flex-col items-end gap-1">
          <div className="flex items-center gap-2">
            <TrendingUp size={14} style={{ color: '#10B981' }} />
            <span className="text-sm font-semibold" style={{ color: '#10B981', fontFamily: 'DM Sans, sans-serif' }}>+18 downloads</span>
          </div>
          <span className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>this week</span>
        </div>
        <Link
          href="/upload"
          className="btn-primary flex items-center gap-2 px-5 py-2.5 text-sm"
        >
          <Upload size={15} />
          Upload Files
        </Link>
      </div>
    </div>
  );
}