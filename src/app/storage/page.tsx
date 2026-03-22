import React from 'react';
import AppLayout from '../../components/AppLayout';
import StorageClient from './components/StorageClient';

export default function StoragePage() {
  return (
    <AppLayout title="Storage" storageUsed={13312} storageTotal={25600} plan="pro">
      <StorageClient />
    </AppLayout>
  );
}
