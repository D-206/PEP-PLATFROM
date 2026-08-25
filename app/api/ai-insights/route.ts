import { NextResponse } from 'next/server';
import { analyzeStudentWithClaude } from '@/lib/claude-ai';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { studentName, className, overallAverage, attendancePercentage, riskLevel, weakSubjects } = body;

    const analysis = await analyzeStudentWithClaude({
      studentName: studentName || 'Student',
      className: className || 'Grade 10-A',
      overallAverage: Number(overallAverage) || 0,
      attendancePercentage: Number(attendancePercentage) || 0,
      riskLevel: riskLevel || 'GOOD',
      weakSubjects: weakSubjects || [],
    });

    return NextResponse.json({
      success: true,
      data: analysis,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to process AI insights' },
      { status: 500 }
    );
  }
}
