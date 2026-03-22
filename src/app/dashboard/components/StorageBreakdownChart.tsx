'use client';

import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts';
import { STORAGE_BY_TYPE_DATA } from '../../../data/mockData';

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      className="px-3 py-2.5 rounded-xl shadow-2xl"
      style={{ background: '#1A2235', border: '1px solid #1E2D45', fontFamily: 'DM Sans, sans-serif' }}
    >
      <p className="text-xs font-semibold mb-1" style={{ color: '#94A3B8' }}>{label}</p>
      <p className="text-sm font-bold" style={{ color: '#F1F5F9', fontVariantNumeric: 'tabular-nums' }}>
        {payload[0].value} MB
      </p>
    </div>
  );
}

export default function StorageBreakdownChart() {
  const total = STORAGE_BY_TYPE_DATA.reduce((sum, d) => sum + d.size, 0);

  return (
    <div className="glass-card p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
            Storage by Type
          </h2>
          <p className="text-xs mt-0.5" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
            {total} MB total
          </p>
        </div>
      </div>
      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4">
        {STORAGE_BY_TYPE_DATA.map((d) => (
          <div key={`legend-${d.type}`} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
            <span className="text-[11px]" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{d.type}</span>
          </div>
        ))}
      </div>
      <div className="flex-1 min-h-0" style={{ minHeight: 140 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={STORAGE_BY_TYPE_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={28}>
            <CartesianGrid stroke="rgba(30,45,69,0.5)" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="type"
              tick={{ fontSize: 11, fill: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="size" radius={[6, 6, 0, 0]}>
              {STORAGE_BY_TYPE_DATA.map((entry) => (
                <Cell key={`cell-${entry.type}`} fill={entry.color} fillOpacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}