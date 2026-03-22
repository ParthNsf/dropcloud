'use client';

import React, { useState, useMemo } from 'react';
import { MOCK_FILES, MOCK_USERS, formatBytes, getRelativeTime, getFileTypeInfo } from '../../../data/mockData';
import { Search, Filter, Download, Eye, Share2, ChevronLeft, ChevronRight, X, Globe, Lock, Users } from 'lucide-react';

const FILE_TYPE_FILTERS = [
  { key: 'all', label: 'All Types' },
  { key: 'pdf', label: 'PDF' },
  { key: 'image', label: 'Images' },
  { key: 'video', label: 'Videos' },
  { key: 'archive', label: 'Archives' },
  { key: 'document', label: 'Docs' },
  { key: 'spreadsheet', label: 'Sheets' },
];

const VISIBILITY_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'public', label: 'Public' },
  { key: 'private', label: 'Private' },
];

const SORT_OPTIONS = [
  { key: 'uploadedAt_desc', label: 'Newest First' },
  { key: 'uploadedAt_asc', label: 'Oldest First' },
  { key: 'name_asc', label: 'Name A–Z' },
  { key: 'name_desc', label: 'Name Z–A' },
  { key: 'size_desc', label: 'Largest First' },
  { key: 'size_asc', label: 'Smallest First' },
];

const PAGE_SIZE = 8;

// Extend mock files with extra users for "all files" view
const ALL_FILES = [
  ...MOCK_FILES,
  {
    id: 'file-pm-001', name: 'Logo_Final.png', displayName: 'Final Logo Export', ext: 'png', type: 'png',
    size: 512000, ownerId: 'user-002', ownerName: 'Priya Mehta', visibility: 'public',
    shareLink: 'dropcloud.io/s/pm001', sharedWith: [], tags: ['logo', 'design'],
    description: 'Final approved logo in PNG format.', uploadedAt: '2026-03-19T10:00:00Z',
    updatedAt: '2026-03-19T10:00:00Z', downloads: 5, views: 18,
  },
  {
    id: 'file-pm-002', name: 'Budget_2026.xlsx', displayName: 'Annual Budget 2026', ext: 'xlsx', type: 'xlsx',
    size: 204800, ownerId: 'user-002', ownerName: 'Priya Mehta', visibility: 'private',
    shareLink: null, sharedWith: [], tags: ['budget', 'finance'],
    description: 'Annual budget planning spreadsheet.', uploadedAt: '2026-03-14T08:00:00Z',
    updatedAt: '2026-03-14T08:00:00Z', downloads: 0, views: 2,
  },
  {
    id: 'file-rd-001', name: 'Architecture.pdf', displayName: 'System Architecture Doc', ext: 'pdf', type: 'pdf',
    size: 3145728, ownerId: 'user-003', ownerName: 'Rohan Das', visibility: 'public',
    shareLink: 'dropcloud.io/s/rd001', sharedWith: ['user-001'], tags: ['architecture', 'technical'],
    description: 'Full system architecture documentation.', uploadedAt: '2026-03-16T12:00:00Z',
    updatedAt: '2026-03-16T12:00:00Z', downloads: 12, views: 34,
  },
  {
    id: 'file-rd-002', name: 'Deployment_Guide.docx', displayName: 'Deployment Guide v2', ext: 'docx', type: 'docx',
    size: 1048576, ownerId: 'user-003', ownerName: 'Rohan Das', visibility: 'private',
    shareLink: null, sharedWith: [], tags: ['devops', 'deployment'],
    description: 'Step-by-step deployment guide for production.', uploadedAt: '2026-03-11T09:30:00Z',
    updatedAt: '2026-03-11T09:30:00Z', downloads: 0, views: 4,
  },
];

function getTypeCategory(ext: string): string {
  const info = getFileTypeInfo(ext);
  const label = info?.label?.toLowerCase() || '';
  if (label === 'image') return 'image';
  if (label === 'video') return 'video';
  if (label === 'archive') return 'archive';
  if (label === 'spreadsheet') return 'spreadsheet';
  if (label === 'document') return 'document';
  if (label === 'pdf') return 'pdf';
  return 'other';
}

