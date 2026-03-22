import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
  storageUsed?: number;
  storageTotal?: number;
  plan?: string;
}

export default function AppLayout({ children, title, storageUsed, storageTotal, plan }: AppLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden mesh-gradient">
      {/* Sidebar */}
      <div className="hidden lg:flex flex-col h-full">
        <Sidebar storageUsed={storageUsed} storageTotal={storageTotal} plan={plan} />
      </div>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden">
        <TopBar title={title} />
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          {children}
        </main>
      </div>
    </div>
  );
}