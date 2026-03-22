'use client';

import React, { useRef, useEffect, useState } from 'react';

const FILTER_TABS = [
  { key: 'filter-all', id: 'all', label: 'All Files', count: 12 },
  { key: 'filter-images', id: 'images', label: 'Images', count: 1 },
  { key: 'filter-documents', id: 'documents', label: 'Documents', count: 4 },
  { key: 'filter-videos', id: 'videos', label: 'Videos', count: 2 },
  { key: 'filter-archives', id: 'archives', label: 'Archives', count: 3 },
  { key: 'filter-others', id: 'others', label: 'Others', count: 2 },
];

interface FileFiltersProps {
  activeFilter: string;
  onFilterChange: (id: string) => void;
}

export default function FileFilters({ activeFilter, onFilterChange }: FileFiltersProps) {
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const activeEl = tabRefs.current[activeFilter];
    if (activeEl) {
      const parent = activeEl.parentElement;
      if (parent) {
        const parentRect = parent.getBoundingClientRect();
        const elRect = activeEl.getBoundingClientRect();
        setIndicatorStyle({
          left: elRect.left - parentRect.left,
          width: elRect.width,
        });
      }
    }
  }, [activeFilter]);

  return (
    <div className="relative flex items-center gap-1 overflow-x-auto scrollbar-thin">
      {/* Sliding underline indicator */}
      <div
        className="absolute bottom-0 h-0.5 rounded-full tab-indicator"
        style={{
          left: indicatorStyle.left,
          width: indicatorStyle.width,
          background: 'linear-gradient(90deg, #0066FF, #00D4FF)',
        }}
      />
      {FILTER_TABS.map((tab) => {
        const isActive = activeFilter === tab.id;
        return (
          <button
            key={tab.key}
            ref={(el) => { tabRefs.current[tab.id] = el; }}
            onClick={() => onFilterChange(tab.id)}
            className="relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all duration-150 rounded-lg"
            style={{
              color: isActive ? '#F1F5F9' : '#94A3B8',
              background: isActive ? 'rgba(0,102,255,0.08)' : 'transparent',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            {tab.label}
            <span
              className="text-[10px] font-bold px-1.5 py-0.5"
              style={{
                background: isActive ? 'rgba(0,102,255,0.15)' : 'rgba(30,45,69,0.8)',
                color: isActive ? '#60A5FA' : '#4B5563',
                borderRadius: '999px',
              }}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}