interface FileRowProps {
  file: typeof ALL_FILES[0];
}

function FileRow({ file }: FileRowProps) {
  const typeInfo = getFileTypeInfo(file.ext);
  const user = MOCK_USERS.find(u => u.id === file.ownerId);

  return (
    <div
      className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-150 hover:bg-[#1A2235] group"
      style={{ borderBottom: '1px solid rgba(30,45,69,0.4)' }}
    >
      {/* File icon */}
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center text-[10px] font-bold flex-shrink-0"
        style={{ background: typeInfo?.bg, color: typeInfo?.color }}
      >
        {file.ext.toUpperCase()}
      </div>

      {/* Name + tags */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
          {file.displayName}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[10px] font-mono" style={{ color: '#4B5563' }}>{file.name}</span>
          {file.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(30,45,69,0.8)', color: '#94A3B8' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Owner */}
      <div className="hidden md:flex items-center gap-2 w-36 flex-shrink-0">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #0066FF, #7C3AED)', color: 'white' }}
        >
          {user?.initials || '??'}
        </div>
        <span className="text-xs truncate" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>{file.ownerName}</span>
      </div>

      {/* Size */}
      <div className="hidden sm:block w-20 flex-shrink-0 text-right">
        <span className="text-xs font-mono" style={{ color: '#4B5563' }}>{formatBytes(file.size)}</span>
      </div>

      {/* Visibility */}
      <div className="hidden lg:flex items-center gap-1.5 w-20 flex-shrink-0">
        {file.visibility === 'public' ? (
          <><Globe size={11} style={{ color: '#10B981' }} /><span className="text-xs" style={{ color: '#10B981' }}>Public</span></>
        ) : (
          <><Lock size={11} style={{ color: '#4B5563' }} /><span className="text-xs" style={{ color: '#4B5563' }}>Private</span></>
        )}
      </div>

      {/* Stats */}
      <div className="hidden xl:flex items-center gap-3 w-28 flex-shrink-0">
        <span className="flex items-center gap-1 text-xs" style={{ color: '#4B5563' }}>
          <Eye size={11} />{file.views}
        </span>
        <span className="flex items-center gap-1 text-xs" style={{ color: '#4B5563' }}>
          <Download size={11} />{file.downloads}
        </span>
      </div>

      {/* Date */}
      <div className="hidden md:block w-20 flex-shrink-0 text-right">
        <span className="text-xs" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
          {getRelativeTime(file.uploadedAt)}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        <button className="p-1.5 rounded-lg hover:bg-[#0A0F1E] transition-colors" title="View" style={{ color: '#94A3B8' }}>
          <Eye size={14} />
        </button>
        <button className="p-1.5 rounded-lg hover:bg-[#0A0F1E] transition-colors" title="Download" style={{ color: '#94A3B8' }}>
          <Download size={14} />
        </button>
        {file.shareLink && (
          <button className="p-1.5 rounded-lg hover:bg-[#0A0F1E] transition-colors" title="Share" style={{ color: '#94A3B8' }}>
            <Share2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

export default function AllFilesClient() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [ownerFilter, setOwnerFilter] = useState('all');
  const [sortKey, setSortKey] = useState('uploadedAt_desc');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let files = [...ALL_FILES];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      files = files.filter(f =>
        f.displayName.toLowerCase().includes(q) ||
        f.name.toLowerCase().includes(q) ||
        f.ownerName.toLowerCase().includes(q) ||
        f.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Type filter
    if (typeFilter !== 'all') {
      files = files.filter(f => getTypeCategory(f.ext) === typeFilter);
    }

    // Visibility filter
    if (visibilityFilter !== 'all') {
      files = files.filter(f => f.visibility === visibilityFilter);
    }

    // Owner filter
    if (ownerFilter !== 'all') {
      files = files.filter(f => f.ownerId === ownerFilter);
    }

    // Sort
    const [sortField, sortDir] = sortKey.split('_');
    files.sort((a, b) => {
      let aVal: string | number = '';
      let bVal: string | number = '';
      if (sortField === 'uploadedAt') { aVal = a.uploadedAt; bVal = b.uploadedAt; }
      else if (sortField === 'name') { aVal = a.displayName.toLowerCase(); bVal = b.displayName.toLowerCase(); }
      else if (sortField === 'size') { aVal = a.size; bVal = b.size; }
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return files;
  }, [search, typeFilter, visibilityFilter, ownerFilter, sortKey]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleFilterChange = (setter: (v: string) => void, value: string) => {
    setter(value);
    setPage(1);
  };

  const hasActiveFilters = typeFilter !== 'all' || visibilityFilter !== 'all' || ownerFilter !== 'all';

  return (
    <div className="px-6 py-6 max-w-screen-2xl mx-auto xl:px-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#F1F5F9' }}>All Files</h1>
          <p className="text-sm mt-0.5" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
            {filtered.length} file{filtered.length !== 1 ? 's' : ''} across all users
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,102,255,0.12)', color: '#60A5FA', border: '1px solid rgba(0,102,255,0.2)' }}>
            {ALL_FILES.length} total
          </span>
        </div>
      </div>

      {/* Search + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#4B5563' }} />
          <input
            type="text"
            placeholder="Search files, owners, tags…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all duration-150"
            style={{
              background: 'rgba(26,34,53,0.6)',
              border: '1px solid rgba(30,45,69,0.8)',
              color: '#F1F5F9',
              fontFamily: 'DM Sans, sans-serif',
            }}
          />
          {search && (
            <button onClick={() => { setSearch(''); setPage(1); }} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#4B5563' }}>
              <X size={13} />
            </button>
          )}
        </div>

        {/* Sort */}
        <select
          value={sortKey}
          onChange={e => { setSortKey(e.target.value); setPage(1); }}
          className="px-3 py-2.5 rounded-xl text-sm outline-none cursor-pointer"
          style={{
            background: 'rgba(26,34,53,0.6)',
            border: '1px solid rgba(30,45,69,0.8)',
            color: '#94A3B8',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          {SORT_OPTIONS.map(o => <option key={o.key} value={o.key}>{o.label}</option>)}
        </select>

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
          style={{
            background: hasActiveFilters ? 'rgba(0,102,255,0.15)' : 'rgba(26,34,53,0.6)',
            border: hasActiveFilters ? '1px solid rgba(0,102,255,0.4)' : '1px solid rgba(30,45,69,0.8)',
            color: hasActiveFilters ? '#60A5FA' : '#94A3B8',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          <Filter size={14} />
          Filters
          {hasActiveFilters && (
            <span className="w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center" style={{ background: '#0066FF', color: 'white' }}>
              {[typeFilter !== 'all', visibilityFilter !== 'all', ownerFilter !== 'all'].filter(Boolean).length}
            </span>
          )}
        </button>
      </div>

      {/* Expanded Filters */}
      {showFilters && (
        <div
          className="p-4 rounded-xl mb-4 flex flex-wrap gap-6"
          style={{ background: 'rgba(26,34,53,0.5)', border: '1px solid rgba(30,45,69,0.8)' }}
        >
          {/* Type filter */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: '#4B5563' }}>File Type</p>
            <div className="flex flex-wrap gap-1.5">
              {FILE_TYPE_FILTERS.map(f => (
                <button
                  key={f.key}
                  onClick={() => handleFilterChange(setTypeFilter, f.key)}
                  className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-150"
                  style={{
                    background: typeFilter === f.key ? 'rgba(0,102,255,0.2)' : 'rgba(30,45,69,0.6)',
                    color: typeFilter === f.key ? '#60A5FA' : '#94A3B8',
                    border: typeFilter === f.key ? '1px solid rgba(0,102,255,0.4)' : '1px solid transparent',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Visibility filter */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: '#4B5563' }}>Visibility</p>
            <div className="flex gap-1.5">
              {VISIBILITY_FILTERS.map(f => (
                <button
                  key={f.key}
                  onClick={() => handleFilterChange(setVisibilityFilter, f.key)}
                  className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-150"
                  style={{
                    background: visibilityFilter === f.key ? 'rgba(16,185,129,0.15)' : 'rgba(30,45,69,0.6)',
                    color: visibilityFilter === f.key ? '#10B981' : '#94A3B8',
                    border: visibilityFilter === f.key ? '1px solid rgba(16,185,129,0.3)' : '1px solid transparent',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Owner filter */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: '#4B5563' }}>Owner</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => handleFilterChange(setOwnerFilter, 'all')}
                className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-150"
                style={{
                  background: ownerFilter === 'all' ? 'rgba(124,58,237,0.15)' : 'rgba(30,45,69,0.6)',
                  color: ownerFilter === 'all' ? '#A78BFA' : '#94A3B8',
                  border: ownerFilter === 'all' ? '1px solid rgba(124,58,237,0.3)' : '1px solid transparent',
                }}
              >
                All Users
              </button>
              {MOCK_USERS.filter(u => u.role !== 'admin').map(u => (
                <button
                  key={u.id}
                  onClick={() => handleFilterChange(setOwnerFilter, u.id)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all duration-150"
                  style={{
                    background: ownerFilter === u.id ? 'rgba(124,58,237,0.15)' : 'rgba(30,45,69,0.6)',
                    color: ownerFilter === u.id ? '#A78BFA' : '#94A3B8',
                    border: ownerFilter === u.id ? '1px solid rgba(124,58,237,0.3)' : '1px solid transparent',
                  }}
                >
                  {u.initials} · {u.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Clear */}
          {hasActiveFilters && (
            <div className="flex items-end">
              <button
                onClick={() => { setTypeFilter('all'); setVisibilityFilter('all'); setOwnerFilter('all'); setPage(1); }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs transition-all duration-150 hover:bg-[#1A2235]"
                style={{ color: '#EF4444' }}
              >
                <X size={11} /> Clear all
              </button>
            </div>
          )}
        </div>
      )}

      {/* Table Header */}
      <div
        className="hidden md:flex items-center gap-4 px-4 py-2 rounded-lg mb-1"
        style={{ background: 'rgba(26,34,53,0.4)' }}
      >
        <div className="w-9 flex-shrink-0" />
        <div className="flex-1 text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563' }}>File</div>
        <div className="hidden md:block w-36 flex-shrink-0 text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563' }}>Owner</div>
        <div className="hidden sm:block w-20 flex-shrink-0 text-right text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563' }}>Size</div>
        <div className="hidden lg:block w-20 flex-shrink-0 text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563' }}>Visibility</div>
        <div className="hidden xl:block w-28 flex-shrink-0 text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563' }}>Stats</div>
        <div className="hidden md:block w-20 flex-shrink-0 text-right text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563' }}>Uploaded</div>
        <div className="w-20 flex-shrink-0" />
      </div>

      {/* File Rows */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ background: 'rgba(26,34,53,0.4)', border: '1px solid rgba(30,45,69,0.6)' }}
      >
        {paginated.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'rgba(30,45,69,0.6)' }}>
              <Search size={20} style={{ color: '#4B5563' }} />
            </div>
            <p className="text-sm font-medium" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>No files match your filters</p>
            <button
              onClick={() => { setSearch(''); setTypeFilter('all'); setVisibilityFilter('all'); setOwnerFilter('all'); setPage(1); }}
              className="text-xs transition-colors hover:text-white"
              style={{ color: '#0066FF' }}
            >
              Clear all filters
            </button>
          </div>
        ) : (
          paginated.map(file => <FileRow key={file.id} file={file} />)
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg transition-all duration-150 disabled:opacity-30"
              style={{ background: 'rgba(26,34,53,0.6)', border: '1px solid rgba(30,45,69,0.8)', color: '#94A3B8' }}
            >
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className="w-8 h-8 rounded-lg text-xs font-semibold transition-all duration-150"
                style={{
                  background: page === p ? '#0066FF' : 'rgba(26,34,53,0.6)',
                  border: page === p ? 'none' : '1px solid rgba(30,45,69,0.8)',
                  color: page === p ? 'white' : '#94A3B8',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg transition-all duration-150 disabled:opacity-30"
              style={{ background: 'rgba(26,34,53,0.6)', border: '1px solid rgba(30,45,69,0.8)', color: '#94A3B8' }}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
