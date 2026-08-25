'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { AdminDashboardView } from '@/components/dashboard/AdminDashboardView';

export default function AdminDashboardPage() {
  return (
    <DashboardLayout>
      {(activeTab) => <AdminDashboardView activeTab={activeTab} />}
    </DashboardLayout>
  );
}
