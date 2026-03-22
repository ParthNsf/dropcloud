import React from 'react';
import AppLayout from '../../components/AppLayout';
import UploadClient from './components/UploadClient';

// Backend integration: UploadClient handles file upload simulation — connect to POST /api/files for real uploads

export default function UploadPage() {
  return (
    <AppLayout title="Upload" storageUsed={13312} storageTotal={102400} plan="pro">
      <UploadClient />
    </AppLayout>
  );
}