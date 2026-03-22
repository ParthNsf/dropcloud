'use client';

import React, { useEffect, useState } from 'react';
import { HardDrive, Files, Share2, TrendingUp, AlertTriangle } from 'lucide-react';
import Icon from '../../../components/ui/AppIcon';



interface StatCard {
  id: string;
  label: string;
  value: string;
  subValue?: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  trend?: string;
  trendPositive?: boolean;
  alert?: boolean;
  accentColor: string;
}

const STATS: StatCard[] = [
  {
    id: 'stat-storage',
    label: 'Storage Used',
    value: '13.0 GB',
    subValue: 'of 100 GB — 13%',
    icon: HardDrive,
    iconColor: '#0066FF',
    iconBg: 'rgba(0,102,255,0.12)',
    trend: '+2.1 GB this week',
    trendPositive: false,
    alert: false,
    accentColor: '#0066FF',
  },
  {
    id: 'stat-files',
    label: 'Total Files',
    value: '48',
    subValue: '4 uploaded this week',
    icon: Files,
    iconColor: '#00D4FF',
    iconBg: 'rgba(0,212,255,0.12)',
    trend: '+4 this week',
    trendPositive: true,
    accentColor: '#00D4FF',
  },
  {
    id: 'stat-shares',
    label: 'Active Share Links',
    value: '12',
    subValue: '3 accessed today',
    icon: Share2,
    iconColor: '#7C3AED',
    iconBg: 'rgba(124,58,237,0.12)',
    trend: '3 views today',
    trendPositive: true,
    accentColor: '#7C3AED',
  },
  {
    id: 'stat-downloads',
    label: 'Total Downloads',
    value: '141',
    subValue: 'across all files',
    icon: TrendingUp,
    iconColor: '#10B981',
    iconBg: 'rgba(16,185,129,0.12)',
    trend: '+18 this week',
    trendPositive: true,
    accentColor: '#10B981',
  },
];

export default function StatsGrid() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {STATS.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.id}
            className="glass-card p-5 transition-all duration-200 glow-blue-hover cursor-default slide-up"
            style={{
              animationDelay: `${i * 60}ms`,
              animationFillMode: 'both',
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: stat.iconBg }}
              >
                <Icon size={18} style={{ color: stat.iconColor }} />
              </div>
              {stat.alert && (
                <AlertTriangle size={16} style={{ color: '#F59E0B' }} />
              )}
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
                {stat.label}
              </p>
              <p
                className="text-3xl font-bold count-up"
                style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif', fontVariantNumeric: 'tabular-nums' }}
              >
                {stat.value}
              </p>
              {stat.subValue && (
                <p className="text-xs" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
                  {stat.subValue}
                </p>
              )}
            </div>
            {stat.trend && (
              <div className="mt-3 pt-3 border-t border-[#1E2D45]">
                <span
                  className="text-xs font-medium"
                  style={{ color: stat.trendPositive ? '#10B981' : '#F59E0B', fontFamily: 'DM Sans, sans-serif' }}
                >
                  {stat.trendPositive ? '↑' : '↗'} {stat.trend}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}