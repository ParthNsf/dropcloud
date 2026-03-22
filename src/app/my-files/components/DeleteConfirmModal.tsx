'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, X, Trash2 } from 'lucide-react';

interface DeleteConfirmModalProps {
  fileName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({ fileName, onConfirm, onCancel }: DeleteConfirmModalProps) {
  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') onCancel();
    }
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 fade-in"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl p-6 slide-up"
        style={{ background: '#1A2235', border: '1px solid #1E2D45' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(239,68,68,0.12)' }}>
            <AlertTriangle size={22} style={{ color: '#EF4444' }} />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-1" style={{ color: '#F1F5F9', fontFamily: 'Syne, sans-serif' }}>
              Delete File?
            </h3>
            <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}>
              This will permanently delete{' '}
              <span className="font-semibold" style={{ color: '#F1F5F9' }}>{fileName}</span>.
              All share links will stop working immediately.
            </p>
          </div>
          <button
            onClick={onCancel}
            className="ml-auto p-1.5 rounded-lg hover:bg-[#111827] transition-colors duration-100"
            style={{ color: '#4B5563' }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-3 rounded-xl mb-5" style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}>
          <p className="text-xs" style={{ color: '#FCA5A5', fontFamily: 'DM Sans, sans-serif' }}>
            ⚠️ This action cannot be undone. The file will be removed from all shared locations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-[#111827]"
            style={{ border: '1px solid #1E2D45', color: '#94A3B8', fontFamily: 'DM Sans, sans-serif' }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="btn-danger flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm"
          >
            <Trash2 size={15} />
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
}