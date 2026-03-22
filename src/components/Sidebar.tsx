'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '../components/ui/AppLogo';
import { LayoutDashboard, FolderOpen, Upload, Share2, HardDrive, ChevronLeft, ChevronRight, LogOut, CreditCard, User, Bell } from 'lucide-react';
import { formatMB } from '../data/mockData';
import Icon from '../components/ui/AppIcon';


const NAV_ITEMS = [
  {
    group: 'Main',
    items: [
      { key: 'nav-dashboard', href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { key: 'nav-my-files', href: '/my-files', icon: FolderOpen, label: 'My Files', badge: 48 },
      { key: 'nav-upload', href: '/upload', icon: Upload, label: 'Upload' },
      { key: 'nav-all-files', href: '/all-files', icon: HardDrive, label: 'All Files' },
      { key: 'nav-storage', href: '/storage', icon: HardDrive, label: 'Storage' },
      { key: 'nav-shared', href: '/shared-with-me', icon: Share2, label: 'Shared With Me', badge: 4 },
    ],
  },
  {
    group: 'Account',
    items: [
      { key: 'nav-profile', href: '/profile', icon: User, label: 'Profile' },
      { key: 'nav-subscription', href: '/subscription', icon: CreditCard, label: 'Subscription' },
      { key: 'nav-notifications', href: '/notifications', icon: Bell, label: 'Notifications', badge: 3 },
    ],
  },
];

interface SidebarProps {
  storageUsed?: number;
  storageTotal?: number;
  plan?: string;
}

interface ProfileHoverMenuProps {
  collapsed: boolean;
}

function ProfileHoverMenu({ collapsed }: ProfileHoverMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative w-full flex items-center gap-3"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold cursor-pointer"
        style={{ background: 'linear-gradient(135deg, #0066FF, #7C3AED)', color: 'white', fontFamily: 'Syne, sans-serif' }}
      >
        AS
      </div>
      {!collapsed && (
        <>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>Arjun Shah</p>
            <p className="text-[11px] truncate" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>arjun.shah@dropcloud.io</p>
          </div>
          <button
            className="p-1.5 rounded-lg transition-all duration-150 hover:bg-[#1A2235]"
            style={{ color: '#4B5563' }}
            title="Sign out"
          >
            <LogOut size={15} />
          </button>
        </>
      )}

      {/* Hover popup */}
      {open && (
        <div
          className="absolute bottom-full left-0 mb-2 w-52 rounded-xl overflow-hidden z-50 fade-in"
          style={{
            background: 'rgba(10,15,30,0.98)',
            border: '1px solid rgba(30,45,69,0.9)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <div className="px-3 py-2.5 border-b border-[#1E2D45]">
            <p className="text-xs font-semibold" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>Arjun Shah</p>
            <p className="text-[10px]" style={{ color: '#4B5563' }}>arjun.shah@dropcloud.io</p>
          </div>
          <div className="py-1">
            <Link
              href="/all-files"
              className="flex items-center gap-2.5 px-3 py-2 text-xs transition-all duration-150 hover:bg-[#1A2235]"
              style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
            >
              <HardDrive size={13} style={{ color: '#0066FF' }} />
              All Files
            </Link>
            <Link
              href="/profile"
              className="flex items-center gap-2.5 px-3 py-2 text-xs transition-all duration-150 hover:bg-[#1A2235]"
              style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
            >
              <User size={13} />
              Profile Settings
            </Link>
            <Link
              href="/subscription"
              className="flex items-center gap-2.5 px-3 py-2 text-xs transition-all duration-150 hover:bg-[#1A2235]"
              style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
            >
              <CreditCard size={13} />
              Subscription
            </Link>
            <div className="border-t border-[#1E2D45] mt-1 pt-1">
              <button
                className="flex items-center gap-2.5 px-3 py-2 text-xs w-full transition-all duration-150 hover:bg-[#1A2235]"
                style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif' }}
              >
                <LogOut size={13} />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ storageUsed = 13312, storageTotal = 102400, plan = 'pro' }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const storagePercent = Math.round((storageUsed / storageTotal) * 100);
  const isStorageWarning = storagePercent > 80;

  return (
    <aside
      className={`
        relative flex flex-col h-full transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-60'}
        flex-shrink-0
      `}
      style={{
        background: 'rgba(10, 15, 30, 0.95)',
        borderRight: '1px solid rgba(30, 45, 69, 0.8)',
      }}
    >
      {/* Logo */}
      <div className={`flex items-center h-16 px-4 border-b border-[#1E2D45] flex-shrink-0 ${collapsed ? 'justify-center' : 'gap-3'}`}>
        <AppLogo size={32} />
        {!collapsed && (
          <span className="font-display text-lg font-bold tracking-tight text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
            DropCloud
          </span>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-[72px] z-10 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-150 hover:scale-110"
        style={{
          background: '#1A2235',
          border: '1px solid #1E2D45',
          color: '#94A3B8',
        }}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-2">
        {NAV_ITEMS.map((group) => (
          <div key={`group-${group.group}`} className="mb-6">
            {!collapsed && (
              <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
                {group.group}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                const Icon = item.icon;
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      className={`
                        group relative flex items-center gap-3 rounded-lg transition-all duration-150
                        ${collapsed ? 'justify-center px-2 py-3' : 'px-3 py-2.5'}
                        ${isActive
                          ? 'sidebar-active' : 'text-[#94A3B8] hover:bg-[#1A2235] hover:text-[#F1F5F9]'
                        }
                      `}
                      title={collapsed ? item.label : undefined}
                    >
                      <Icon
                        size={18}
                        className={`flex-shrink-0 transition-colors duration-150 ${isActive ? 'text-[#0066FF]' : 'text-current'}`}
                      />
                      {!collapsed && (
                        <>
                          <span className="text-sm font-medium flex-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                            {item.label}
                          </span>
                          {item.badge && (
                            <span
                              className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                              style={{
                                background: isActive ? 'rgba(0,102,255,0.2)' : 'rgba(30,45,69,0.8)',
                                color: isActive ? '#60A5FA' : '#94A3B8',
                                borderRadius: '999px',
                              }}
                            >
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                      {collapsed && item.badge && (
                        <span
                          className="absolute top-1 right-1 w-4 h-4 text-[9px] font-bold flex items-center justify-center rounded-full"
                          style={{ background: '#0066FF', color: 'white' }}
                        >
                          {item.badge > 9 ? '9+' : item.badge}
                        </span>
                      )}
                      {/* Tooltip for collapsed */}
                      {collapsed && (
                        <span
                          className="pointer-events-none absolute left-full ml-2 px-2 py-1 text-xs font-medium rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-50"
                          style={{ background: '#1A2235', color: '#F1F5F9', border: '1px solid #1E2D45' }}
                        >
                          {item.label}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Storage Bar */}
      {!collapsed && (
        <div className="px-3 py-4 border-t border-[#1E2D45]">
          <div className="p-3 rounded-xl" style={{ background: 'rgba(26,34,53,0.6)', border: '1px solid #1E2D45' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>Storage</span>
              <span
                className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-wide"
                style={{
                  background: plan === 'pro' ? 'rgba(0,102,255,0.15)' : plan === 'business' ? 'rgba(124,58,237,0.15)' : 'rgba(148,163,184,0.1)',
                  color: plan === 'pro' ? '#60A5FA' : plan === 'business' ? '#A78BFA' : '#94A3B8',
                  borderRadius: '999px',
                }}
              >
                {plan}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full mb-2" style={{ background: '#1E2D45' }}>
              <div
                className={`h-full rounded-full progress-bar-animated ${isStorageWarning ? 'gradient-progress-warning' : 'gradient-progress'}`}
                style={{ width: `${Math.min(storagePercent, 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono" style={{ color: isStorageWarning ? '#F59E0B' : '#94A3B8', fontFamily: 'JetBrains Mono, monospace' }}>
                {formatMB(storageUsed)}
              </span>
              <span className="text-[11px]" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
                {formatMB(storageTotal)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* User + Logout with hover menu */}
      <div className={`flex items-center border-t border-[#1E2D45] p-3 gap-3 ${collapsed ? 'justify-center' : ''}`}>
        <ProfileHoverMenu collapsed={collapsed} />
      </div>
    </aside>
  );
}