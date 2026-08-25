'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import { MarkRecord } from '@/lib/types';

interface PerformanceChartProps {
  marks: MarkRecord[];
  title?: string;
}

export function PerformanceChart({ marks, title = 'Academic Score Progression Across Exams' }: PerformanceChartProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');

  const examOrder = ['Unit Test 1', 'Midterm Exam', 'Unit Test 2', 'Quarterly Eval'];
  const examMap: Record<string, any> = {};

  marks.forEach((m) => {
    if (!examMap[m.examName]) {
      examMap[m.examName] = { exam: m.examName };
    }
    examMap[m.examName][m.subjectName] = m.percentage;
  });

  const chartData = examOrder
    .filter((e) => examMap[e])
    .map((e) => examMap[e]);

  const subjectColors: Record<string, string> = {
    'Mathematics': '#7C3AED', // Primary Purple
    'Physics': '#3B82F6', // Blue
    'Chemistry': '#10B981', // Emerald
    'English Literature': '#F59E0B', // Amber
    'Computer Science': '#8B5CF6', // Soft Purple
  };

  const uniqueSubjects = Array.from(new Set(marks.map((m) => m.subjectName)));

  const subjectAverages = uniqueSubjects.map((subj) => {
    const subjMarks = marks.filter((m) => m.subjectName === subj);
    const avg = subjMarks.length > 0 ? Math.round(subjMarks.reduce((a, b) => a + b.percentage, 0) / subjMarks.length) : 0;
    return { subject: subj, avg };
  });

  const highestSubj = [...subjectAverages].sort((a, b) => b.avg - a.avg)[0];
  const lowestSubj = [...subjectAverages].sort((a, b) => a.avg - b.avg)[0];

  const visibleSubjects = selectedSubject === 'ALL' ? uniqueSubjects : uniqueSubjects.filter((s) => s === selectedSubject);

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-base text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500 font-medium">
            Historical trend tracking across exams (Rule Thresholds: &lt;55% Weak, &gt;70% Target)
          </p>
        </div>
        <div className="flex items-center space-x-3 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-rose-600 font-semibold">
            <span className="w-2.5 h-0.5 bg-rose-500 rounded"></span> &lt;55% Threshold
          </span>
          <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
            <span className="w-2.5 h-0.5 bg-emerald-500 rounded"></span> &gt;70% Target
          </span>
        </div>
      </div>

      {/* Highlights Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
        {highestSubj && (
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Top Performer</span>
            <span className="text-xs font-bold text-emerald-600 font-mono">
              {highestSubj.subject} ({highestSubj.avg}%)
            </span>
          </div>
        )}
        {lowestSubj && (
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Needs Focus</span>
            <span className="text-xs font-bold text-rose-600 font-mono">
              {lowestSubj.subject} ({lowestSubj.avg}%)
            </span>
          </div>
        )}
        <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-purple-50/60 border border-purple-100 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-medium">Active View</span>
          <span className="text-xs font-bold text-purple-700 font-mono">
            {selectedSubject === 'ALL' ? 'All Subjects' : selectedSubject}
          </span>
        </div>
      </div>

      {/* Interactive Subject Filter Buttons */}
      <div className="flex flex-wrap gap-1.5 pt-1">
        <button
          onClick={() => setSelectedSubject('ALL')}
          className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
            selectedSubject === 'ALL'
              ? 'bg-purple-600 text-white shadow-sm'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200'
          }`}
        >
          All Subjects
        </button>
        {uniqueSubjects.map((subj) => {
          const isSelected = selectedSubject === subj;
          return (
            <button
              key={subj}
              onClick={() => setSelectedSubject(subj)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: subjectColors[subj] || '#7C3AED' }}
              ></span>
              <span>{subj}</span>
            </button>
          );
        })}
      </div>

      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 30, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.8} />
            <XAxis dataKey="exam" stroke="#64748B" fontSize={12} tickLine={false} />
            <YAxis domain={[0, 100]} stroke="#64748B" fontSize={12} tickLine={false} unit="%" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#E2E8F0',
                borderRadius: '0.75rem',
                color: '#0F172A',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />

            <ReferenceLine y={55} stroke="#EF4444" strokeDasharray="4 4" label={{ value: 'Weak (55%)', fill: '#EF4444', fontSize: 10, position: 'right' }} />
            <ReferenceLine y={70} stroke="#10B981" strokeDasharray="4 4" label={{ value: 'Target (70%)', fill: '#10B981', fontSize: 10, position: 'right' }} />

            {visibleSubjects.map((subj) => (
              <Line
                key={subj}
                type="monotone"
                dataKey={subj}
                stroke={subjectColors[subj] || '#7C3AED'}
                strokeWidth={2.5}
                dot={{ r: 4, strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

