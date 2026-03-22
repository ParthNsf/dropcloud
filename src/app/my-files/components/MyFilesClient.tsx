'use client';

import React, { useState, useMemo } from 'react';
import { toast } from 'sonner';
import { LayoutGrid, List, SortAsc, Search, Filter, X, Upload } from 'lucide-react';
import Link from 'next/link';
import { MOCK_FILES } from '../../../data/mockData';
import FileFilters from './FileFilters';
import FileGridCard from './FileGridCard';
import FileListRow from './FileListRow';
import BulkActionBar from './BulkActionBar';
import DeleteConfirmModal from './DeleteConfirmModal';

const SORT_OPTIONS = [
  { key: 'sort-date-desc', value: 'date-desc', label: 'Newest First' },
  { key: 'sort-date-asc', value: 'date-asc', label: 'Oldest First' },
  { key: 'sort-name-asc', value: 'name-asc', label: 'Name A–Z' },
  { key: 'sort-name-desc', value: 'name-desc', label: 'Name Z–A' },
  { key: 'sort-size-desc', value: 'size-desc', label: 'Largest First' },
  { key: 'sort-size-asc', value: 'size-asc', label: 'Smallest First' },
];

const TYPE_MAP: Record<string, string[]> = {
  all: [],
  images: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
  documents: ['pdf', 'docx', 'doc', 'txt', 'pptx'],
  videos: ['mp4', 'mov', 'avi', 'mkv'],
  archives: ['zip', 'rar', '7z', 'tar'],
  others: ['xlsx', 'xls', 'mp3', 'wav'],
};

