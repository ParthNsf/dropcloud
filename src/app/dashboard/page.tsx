import React from 'react';
import AppLayout from '../../components/AppLayout';
import WelcomeBanner from './components/WelcomeBanner';
import StatsGrid from './components/StatsGrid';
import RecentFilesGrid from './components/RecentFilesGrid';
import ActivityFeed from './components/ActivityFeed';
import UploadActivityChart from './components/UploadActivityChart';
import StorageBreakdownChart from './components/StorageBreakdownChart';
import QuickUploadZone from './components/QuickUploadZone';

// Backend integration: replace mock data with API calls to /api/dashboard/stats and /api/files/recent

export default function DashboardPage() {
  return (
    <AppLayout title="Dashboard" storageUsed={13312} storageTotal={102400} plan="pro">
      <div className="px-6 py-6 max-w-screen-2xl mx-auto space-y-6 xl:px-8 2xl:px-10">
        {/* Welcome Banner */}
        <WelcomeBanner />

        {/* Stats Grid */}
        <StatsGrid />

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
          <div className="lg:col-span-2" style={{ minHeight: 280 }}>
            <UploadActivityChart />
          </div>
          <div style={{ minHeight: 280 }}>
            <StorageBreakdownChart />
          </div>
        </div>

        {/* Recent Files + Activity + Upload */}
        <div className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
          {/* Recent files spans 2 cols */}
          <div className="xl:col-span-2 space-y-4">
            <RecentFilesGrid />
          </div>
          {/* Right column: Activity + Quick Upload */}
          <div className="flex flex-col gap-4">
            <div style={{ minHeight: 360 }}>
              <ActivityFeed />
            </div>
            <QuickUploadZone />
          </div>
        </div>

        {/* Last updated */}
        <p className="text-[11px] text-center pb-4" style={{ color: '#4B5563', fontFamily: 'JetBrains Mono, monospace' }}>
          Last updated · Mar 21, 2026 at 19:18 UTC
        </p>
      </div>
    </AppLayout>
  );
}