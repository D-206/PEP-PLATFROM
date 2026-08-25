'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ParentDashboardView } from '@/components/dashboard/ParentDashboardView';

export default function ParentDashboardPage() {
  return (
    <DashboardLayout>
      {(activeTab) => <ParentDashboardView activeTab={activeTab} />}
    </DashboardLayout>
  );
}
