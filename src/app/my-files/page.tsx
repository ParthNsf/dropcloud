import React from 'react';
import AppLayout from '../../components/AppLayout';
import MyFilesClient from './components/MyFilesClient';
import { Toaster } from 'sonner';

// Backend integration: replace mock file state in MyFilesClient with API calls to GET /api/files?userId=current

export default function MyFilesPage() {
  return (
    <AppLayout storageUsed={13312} storageTotal={102400} plan="pro">
      <MyFilesClient />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1A2235',
            border: '1px solid #1E2D45',
            color: '#F1F5F9',
            fontFamily: 'DM Sans, sans-serif',
            borderRadius: '12px',
          },
        }}
      />
    </AppLayout>
  );
}