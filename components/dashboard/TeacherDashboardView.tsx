'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context';
import { WeakSubjectBadge } from '@/components/common/WeakSubjectBadge';
import { MessagingInbox } from '@/components/messaging/MessagingInbox';
import { Card } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  GraduationCap,
  CalendarCheck,
  BookOpen,
  Bell,
  Upload,
  FileSpreadsheet,
  AlertTriangle,
  Plus,
  CheckCircle2,
  Users,
  Award,
} from 'lucide-react';

export function TeacherDashboardView({ activeTab }: { activeTab: string }) {
  const {
    students,
    marks,
    addMark,
    addBulkMarks,
    recordAttendance,
    addAssignment,
    sendNotification,
    getAIInsightsForStudent,
  } = useApp();

  const [selectedStudent, setSelectedStudent] = useState(students[0]?.id || '');
  const [selectedSubject, setSelectedSubject] = useState('sub-math');
  const [selectedExam, setSelectedExam] = useState('ex-qtr');
  const [scoreInput, setScoreInput] = useState('');
  const [maxScoreInput, setMaxScoreInput] = useState('100');
  const [markNotes, setMarkNotes] = useState('');
  const [markSuccessMsg, setMarkSuccessMsg] = useState('');

  const [csvText, setCsvText] = useState('');
  const [csvMsg, setCsvMsg] = useState('');

  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, 'PRESENT' | 'ABSENT' | 'LATE'>>({
    'std-1001': 'ABSENT',
    'std-1002': 'PRESENT',
    'std-1003': 'PRESENT',
    'std-1004': 'ABSENT',
    'std-1005': 'PRESENT',
  });

  const [asgTitle, setAsgTitle] = useState('');
  const [asgDesc, setAsgDesc] = useState('');
  const [asgSubject, setAsgSubject] = useState('Mathematics');
  const [asgDueDate, setAsgDueDate] = useState('');
  const [asgMsg, setAsgMsg] = useState('');

  const [notifTitle, setNotifTitle] = useState('');
  const [notifMessage, setNotifMessage] = useState('');
  const [notifSuccessMsg, setNotifSuccessMsg] = useState('');

  const handleSingleMarkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const score = parseFloat(scoreInput);
    const maxScore = parseFloat(maxScoreInput);
    if (isNaN(score) || isNaN(maxScore)) return;

    const student = students.find((s) => s.id === selectedStudent);
    const subjectNames: Record<string, string> = {
      'sub-math': 'Mathematics',
      'sub-phy': 'Physics',
      'sub-chem': 'Chemistry',
      'sub-eng': 'English Literature',
      'sub-cs': 'Computer Science',
    };
    const examNames: Record<string, string> = {
      'ex-ut1': 'Unit Test 1',
      'ex-mid': 'Midterm Exam',
      'ex-ut2': 'Unit Test 2',
      'ex-qtr': 'Quarterly Eval',
    };

    addMark({
      studentId: selectedStudent,
      studentName: student?.name || 'Student',
      classId: 'class-10a',
      subjectId: selectedSubject,
      subjectName: subjectNames[selectedSubject] || 'Subject',
      examId: selectedExam,
      examName: examNames[selectedExam] || 'Exam',
      scoreObtained: score,
      maxScore,
      recordedDate: new Date().toISOString().split('T')[0],
      notes: markNotes,
    });

    setMarkSuccessMsg(`Mark record for ${student?.name} saved successfully.`);
    setScoreInput('');
    setMarkNotes('');
    setTimeout(() => setMarkSuccessMsg(''), 4000);
  };

  const handleCsvImport = () => {
    try {
      const lines = csvText.trim().split('\n');
      if (lines.length < 2) return;
      const parsed: Array<{ studentId: string; subjectId: string; examId: string; score: number; maxScore: number }> = [];

      for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].split(',');
        if (parts.length >= 5) {
          const roll = parts[0].trim();
          const std = students.find((s) => s.rollNumber === roll) || students[0];
          parsed.push({
            studentId: std.id,
            subjectId: parts[1].trim(),
            examId: parts[2].trim(),
            score: parseFloat(parts[3].trim()) || 0,
            maxScore: parseFloat(parts[4].trim()) || 100,
          });
        }
      }

      addBulkMarks(parsed);
      setCsvMsg(`Successfully imported ${parsed.length} marks entries via CSV parser.`);
      setTimeout(() => setCsvMsg(''), 4000);
    } catch (err) {
      setCsvMsg('Failed to parse CSV string. Ensure correct format.');
    }
  };

  const handleAttendanceSave = () => {
    const records = Object.entries(attendanceMap).map(([studentId, status]) => ({
      studentId,
      status,
      remarks: status === 'ABSENT' ? 'Unexcused Absence' : undefined,
    }));
    recordAttendance(attendanceDate, records);
    alert(`Attendance register saved for Grade 10-A on ${attendanceDate}.`);
  };

  const handleAssignmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asgTitle || !asgDesc) return;
    addAssignment({
      title: asgTitle,
      description: asgDesc,
      subjectName: asgSubject,
      className: 'Grade 10-A',
      teacherName: 'Prof. Rajesh Sharma',
      dueDate: asgDueDate || '2026-08-30',
      fileName: `${asgTitle.toLowerCase().replace(/\s+/g, '_')}_worksheet.pdf`,
      fileSize: '1.5 MB',
      downloadUrl: '#',
    });
    setAsgMsg('Study material published successfully.');
    setAsgTitle('');
    setAsgDesc('');
    setTimeout(() => setAsgMsg(''), 4000);
  };

  const handleBroadcastNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle || !notifMessage) return;
    sendNotification({
      title: notifTitle,
      message: notifMessage,
      senderName: 'Prof. Rajesh Sharma',
      targetRole: 'PARENT',
      targetClass: 'Grade 10-A',
      priority: 'HIGH',
    });
    setNotifSuccessMsg('Notification broadcasted to Grade 10-A parents.');
    setNotifTitle('');
    setNotifMessage('');
    setTimeout(() => setNotifSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <SectionHeader
        title="Teacher Portal • Grade 10-A"
        subtitle="Class Lead: Prof. Rajesh Sharma • 5 Enrolled Students"
        icon={GraduationCap}
      />

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Class Exam Average" value="66.2%" change="Based on Quarterly Eval" icon={Award} />
          <StatCard title="Attendance Rate" value="82.4%" change="1 Student <75% threshold" changeType="positive" icon={CalendarCheck} />
          <StatCard title="At-Risk Students" value="2 Students" change="Alex Jenkins, Emma Watson" changeType="negative" icon={AlertTriangle} />
        </div>
      )}

      {(activeTab === 'overview' || activeTab === 'marks') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Single Mark Entry Form */}
          <Card className="space-y-4">
            <SectionHeader title="Single Mark Entry" icon={Plus} />

            {markSuccessMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{markSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleSingleMarkSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-600 mb-1 font-medium">Select Student</label>
                <select
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} (Roll #{s.rollNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Subject</label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none"
                  >
                    <option value="sub-math">Mathematics</option>
                    <option value="sub-phy">Physics</option>
                    <option value="sub-chem">Chemistry</option>
                    <option value="sub-eng">English Lit.</option>
                    <option value="sub-cs">Computer Sci.</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Exam Type</label>
                  <select
                    value={selectedExam}
                    onChange={(e) => setSelectedExam(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none"
                  >
                    <option value="ex-ut1">Unit Test 1</option>
                    <option value="ex-mid">Midterm Exam</option>
                    <option value="ex-ut2">Unit Test 2</option>
                    <option value="ex-qtr">Quarterly Eval</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Score Obtained</label>
                  <input
                    type="number"
                    value={scoreInput}
                    onChange={(e) => setScoreInput(e.target.value)}
                    placeholder="48"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-medium">Max Score</label>
                  <input
                    type="number"
                    value={maxScoreInput}
                    onChange={(e) => setMaxScoreInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 mb-1 font-medium">Diagnostic Notes</label>
                <textarea
                  value={markNotes}
                  onChange={(e) => setMarkNotes(e.target.value)}
                  placeholder="Notes..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none h-16"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-sm transition-all"
              >
                Save Mark Record
              </button>
            </form>
          </Card>

          {/* Bulk CSV Parser Card */}
          <Card className="lg:col-span-2 space-y-4">
            <SectionHeader
              title="Bulk CSV Marks Entry Parser"
              subtitle="Format: Roll,Subject,Exam,Score,MaxScore"
              icon={FileSpreadsheet}
              action={
                <button
                  type="button"
                  onClick={() => setCsvText(`Roll,Subject,Exam,Score,MaxScore\n1001,sub-math,ex-qtr,42,100\n1002,sub-math,ex-qtr,94,100\n1003,sub-phy,ex-qtr,58,100`)}
                  className="text-xs text-purple-600 font-semibold font-mono underline"
                >
                  Sample Template
                </button>
              }
            />

            {csvMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium">
                {csvMsg}
              </div>
            )}

            <textarea
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              placeholder="Paste CSV rows here..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl h-36 font-mono text-xs p-3 text-slate-900 focus:border-purple-600 focus:outline-none"
            />

            <div className="flex justify-end">
              <button
                onClick={handleCsvImport}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs flex items-center space-x-1.5 transition-all shadow-sm"
              >
                <Upload className="w-4 h-4" />
                <span>Import CSV Marks</span>
              </button>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <h4 className="font-heading font-poppins text-base font-semibold text-slate-900">Recent Marks Register</h4>
              <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                {marks.slice(0, 5).map((m) => (
                  <div key={m.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs font-medium">
                    <div>
                      <span className="text-slate-900 font-semibold">{m.studentName}</span>
                      <span className="text-slate-500 ml-2">({m.subjectName})</span>
                    </div>
                    <div className="font-mono text-slate-800">
                      {m.scoreObtained}/{m.maxScore} (<span className={m.percentage < 55 ? 'text-rose-600 font-bold' : 'text-emerald-600 font-bold'}>{m.percentage}%</span>)
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'attendance' && (
        <Card className="space-y-4">
          <SectionHeader
            title="Daily Attendance Register"
            subtitle="Grade 10-A Student Attendance Register"
            icon={CalendarCheck}
            action={
              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:border-purple-600 focus:outline-none"
              />
            }
          />

          <div className="space-y-2.5">
            {students.map((std) => {
              const currentStatus = attendanceMap[std.id] || 'PRESENT';
              return (
                <div key={std.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-sm text-slate-900">{std.name}</div>
                    <div className="text-xs text-slate-500 font-mono">Roll #{std.rollNumber} • Parent: {std.parentName}</div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {(['PRESENT', 'LATE', 'ABSENT'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => setAttendanceMap((prev) => ({ ...prev, [std.id]: st }))}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                          currentStatus === st
                            ? st === 'PRESENT'
                              ? 'bg-emerald-600 text-white shadow-sm'
                              : st === 'LATE'
                              ? 'bg-purple-600 text-white shadow-sm'
                              : 'bg-rose-600 text-white shadow-sm'
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleAttendanceSave}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-sm transition-all"
            >
              Save Register
            </button>
          </div>
        </Card>
      )}

      {activeTab === 'messages' && <MessagingInbox />}
    </div>
  );
}


