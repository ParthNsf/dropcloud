'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { UPLOAD_ACTIVITY_CHART } from '../../../data/mockData';

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      className="px-3 py-2.5 rounded-xl shadow-2xl"
      style={{ background: '#1A2235', border: '1px solid #1E2D45', fontFamily: 'DM Sans, sans-serif' }}
    >
      <p className="text-xs font-semibold mb-2" style={{ color: '#94A3B8' }}>{label}</p>
      {payload.map((entry) => (
        <div key={`tooltip-${entry.dataKey}`} className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span style={{ color: '#F1F5F9', fontVariantNumeric: 'tabular-nums' }}>
            {entry.value} {entry.dataKey}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function UploadActivityChart() {
  return (
    <div className="glass-card p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
            Upload Activity
          </h2>
          <p className="text-xs mt-0.5" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
            Last 14 days
          </p>
        </div>
        <span className="text-[11px] px-2 py-1 rounded-lg" style={{ background: 'rgba(0,102,255,0.1)', color: '#60A5FA', fontFamily: 'DM Sans, sans-serif' }}>
          Mar 8 – Mar 21
        </span>
      </div>
      <div className="flex-1 min-h-0" style={{ minHeight: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={UPLOAD_ACTIVITY_CHART} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradUploads" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0066FF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0066FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradDownloads" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(30,45,69,0.5)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}
              axisLine={false}
              tickLine={false}
              interval={2}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="downloads"
              stroke="#00D4FF"
              strokeWidth={2}
              fill="url(#gradDownloads)"
              dot={false}
              activeDot={{ r: 4, fill: '#00D4FF', stroke: '#0A0F1E', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="uploads"
              stroke="#0066FF"
              strokeWidth={2}
              fill="url(#gradUploads)"
              dot={false}
              activeDot={{ r: 4, fill: '#0066FF', stroke: '#0A0F1E', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}