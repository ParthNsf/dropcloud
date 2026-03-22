import React from 'react';
import AppLayout from '../../components/AppLayout';
import AllFilesClient from './components/AllFilesClient';

export default function AllFilesPage() {
  return (
    <AppLayout title="All Files" storageUsed={13312} storageTotal={102400} plan="pro">
      <AllFilesClient />
    </AppLayout>
  );
}
