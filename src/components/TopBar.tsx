'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Search, Bell, Upload, ChevronDown, Settings, User, CreditCard, LogOut, X, FileText, Image, Film, HardDrive } from 'lucide-react';
import { MOCK_FILES, getRelativeTime } from '../data/mockData';
import Icon from '../components/ui/AppIcon';


const NOTIFICATIONS = [
  { id: 'notif-001', type: 'share', message: 'Priya Mehta downloaded Design_Assets.zip', time: '2026-03-20T09:30:00Z', read: false },
  { id: 'notif-002', type: 'view', message: 'Source_Code_v2.zip was viewed 3 times today', time: '2026-03-20T08:00:00Z', read: false },
  { id: 'notif-003', type: 'storage', message: 'You have used 13% of your Pro storage', time: '2026-03-19T12:00:00Z', read: false },
  { id: 'notif-004', type: 'upload', message: 'Project_Proposal.pdf uploaded successfully', time: '2026-03-20T09:15:00Z', read: true },
  { id: 'notif-005', type: 'share', message: 'Rohan Das accessed Source_Code_v2.zip', time: '2026-03-19T17:30:00Z', read: true },
];

interface TopBarProps {
  title?: string;
}

export default function TopBar({ title }: TopBarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const notifRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchResults = searchQuery.length > 1
    ? MOCK_FILES.filter((f) => f.displayName.toLowerCase().includes(searchQuery.toLowerCase()) || f.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) setAvatarOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <header
      className="h-16 flex items-center justify-between px-6 flex-shrink-0 relative z-20"
      style={{
        background: 'rgba(10, 15, 30, 0.9)',
        borderBottom: '1px solid rgba(30, 45, 69, 0.8)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Left: Title */}
      <div className="flex items-center gap-4">
        {title && (
          <h1 className="text-xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>
            {title}
          </h1>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#4B5563' }} />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-72 pl-9 pr-4 py-2 text-sm rounded-lg outline-none transition-all duration-150"
                  style={{
                    background: 'rgba(26,34,53,0.9)',
                    border: '1px solid #1E2D45',
                    color: '#F1F5F9',
                    fontFamily: 'DM Sans, sans-serif',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = '#0066FF'; }}
                  onBlur={(e) => { e.target.style.borderColor = '#1E2D45'; }}
                />
                {/* Search results dropdown */}
                {searchResults.length > 0 && (
                  <div
                    className="absolute top-full left-0 mt-1 w-full rounded-xl overflow-hidden shadow-2xl z-50 fade-in"
                    style={{ background: '#1A2235', border: '1px solid #1E2D45' }}
                  >
                    {searchResults.map((file) => (
                      <Link
                        key={`search-${file.id}`}
                        href={`/file/${file.id}`}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-[#111827] transition-colors duration-100"
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                      >
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,102,255,0.1)' }}>
                          {file.ext === 'pdf' || file.ext === 'docx' ? <FileText size={14} style={{ color: '#0066FF' }} /> :
                           file.ext === 'jpg' || file.ext === 'png' ? <Image size={14} style={{ color: '#10B981' }} /> :
                           file.ext === 'mp4' ? <Film size={14} style={{ color: '#7C3AED' }} /> :
                           <FileText size={14} style={{ color: '#94A3B8' }} />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium truncate" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>{file.displayName}</p>
                          <p className="text-xs truncate" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>{file.name}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                className="p-2 rounded-lg hover:bg-[#1A2235] transition-colors duration-150"
                style={{ color: '#94A3B8' }}
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2.5 rounded-lg transition-all duration-150 hover:bg-[#1A2235]"
              style={{ color: '#94A3B8' }}
              title="Search files (Ctrl+K)"
            >
              <Search size={18} />
            </button>
          )}
        </div>

        {/* Upload CTA */}
        <Link
          href="/upload"
          className="btn-primary flex items-center gap-2 px-4 py-2 text-sm"
        >
          <Upload size={14} />
          <span style={{ fontFamily: 'DM Sans, sans-serif' }}>Upload</span>
        </Link>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2.5 rounded-lg transition-all duration-150 hover:bg-[#1A2235]"
            style={{ color: '#94A3B8' }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                className="absolute top-1.5 right-1.5 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full"
                style={{ background: '#EF4444', color: 'white', borderRadius: '999px' }}
              >
                {unreadCount}
              </span>
            )}
          </button>
          {notifOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-80 rounded-xl overflow-hidden shadow-2xl z-50 fade-in"
              style={{ background: '#1A2235', border: '1px solid #1E2D45' }}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E2D45]">
                <span className="text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>Notifications</span>
                <button onClick={markAllRead} className="text-xs" style={{ color: '#0066FF', fontFamily: 'DM Sans, sans-serif' }}>Mark all read</button>
              </div>
              <div className="max-h-80 overflow-y-auto scrollbar-thin">
                {notifications.map((n) => (
                  <div
                    key={`notif-${n.id}`}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-[#111827] transition-colors duration-100 cursor-pointer"
                    style={{ background: n.read ? 'transparent' : 'rgba(0,102,255,0.04)' }}
                  >
                    <div
                      className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                      style={{ background: n.read ? 'transparent' : '#0066FF' }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs leading-relaxed" style={{ color: n.read ? '#94A3B8' : '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>{n.message}</p>
                      <p className="text-[11px] mt-0.5" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>{getRelativeTime(n.time)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Avatar Dropdown */}
        <div className="relative" ref={avatarRef}>
          <button
            onClick={() => setAvatarOpen(!avatarOpen)}
            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg transition-all duration-150 hover:bg-[#1A2235]"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: 'linear-gradient(135deg, #0066FF, #7C3AED)', color: 'white', fontFamily: 'Syne, sans-serif' }}
            >
              AS
            </div>
            <ChevronDown size={14} style={{ color: '#94A3B8' }} className={`transition-transform duration-150 ${avatarOpen ? 'rotate-180' : ''}`} />
          </button>
          {avatarOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-52 rounded-xl overflow-hidden shadow-2xl z-50 fade-in"
              style={{ background: '#1A2235', border: '1px solid #1E2D45' }}
            >
              <div className="px-4 py-3 border-b border-[#1E2D45]">
                <p className="text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>Arjun Shah</p>
                <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>Pro Plan</p>
              </div>
              {[
                { icon: User, label: 'Profile', href: '/profile' },
                { icon: CreditCard, label: 'Subscription', href: '/subscription' },
                { icon: Settings, label: 'Settings', href: '/settings' },
                { icon: HardDrive, label: 'Storage', href: '/storage' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={`avatar-${item.label}`}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#111827] transition-colors duration-100"
                    onClick={() => setAvatarOpen(false)}
                  >
                    <Icon size={15} style={{ color: '#94A3B8' }} />
                    <span className="text-sm" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>{item.label}</span>
                  </Link>
                );
              })}
              <div className="border-t border-[#1E2D45]">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#111827] transition-colors duration-100">
                  <LogOut size={15} style={{ color: '#EF4444' }} />
                  <span className="text-sm" style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif' }}>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}