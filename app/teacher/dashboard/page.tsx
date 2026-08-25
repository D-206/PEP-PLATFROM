'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { TeacherDashboardView } from '@/components/dashboard/TeacherDashboardView';

export default function TeacherDashboardPage() {
  return (
    <DashboardLayout>
      {(activeTab) => <TeacherDashboardView activeTab={activeTab} />}
    </DashboardLayout>
  );
}