export default function MyFilesClient() {
  const [files, setFiles] = useState(MOCK_FILES);
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('date-desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [sortOpen, setSortOpen] = useState(false);

  // Backend integration: replace with API call to GET /api/files?userId=current
  const filteredFiles = useMemo(() => {
    let result = [...files];

    // Filter by type
    if (activeFilter !== 'all') {
      const exts = TYPE_MAP[activeFilter] || [];
      result = result.filter((f) => exts.includes(f.ext.toLowerCase()));
    }

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (f) => f.displayName.toLowerCase().includes(q) || f.name.toLowerCase().includes(q) || f.tags.some((t) => t.includes(q))
      );
    }

    // Sort
    switch (sortBy) {
      case 'date-asc':
        result.sort((a, b) => new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime());
        break;
      case 'date-desc':
        result.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
        break;
      case 'name-asc':
        result.sort((a, b) => a.displayName.localeCompare(b.displayName));
        break;
      case 'name-desc':
        result.sort((a, b) => b.displayName.localeCompare(a.displayName));
        break;
      case 'size-desc':
        result.sort((a, b) => b.size - a.size);
        break;
      case 'size-asc':
        result.sort((a, b) => a.size - b.size);
        break;
    }

    return result;
  }, [files, activeFilter, searchQuery, sortBy]);

  function handleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleDelete(id: string) {
    setDeleteTarget(id);
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    const file = files.find((f) => f.id === deleteTarget);
    setFiles((prev) => prev.filter((f) => f.id !== deleteTarget));
    setSelectedIds((prev) => { const next = new Set(prev); next.delete(deleteTarget); return next; });
    setDeleteTarget(null);
    toast.success(`"${file?.displayName}" deleted successfully`);
  }

  function handleToggleVisibility(id: string) {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, visibility: f.visibility === 'public' ? 'private' : 'public' } : f
      )
    );
    const file = files.find((f) => f.id === id);
    const newVis = file?.visibility === 'public' ? 'private' : 'public';
    toast.success(`"${file?.displayName}" is now ${newVis}`);
  }

  function handleBulkDelete() {
    const count = selectedIds.size;
    setFiles((prev) => prev.filter((f) => !selectedIds.has(f.id)));
    setSelectedIds(new Set());
    toast.success(`${count} file${count > 1 ? 's' : ''} deleted`);
  }

  function handleBulkDownload() {
    toast.success(`Downloading ${selectedIds.size} file${selectedIds.size > 1 ? 's' : ''}...`);
    setSelectedIds(new Set());
  }

  function handleBulkMakePublic() {
    setFiles((prev) =>
      prev.map((f) => selectedIds.has(f.id) ? { ...f, visibility: 'public' } : f)
    );
    toast.success(`${selectedIds.size} files made public`);
    setSelectedIds(new Set());
  }

  function handleBulkMakePrivate() {
    setFiles((prev) =>
      prev.map((f) => selectedIds.has(f.id) ? { ...f, visibility: 'private' } : f)
    );
    toast.success(`${selectedIds.size} files made private`);
    setSelectedIds(new Set());
  }

  const deleteTargetFile = deleteTarget ? files.find((f) => f.id === deleteTarget) : null;
  const currentSortLabel = SORT_OPTIONS.find((s) => s.value === sortBy)?.label || 'Sort';

  return (
    <div className="px-6 py-6 max-w-screen-2xl mx-auto xl:px-8 2xl:px-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>My Files</h1>
          <p className="text-sm mt-0.5" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
            {files.length} files · {filteredFiles.length} shown
          </p>
        </div>
        <Link
          href="/upload"
          className="btn-primary flex items-center gap-2 px-4 py-2.5 text-sm"
        >
          <Upload size={15} />
          Upload Files
        </Link>
      </div>

      {/* Toolbar */}
      <div className="glass-card p-4 mb-6 space-y-4">
        {/* Filter Tabs */}
        <FileFilters activeFilter={activeFilter} onFilterChange={(id) => { setActiveFilter(id); setSelectedIds(new Set()); }} />

        <div className="flex items-center gap-3 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-48">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#4B5563' }} />
            <input
              type="text"
              placeholder="Search by name or tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-9 py-2 text-sm rounded-lg outline-none transition-all duration-150"
              style={{
                background: 'rgba(10,15,30,0.6)',
                border: '1px solid #1E2D45',
                color: '#F1F5F9',
                fontFamily: 'DM Sans, sans-serif',
              }}
              onFocus={(e) => { e.target.style.borderColor = '#0066FF'; }}
              onBlur={(e) => { e.target.style.borderColor = '#1E2D45'; }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-80 transition-opacity"
                style={{ color: '#4B5563' }}
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 hover:bg-[#111827]"
              style={{ background: 'rgba(10,15,30,0.6)', border: '1px solid #1E2D45', color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
            >
              <SortAsc size={15} />
              {currentSortLabel}
            </button>
            {sortOpen && (
              <div
                className="absolute right-0 top-full mt-1 w-44 rounded-xl overflow-hidden shadow-2xl z-30 fade-in"
                style={{ background: '#1A2235', border: '1px solid #1E2D45' }}
              >
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => { setSortBy(opt.value); setSortOpen(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm transition-colors duration-100 hover:bg-[#111827]"
                    style={{
                      color: sortBy === opt.value ? '#60A5FA' : '#F1F5F9',
                      background: sortBy === opt.value ? 'rgba(0,102,255,0.08)' : 'transparent',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* View toggle */}
          <div
            className="flex items-center rounded-lg overflow-hidden flex-shrink-0"
            style={{ background: 'rgba(10,15,30,0.6)', border: '1px solid #1E2D45' }}
          >
            <button
              onClick={() => setViewMode('grid')}
              className="p-2 transition-all duration-150"
              style={{
                background: viewMode === 'grid' ? 'rgba(0,102,255,0.15)' : 'transparent',
                color: viewMode === 'grid' ? '#60A5FA' : '#4B5563',
              }}
              title="Grid view"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className="p-2 transition-all duration-150"
              style={{
                background: viewMode === 'list' ? 'rgba(0,102,255,0.15)' : 'transparent',
                color: viewMode === 'list' ? '#60A5FA' : '#4B5563',
              }}
              title="List view"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* File count + select all */}
      {filteredFiles.length > 0 && (
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
            {filteredFiles.length} file{filteredFiles.length !== 1 ? 's' : ''}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
          <button
            onClick={() => {
              if (selectedIds.size === filteredFiles.length) {
                setSelectedIds(new Set());
              } else {
                setSelectedIds(new Set(filteredFiles.map((f) => f.id)));
              }
            }}
            className="text-xs font-medium transition-colors duration-150 hover:opacity-80"
            style={{ color: '#0066FF', fontFamily: 'DM Sans, sans-serif' }}
          >
            {selectedIds.size === filteredFiles.length ? 'Deselect all' : 'Select all'}
          </button>
        </div>
      )}

      {/* Empty state */}
      {filteredFiles.length === 0 && (
        <div className="glass-card flex flex-col items-center justify-center py-20 text-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: 'rgba(0,102,255,0.08)' }}
          >
            <Filter size={28} style={{ color: '#0066FF' }} />
          </div>
          <h3 className="text-lg font-bold mb-2" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
            {searchQuery ? `No files match "${searchQuery}"` : 'No files in this category'}
          </h3>
          <p className="text-sm mb-6 max-w-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
            {searchQuery
              ? 'Try a different search term or clear the filter.'
              : 'Upload files to see them here, or switch to a different category tab.'}
          </p>
          <div className="flex items-center gap-3">
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 hover:bg-[#111827]"
                style={{ border: '1px solid #1E2D45', color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
              >
                Clear Search
              </button>
            )}
            <Link href="/upload" className="btn-primary flex items-center gap-2 px-4 py-2 text-sm">
              <Upload size={14} />
              Upload Files
            </Link>
          </div>
        </div>
      )}

      {/* Grid View */}
      {filteredFiles.length > 0 && viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
          {filteredFiles.map((file) => (
            <FileGridCard
              key={`grid-${file.id}`}
              file={file}
              selected={selectedIds.has(file.id)}
              onSelect={handleSelect}
              onDelete={handleDelete}
              onToggleVisibility={handleToggleVisibility}
            />
          ))}
        </div>
      )}

      {/* List View */}
      {filteredFiles.length > 0 && viewMode === 'list' && (
        <div className="glass-card overflow-hidden">
          {/* List header */}
          <div
            className="flex items-center gap-4 px-4 py-2.5 border-b border-[#1E2D45]"
            style={{ background: 'rgba(10,15,30,0.4)' }}
          >
            <div className="w-5 flex-shrink-0" />
            <div className="w-9 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>Name</span>
            </div>
            <div className="hidden xl:block w-28 flex-shrink-0">
              <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>Tags</span>
            </div>
            <div className="w-20 flex-shrink-0">
              <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>Visibility</span>
            </div>
            <div className="w-16 text-right flex-shrink-0">
              <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>Size</span>
            </div>
            <div className="w-12 text-center flex-shrink-0">
              <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>DLs</span>
            </div>
            <div className="hidden lg:block w-20 text-right flex-shrink-0">
              <span className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>Date</span>
            </div>
            <div className="w-24 flex-shrink-0" />
          </div>
          <div className="divide-y divide-[#1E2D45]">
            {filteredFiles.map((file) => (
              <FileListRow
                key={`list-${file.id}`}
                file={file}
                selected={selectedIds.has(file.id)}
                onSelect={handleSelect}
                onDelete={handleDelete}
                onToggleVisibility={handleToggleVisibility}
              />
            ))}
          </div>
        </div>
      )}

      {/* Bulk Action Bar */}
      <BulkActionBar
        selectedCount={selectedIds.size}
        onClearSelection={() => setSelectedIds(new Set())}
        onBulkDelete={handleBulkDelete}
        onBulkDownload={handleBulkDownload}
        onBulkMakePublic={handleBulkMakePublic}
        onBulkMakePrivate={handleBulkMakePrivate}
      />

      {/* Delete Confirm Modal */}
      {deleteTarget && deleteTargetFile && (
        <DeleteConfirmModal
          fileName={deleteTargetFile.displayName}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}