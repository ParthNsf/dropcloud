'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Globe, Lock, Tag, X, Copy, Check, ExternalLink, CheckCircle2 } from 'lucide-react';
import { generateShareId, formatBytes } from '../../../data/mockData';

interface SettingsFormData {
  displayName: string;
  description: string;
  visibility: 'public' | 'private';
  tags: string;
}

interface FileSettingsStepProps {
  files: File[];
  onComplete: () => void;
}

export default function FileSettingsStep({ files, onComplete }: FileSettingsStepProps) {
  const [visibility, setVisibility] = useState<'public' | 'private'>('private');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shareLinks, setShareLinks] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [activeFileIndex, setActiveFileIndex] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<SettingsFormData>({
    defaultValues: {
      displayName: files[0]?.name.replace(/\.[^.]+$/, '') || '',
      description: '',
      visibility: 'private',
      tags: '',
    },
  });

  function addTag() {
    const cleaned = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
    if (cleaned && !tags.includes(cleaned) && tags.length < 8) {
      setTags((prev) => [...prev, cleaned]);
      setTagInput('');
    }
  }

  function removeTag(tag: string) {
    setTags((prev) => prev.filter((t) => t !== tag));
  }

  function handleTagKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  }

  function copyLink(index: number, link: string) {
    navigator.clipboard.writeText(`https://${link}`).catch(() => {});
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  }

  async function onSubmit(data: SettingsFormData) {
    setIsSubmitting(true);
    // Backend integration: POST /api/files with FormData including file, displayName, visibility, tags, description
    await new Promise((r) => setTimeout(r, 1200));
    const links = files.map(() =>
      data.visibility === 'public' ? `dropcloud.io/s/${generateShareId()}` : ''
    );
    setShareLinks(links);
    setIsSubmitting(false);
    setSubmitted(true);
    toast.success(`${files.length} file${files.length > 1 ? 's' : ''} saved to your DropCloud`);
  }

  if (submitted) {
    return (
      <div className="space-y-6 slide-up">
        {/* Success hero */}
        <div
          className="relative overflow-hidden rounded-2xl p-8 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.12) 0%, rgba(0,102,255,0.08) 100%)',
            border: '1px solid rgba(16,185,129,0.2)',
          }}
        >
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(16,185,129,0.15)' }}>
            <CheckCircle2 size={32} style={{ color: '#10B981' }} />
          </div>
          <h3 className="text-2xl font-bold mb-2" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
            Files Saved!
          </h3>
          <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
            {files.length} file{files.length > 1 ? 's' : ''} uploaded and ready to share.
          </p>
        </div>

        {/* Share links */}
        {shareLinks.some((l) => l) && (
          <div className="glass-card p-5 space-y-3">
            <h4 className="text-sm font-bold mb-3" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>Share Links</h4>
            {shareLinks.map((link, i) => (
              link ? (
                <div key={`share-link-${i}`} className="space-y-1.5">
                  <p className="text-xs" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
                    {files[i]?.name}
                  </p>
                  <div
                    className="flex items-center gap-2 p-3 rounded-xl"
                    style={{ background: 'rgba(0,102,255,0.06)', border: '1px solid rgba(0,102,255,0.15)' }}
                  >
                    <ExternalLink size={14} style={{ color: '#0066FF', flexShrink: 0 }} />
                    <span
                      className="flex-1 text-sm truncate font-mono"
                      style={{ color: '#60A5FA', fontFamily: 'JetBrains Mono, monospace' }}
                    >
                      https://{link}
                    </span>
                    <button
                      onClick={() => copyLink(i, link)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium flex-shrink-0 transition-all duration-150"
                      style={{
                        background: copiedIndex === i ? 'rgba(16,185,129,0.15)' : 'rgba(0,102,255,0.15)',
                        color: copiedIndex === i ? '#10B981' : '#60A5FA',
                        fontFamily: 'DM Sans, sans-serif',
                      }}
                    >
                      {copiedIndex === i ? <Check size={12} /> : <Copy size={12} />}
                      {copiedIndex === i ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
              ) : null
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onComplete}
            className="flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-[#111827]"
            style={{ border: '1px solid #1E2D45', color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
          >
            Upload More Files
          </button>
          <a
            href="/my-files"
            className="btn-primary flex-1 flex items-center justify-center gap-2 py-3 text-sm"
          >
            View My Files
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* File selector if multiple */}
      {files.length > 1 && (
        <div className="glass-card p-4">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
            Configuring settings for all {files.length} files
          </p>
          <div className="flex flex-wrap gap-2">
            {files.map((f, i) => (
              <button
                key={`file-tab-${i}-${f.name}`}
                type="button"
                onClick={() => {
                  setActiveFileIndex(i);
                  setValue('displayName', f.name.replace(/\.[^.]+$/, ''));
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150"
                style={{
                  background: activeFileIndex === i ? 'rgba(0,102,255,0.15)' : 'rgba(10,15,30,0.6)',
                  border: activeFileIndex === i ? '1px solid rgba(0,102,255,0.3)' : '1px solid #1E2D45',
                  color: activeFileIndex === i ? '#60A5FA' : '#94A3B8',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                {f.name.length > 20 ? f.name.slice(0, 20) + '...' : f.name}
                <span style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
                  {formatBytes(f.size)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Display name */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
          Display Name
        </label>
        <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
          A human-readable title for this file — different from the filename.
        </p>
        <input
          {...register('displayName', {
            required: 'Display name is required',
            minLength: { value: 2, message: 'Must be at least 2 characters' },
            maxLength: { value: 80, message: 'Maximum 80 characters' },
          })}
          type="text"
          placeholder="e.g. Project Proposal Q1 2026"
          className="w-full px-4 py-2.5 text-sm rounded-xl outline-none transition-all duration-150"
          style={{
            background: 'rgba(10,15,30,0.6)',
            border: errors.displayName ? '1px solid #EF4444' : '1px solid #1E2D45',
            color: '#F1F5F9',
            fontFamily: 'DM Sans, sans-serif',
          }}
          onFocus={(e) => { if (!errors.displayName) e.target.style.borderColor = '#0066FF'; }}
          onBlur={(e) => { if (!errors.displayName) e.target.style.borderColor = '#1E2D45'; }}
        />
        {errors.displayName && (
          <p className="text-xs" style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif' }}>
            {errors.displayName.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
          Description
          <span className="ml-2 text-xs font-normal" style={{ color: '#4B5563' }}>optional</span>
        </label>
        <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
          Add context about this file for you and anyone you share it with.
        </p>
        <textarea
          {...register('description', { maxLength: { value: 300, message: 'Maximum 300 characters' } })}
          placeholder="Brief description of what this file contains..."
          rows={3}
          className="w-full px-4 py-2.5 text-sm rounded-xl outline-none transition-all duration-150 resize-none"
          style={{
            background: 'rgba(10,15,30,0.6)',
            border: errors.description ? '1px solid #EF4444' : '1px solid #1E2D45',
            color: '#F1F5F9',
            fontFamily: 'DM Sans, sans-serif',
          }}
          onFocus={(e) => { if (!errors.description) e.target.style.borderColor = '#0066FF'; }}
          onBlur={(e) => { if (!errors.description) e.target.style.borderColor = '#1E2D45'; }}
        />
        {errors.description && (
          <p className="text-xs" style={{ color: '#EF4444', fontFamily: 'DM Sans, sans-serif' }}>
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Visibility */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
          Visibility
        </label>
        <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
          Public files get a shareable link. Private files are only visible to you.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {(['private', 'public'] as const).map((vis) => (
            <button
              key={`vis-${vis}`}
              type="button"
              onClick={() => setVisibility(vis)}
              className="flex items-center gap-3 p-4 rounded-xl text-left transition-all duration-150"
              style={{
                background: visibility === vis
                  ? vis === 'public' ? 'rgba(16,185,129,0.1)' : 'rgba(0,102,255,0.1)'
                  : 'rgba(10,15,30,0.6)',
                border: visibility === vis
                  ? vis === 'public' ? '2px solid rgba(16,185,129,0.4)' : '2px solid rgba(0,102,255,0.4)'
                  : '2px solid #1E2D45',
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: visibility === vis
                    ? vis === 'public' ? 'rgba(16,185,129,0.15)' : 'rgba(0,102,255,0.15)'
                    : 'rgba(30,45,69,0.6)',
                }}
              >
                {vis === 'public'
                  ? <Globe size={16} style={{ color: visibility === vis ? '#10B981' : '#4B5563' }} />
                  : <Lock size={16} style={{ color: visibility === vis ? '#60A5FA' : '#4B5563' }} />
                }
              </div>
              <div>
                <p className="text-sm font-semibold capitalize" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
                  {vis}
                </p>
                <p className="text-[11px]" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
                  {vis === 'public' ? 'Anyone with link' : 'Only you'}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold" style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}>
          Tags
          <span className="ml-2 text-xs font-normal" style={{ color: '#4B5563' }}>optional · up to 8</span>
        </label>
        <p className="text-xs" style={{ color: '#4B5563', fontFamily: 'DM Sans, sans-serif' }}>
          Press Enter or comma to add a tag. Tags help you find files quickly.
        </p>
        <div
          className="flex flex-wrap gap-2 p-3 rounded-xl min-h-[48px] transition-all duration-150 cursor-text"
          style={{ background: 'rgba(10,15,30,0.6)', border: '1px solid #1E2D45' }}
          onClick={() => document.getElementById('tag-input')?.focus()}
        >
          {tags.map((tag) => (
            <span
              key={`input-tag-${tag}`}
              className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(0,102,255,0.12)', color: '#60A5FA', fontFamily: 'DM Sans, sans-serif' }}
            >
              <Tag size={10} />
              {tag}
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); removeTag(tag); }}
                className="hover:opacity-70 transition-opacity"
              >
                <X size={10} />
              </button>
            </span>
          ))}
          <input
            id="tag-input"
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder={tags.length === 0 ? 'Add tags...' : ''}
            className="flex-1 min-w-24 bg-transparent outline-none text-sm"
            style={{ color: '#F1F5F9', fontFamily: 'DM Sans, sans-serif' }}
            disabled={tags.length >= 8}
          />
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-5 py-3 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-[#111827]"
          style={{ border: '1px solid #1E2D45', color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
        >
          Back
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex-1 flex items-center justify-center gap-2 py-3 text-sm"
          style={{ minWidth: 160 }}
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Saving files...
            </>
          ) : (
            <>
              Save {files.length} File{files.length > 1 ? 's' : ''} to DropCloud
            </>
          )}
        </button>
      </div>
    </form>
  );
}