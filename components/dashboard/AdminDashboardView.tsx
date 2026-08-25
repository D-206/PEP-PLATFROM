'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context';
import { DataTable } from '@/components/common/DataTable';
import { registerUser } from '@/lib/auth';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  Users,
  GraduationCap,
  Activity,
  ShieldCheck,
  UserCheck,
  Plus,
  BarChart3,
  X,
  CheckCircle2,
} from 'lucide-react';

export function AdminDashboardView({ activeTab }: { activeTab: string }) {
  const { users, students, logs, toggleUserStatus, registerUserAccount } = useApp();
  const teachers = users.filter((u) => u.role === 'TEACHER');

  const [showFacultyModal, setShowFacultyModal] = useState(false);
  const [facName, setFacName] = useState('');
  const [facEmail, setFacEmail] = useState('');
  const [facPhone, setFacPhone] = useState('');
  const [facClass, setFacClass] = useState('Grade 10-A');
  const [facSuccess, setFacSuccess] = useState('');
  const [facError, setFacError] = useState('');

  const handleAddFaculty = (e: React.FormEvent) => {
    e.preventDefault();
    setFacError('');
    setFacSuccess('');

    const res = registerUser(facName, facEmail, 'teacher123', 'TEACHER', facPhone);
    if (!res.success || !res.user || !res.token) {
      setFacError(res.error || 'Failed to create faculty account.');
      return;
    }

    registerUserAccount(res.user, res.token);
    setFacSuccess(`Faculty account created for ${facName}! Password set to teacher123`);
    setFacName('');
    setFacEmail('');
    setFacPhone('');
    setTimeout(() => {
      setFacSuccess('');
      setShowFacultyModal(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <SectionHeader
        title="Admin Control Center"
        subtitle="User management, role controls, and system analytics"
        icon={ShieldCheck}
      />

      {/* KPI Cards (Max 3 per row) */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Enrolled Students" value={students.length} icon={Users} />
          <StatCard title="Faculty Members" value={teachers.length} icon={GraduationCap} />
          <StatCard title="Parental Engagement" value="92.4%" change="Healthy Active" changeType="positive" icon={UserCheck} />
        </div>
      )}

      {/* Main Views */}
      {(activeTab === 'overview' || activeTab === 'settings') && (
        <div className="space-y-6">
          <Card className="space-y-4">
            <SectionHeader
              title="Faculty Management"
              subtitle="Provision and manage teacher accounts"
              icon={GraduationCap}
              action={
                <button
                  onClick={() => setShowFacultyModal(true)}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Faculty</span>
                </button>
              }
            />

            <DataTable
              data={teachers}
              searchPlaceholder="Search faculty..."
              searchKey="name"
              columns={[
                { header: 'Faculty Name', accessor: 'name', sortable: true },
                { header: 'Email Address', accessor: 'email', sortable: true },
                { header: 'Contact Phone', accessor: 'phone' },
                {
                  header: 'Status',
                  accessor: (item) => (
                    <span
                      className={`font-mono text-xs px-2.5 py-0.5 rounded-full border font-semibold ${
                        item.active
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}
                    >
                      {item.active ? 'ACTIVE' : 'INACTIVE'}
                    </span>
                  ),
                },
                {
                  header: 'Actions',
                  accessor: (item) => (
                    <button
                      onClick={() => toggleUserStatus(item.id)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                        item.active
                          ? 'bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-200'
                      }`}
                    >
                      {item.active ? 'Deactivate' : 'Activate'}
                    </button>
                  ),
                },
              ]}
            />
          </Card>

          {/* Audit Logs */}
          <Card className="space-y-4">
            <SectionHeader title="System Audit Logs" icon={Activity} />
            <DataTable
              data={logs}
              searchPlaceholder="Search logs..."
              columns={[
                { header: 'Timestamp', accessor: (item) => <span className="font-mono text-slate-700">{item.timestamp}</span> },
                { header: 'User', accessor: 'user' },
                {
                  header: 'Role',
                  accessor: (item) => (
                    <span className="font-mono text-purple-700 bg-purple-100 px-2 py-0.5 rounded border border-purple-200 font-semibold text-xs">
                      {item.role}
                    </span>
                  ),
                },
                { header: 'Action', accessor: 'action' },
              ]}
            />
          </Card>
        </div>
      )}

      {/* Modal */}
      {showFacultyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 space-y-4 border border-slate-200 shadow-2xl animate-in fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-purple-600" />
                <h3 className="font-bold text-base text-slate-900">Provision Faculty</h3>
              </div>
              <button onClick={() => setShowFacultyModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            {facError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {facError}
              </div>
            )}

            {facSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{facSuccess}</span>
              </div>
            )}

            <form onSubmit={handleAddFaculty} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-600 mb-1 font-medium">Full Name</label>
                <input
                  type="text"
                  value={facName}
                  onChange={(e) => setFacName(e.target.value)}
                  placeholder="Dr. Sunita Rao"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-600 mb-1 font-medium">Email</label>
                <input
                  type="email"
                  value={facEmail}
                  onChange={(e) => setFacEmail(e.target.value)}
                  placeholder="s.rao@pep.edu"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none"
                  required
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowFacultyModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-sm"
                >
                  Create Faculty
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


