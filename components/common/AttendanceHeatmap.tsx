'use client';

import React from 'react';
import { AttendanceRecord } from '@/lib/types';
import { CalendarCheck, AlertTriangle, CheckCircle, Clock, XCircle } from 'lucide-react';

interface AttendanceHeatmapProps {
  records: AttendanceRecord[];
}

export function AttendanceHeatmap({ records }: AttendanceHeatmapProps) {
  const total = records.length || 1;
  const present = records.filter((r) => r.status === 'PRESENT').length;
  const late = records.filter((r) => r.status === 'LATE').length;
  const absent = records.filter((r) => r.status === 'ABSENT').length;
  const excused = records.filter((r) => r.status === 'EXCUSED').length;

  const percentage = Math.round(((present + late) / total) * 100);
  const isAlert = percentage < 75;

  const statusColors: Record<string, { bg: string; text: string; border: string }> = {
    PRESENT: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    LATE: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    ABSENT: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
    EXCUSED: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  };

  return (
    <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-base text-slate-900 flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-purple-600" />
            Attendance Calendar &amp; Rate Analysis
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Daily register records (Rule Threshold: &lt;75% Attendance Risk Alert)
          </p>
        </div>

        {/* Overall Percentage Badge */}
        <div className={`px-4 py-2 rounded-xl border text-right font-mono ${
          isAlert ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-emerald-50 border-emerald-200 text-emerald-700'
        }`}>
          <div className="text-xl font-bold">{percentage}%</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Overall Rate</div>
        </div>
      </div>

      {/* Threshold Warning Banner */}
      {isAlert && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-bold">Rule Trigger: Critical Attendance Warning</div>
            <div className="text-[11px] text-rose-600 leading-relaxed mt-0.5 font-medium">
              Attendance rate of {percentage}% is currently below the 75% minimum school requirement. Immediate counseling recommended.
            </div>
          </div>
        </div>
      )}

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-4 gap-2">
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
          <div className="flex items-center justify-center space-x-1 text-emerald-600 text-xs font-semibold mb-0.5">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Present</span>
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{present}</div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
          <div className="flex items-center justify-center space-x-1 text-amber-600 text-xs font-semibold mb-0.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Late</span>
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{late}</div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
          <div className="flex items-center justify-center space-x-1 text-rose-600 text-xs font-semibold mb-0.5">
            <XCircle className="w-3.5 h-3.5" />
            <span>Absent</span>
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{absent}</div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
          <div className="flex items-center justify-center space-x-1 text-purple-600 text-xs font-semibold mb-0.5">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Excused</span>
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{excused}</div>
        </div>
      </div>

      {/* Date Grid */}
      <div className="space-y-1.5 pt-1">
        <div className="text-[11px] font-semibold text-slate-500 font-mono">Recent Attendance Log:</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {records.slice(0, 12).map((rec) => {
            const config = statusColors[rec.status] || statusColors.PRESENT;
            return (
              <div
                key={rec.id}
                className={`p-2.5 rounded-xl border text-xs flex items-center justify-between ${config.bg} ${config.border}`}
              >
                <div>
                  <div className="font-mono text-[11px] text-slate-900 font-semibold">{rec.date}</div>
                  <div className="text-[10px] text-slate-500">{rec.remarks || 'Regular Day'}</div>
                </div>
                <span className={`font-bold text-[10px] px-2 py-0.5 rounded-md ${config.text}`}>
                  {rec.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

