'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context';
import { PerformanceChart } from '@/components/common/PerformanceChart';
import { AttendanceHeatmap } from '@/components/common/AttendanceHeatmap';
import { MessagingInbox } from '@/components/messaging/MessagingInbox';
import { ChatbotWidget } from '@/components/chatbot/ChatbotWidget';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  Brain,
  Download,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  MessageSquare,
  X,
  FileText,
  Target,
  Award,
  BookOpen,
  User,
  Printer,
  ChevronRight,
} from 'lucide-react';

interface WorksheetPreview {
  title: string;
  subject: string;
  time: string;
  description: string;
  questions: string[];
  fileSize: string;
}

export function ParentDashboardView({ activeTab }: { activeTab: string }) {
  const { currentUser, students, marks, attendance, assignments, getAIInsightsForStudent, sendMessage } = useApp();
  const [activeModalSheet, setActiveModalSheet] = useState<WorksheetPreview | null>(null);

  const child = students.find((s) => s.id === currentUser.childId) || students[0];
  const childMarks = marks.filter((m) => m.studentId === child.id);
  const childAttendance = attendance.filter((a) => a.studentId === child.id);
  const insight = getAIInsightsForStudent(child.id);

  const handleRequestConsultation = () => {
    sendMessage({
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      receiverId: 'usr-teacher-1',
      receiverName: 'Prof. Rajesh Sharma (Class Teacher)',
      text: `Hello Prof. Rajesh, I would like to request an academic progress consultation regarding ${child.name}. Please let me know your available slots. Thank you!`,
    });
    alert(`Consultation request sent to Prof. Rajesh Sharma! Check for replies in Messages.`);
  };

  const upcomingExams = [
    { title: 'Mathematics Remedial Eval', date: 'Aug 28, 2026', time: '10:00 AM', status: 'Priority Focus' },
    { title: 'Physics Chapter Test', date: 'Sep 05, 2026', time: '11:30 AM', status: 'Scheduled' },
    { title: 'Half-Yearly Board Prep', date: 'Nov 15, 2026', time: '09:00 AM', status: 'Upcoming' },
  ];

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <SectionHeader
        title={`${child.name}'s Academic Dashboard`}
        subtitle={`${child.className} • Roll #${child.rollNumber} • Parent: ${currentUser.name}`}
        icon={User}
        action={
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-medium text-sm flex items-center gap-2 border border-purple-200 transition-all shadow-sm"
          >
            <Printer className="w-4 h-4 text-purple-600" />
            <span>Print Report</span>
          </button>
        }
      />

      {activeTab === 'overview' && (
        <>
          {/* KPI Cards Strip (Max 3 per row) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="Overall Exam Score"
              value={`${insight.overallAverage}%`}
              change={insight.overallAverage >= 70 ? 'Target benchmark met' : 'Needs attention'}
              changeType={insight.overallAverage >= 70 ? 'positive' : 'negative'}
              icon={Award}
            />

            <StatCard
              title="Attendance Standing"
              value={`${insight.attendancePercentage}%`}
              change={insight.attendanceAlert ? 'Below 75% threshold' : 'Regular Attendance'}
              changeType={insight.attendanceAlert ? 'negative' : 'positive'}
              icon={Calendar}
            />

            <StatCard
              title="Risk Level Status"
              value={insight.riskLevel}
              change={`${insight.weakSubjects.length} Weak Subject Flags`}
              changeType={insight.riskLevel === 'CRITICAL' || insight.riskLevel === 'HIGH' ? 'negative' : 'positive'}
              icon={Brain}
            />
          </div>
        </>
      )}

      {(activeTab === 'overview' || activeTab === 'insights') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Progress & Insights */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="space-y-5">
              <SectionHeader
                title="Subject Target Progress"
                subtitle="70% School Academic Target Benchmark"
                icon={Target}
              />

              {insight.attendanceAlert && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm">Attendance Alert (&lt;75%)</div>
                    <p className="text-xs text-rose-600 mt-0.5">{insight.attendanceAlertReason}</p>
                  </div>
                </div>
              )}

              {/* Subject Progress Bars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Array.from(new Set(childMarks.map((m) => m.subjectName))).map((subjName) => {
                  const subjMarks = childMarks.filter((m) => m.subjectName === subjName);
                  const avg = subjMarks.length > 0 ? Math.round(subjMarks.reduce((a, b) => a + b.percentage, 0) / subjMarks.length) : 0;
                  const isPassed = avg >= 70;
                  const isWeak = avg < 55;

                  return (
                    <div key={subjName} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-900">{subjName}</span>
                        <span className={`font-mono font-bold ${isWeak ? 'text-rose-600' : isPassed ? 'text-emerald-600' : 'text-purple-600'}`}>
                          {avg}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isWeak ? 'bg-rose-500' : isPassed ? 'bg-emerald-500' : 'bg-purple-600'
                          }`}
                          style={{ width: `${Math.min(avg, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Weak Subject Banners */}
              <div className="space-y-3 pt-2">
                <h4 className="font-heading font-poppins text-base font-semibold text-slate-900">Weak Subject Root Cause Flags:</h4>
                {insight.weakSubjects.length === 0 ? (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-sans flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>All subjects in healthy academic standing.</span>
                  </div>
                ) : (
                  insight.weakSubjects.map((w, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-rose-50/60 border border-rose-200 space-y-1.5 font-sans text-sm">
                      <div className="flex items-center justify-between font-semibold text-slate-900">
                        <span>{w.subjectName}</span>
                        <span className="text-rose-700 font-mono font-bold bg-rose-100 px-2 py-0.5 rounded border border-rose-200 text-xs">
                          Score: {w.currentScore}%
                        </span>
                      </div>
                      <p className="text-slate-600 font-normal">{w.riskReason}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Recommendations */}
              <div className="space-y-3 pt-2">
                <h4 className="font-heading font-poppins text-base font-semibold text-slate-900">Recommended Study Tasks:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {insight.recommendations.map((rec) => (
                    <div key={rec.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-100 text-purple-700 font-semibold border border-purple-200">
                          {rec.subjectName}
                        </span>
                        <h5 className="font-semibold text-xs text-slate-900 mt-2 mb-1">{rec.title}</h5>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">{rec.description}</p>
                      </div>
                      <button
                        onClick={() =>
                          setActiveModalSheet({
                            title: rec.title,
                            subject: rec.subjectName,
                            time: rec.estimatedTime || '30 Mins',
                            description: rec.description,
                            questions: [
                              'Solve quadratic equations step-by-step with real-world applications.',
                              'Review key formulas and complete practice problems.',
                            ],
                            fileSize: '1.4 MB PDF',
                          })
                        }
                        className="mt-2 text-xs text-purple-700 font-semibold flex items-center gap-1 hover:underline"
                      >
                        <Download className="w-3.5 h-3.5 text-purple-600" />
                        <span>Preview Practice Sheet</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <PerformanceChart marks={childMarks} />
          </div>

          {/* Right Column: Attendance & Class Teacher */}
          <div className="space-y-6">
            <AttendanceHeatmap records={childAttendance} />

            {/* Upcoming Schedule */}
            <Card className="space-y-3">
              <SectionHeader title="Upcoming Exams" icon={Calendar} />
              <div className="space-y-2.5 text-xs">
                {upcomingExams.map((ex, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between font-semibold text-slate-900">
                      <span>{ex.title}</span>
                      <span className="text-[10px] font-mono text-purple-700 bg-purple-100 px-2 py-0.5 rounded border border-purple-200">
                        {ex.status}
                      </span>
                    </div>
                    <div className="text-slate-500 font-mono text-[11px]">{ex.date} • {ex.time}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Lead Teacher Card */}
            <Card className="space-y-3">
              <SectionHeader title="Class Lead Teacher" icon={MessageSquare} />
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center border border-purple-200">
                    P
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-slate-900">Prof. Rajesh Sharma</div>
                    <div className="text-xs text-slate-500">Grade 10-A Lead Teacher</div>
                  </div>
                </div>

                <button
                  onClick={handleRequestConsultation}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs flex items-center justify-center space-x-2 transition-all shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Request Consultation</span>
                </button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'performance' && <PerformanceChart marks={childMarks} />}
      {activeTab === 'attendance' && <AttendanceHeatmap records={childAttendance} />}

      {activeTab === 'resources' && (
        <Card className="space-y-4">
          <SectionHeader title="Study Resources & Assignments" icon={BookOpen} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {assignments.map((asg) => (
              <div key={asg.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between font-semibold text-slate-900">
                  <span className="text-purple-700 font-mono bg-purple-100 px-2 py-0.5 rounded border border-purple-200">
                    {asg.subjectName}
                  </span>
                  <span className="text-slate-500">Due: {asg.dueDate}</span>
                </div>
                <h4 className="font-semibold text-sm text-slate-900">{asg.title}</h4>
                <p className="text-slate-500 font-medium">{asg.description}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'messages' && <MessagingInbox />}

      <ChatbotWidget />

      {/* Modal */}
      {activeModalSheet && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-lg p-6 space-y-4 border border-slate-200 shadow-2xl animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold text-base text-slate-900">{activeModalSheet.title}</h3>
              </div>
              <button onClick={() => setActiveModalSheet(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium bg-slate-50 p-3 rounded-xl border border-slate-200">
              {activeModalSheet.description}
            </p>
            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-500">{activeModalSheet.fileSize}</span>
              <button
                onClick={() => {
                  alert(`Downloading practice sheet "${activeModalSheet.title}"...`);
                  setActiveModalSheet(null);
                }}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs flex items-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

