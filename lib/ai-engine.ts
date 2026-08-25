import { MarkRecord, AttendanceRecord, AIInsight, WeakSubjectFlag, ActionableRecommendation, RiskLevel } from './types';

/**
 * AI Rule Engine for Student Performance Processing & Claude AI Synthesis
 * 
 * Step 3 AI Rule Engine Calculation Matrix:
 * 1. Average Score = Total Marks / Number of Subjects
 * 2. Attendance % = (Present Days / Total Days) * 100
 * 3. Weak Subjects = Flagged if Subject Score < 55%
 * 4. Risk Level Matrix:
 *    - CRITICAL: Average < 50% OR Attendance < 70%
 *    - HIGH:     Average < 60% OR Weak Subjects >= 2
 *    - MEDIUM:   Average < 70%
 *    - GOOD/LOW: Average >= 70%
 */
export function generateAIInsights(
  studentId: string,
  studentName: string,
  className: string,
  marks: MarkRecord[],
  attendanceRecords: AttendanceRecord[]
): AIInsight {
  const studentMarks = marks.filter((m) => m.studentId === studentId);
  const studentAttendance = attendanceRecords.filter((a) => a.studentId === studentId);

  // 1. Calculate Attendance % = (Present Days / Total Days) * 100
  const totalDays = studentAttendance.length || 1;
  const presentDays = studentAttendance.filter((a) => a.status === 'PRESENT' || a.status === 'LATE').length;
  const attendancePercentage = Math.round((presentDays / totalDays) * 100);

  let attendanceAlert = false;
  let attendanceAlertReason = '';
  if (attendancePercentage < 70) {
    attendanceAlert = true;
    attendanceAlertReason = `CRITICAL ALERT: Attendance standing at ${attendancePercentage}% is below 70% threshold. Immediate administrative intervention required.`;
  } else if (attendancePercentage < 75) {
    attendanceAlert = true;
    attendanceAlertReason = `ATTENDANCE ALERT: Attendance standing at ${attendancePercentage}% is below 75% threshold. Risk of exam disqualification.`;
  }

  // 2. Process Marks & Subject Averages
  const subjectMap: Record<string, { name: string; scores: { examName: string; percentage: number; date: string }[] }> = {};
  
  studentMarks.forEach((m) => {
    if (!subjectMap[m.subjectId]) {
      subjectMap[m.subjectId] = { name: m.subjectName, scores: [] };
    }
    subjectMap[m.subjectId].scores.push({
      examName: m.examName,
      percentage: m.percentage,
      date: m.recordedDate,
    });
  });

  const weakSubjects: WeakSubjectFlag[] = [];
  const recommendations: ActionableRecommendation[] = [];
  let totalScoreSum = 0;
  let subjectCount = 0;

  Object.entries(subjectMap).forEach(([subjectId, data]) => {
    const sortedScores = data.scores.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const latest = sortedScores[sortedScores.length - 1];
    const previous = sortedScores.length > 1 ? sortedScores[sortedScores.length - 2] : null;

    const currentScore = latest ? latest.percentage : 0;
    totalScoreSum += currentScore;
    subjectCount += 1;

    let scoreChange = 0;
    let trendReason = '';

    if (previous) {
      scoreChange = currentScore - previous.percentage;
      if (scoreChange <= -10) {
        trendReason = ` Downward trend: Score dropped by ${Math.abs(scoreChange)}% from ${previous.examName} (${previous.percentage}%).`;
      }
    }

    // Weak Subject Rule: Score < 55%
    if (currentScore < 55) {
      const isCritical = currentScore < 40;
      weakSubjects.push({
        subjectId,
        subjectName: data.name,
        currentScore,
        previousScore: previous?.percentage,
        scoreChange,
        riskReason: `Subject score of ${currentScore}% is below the 55% weak subject threshold.${trendReason}`,
        status: isCritical ? 'CRITICAL' : 'HIGH',
      });

      recommendations.push({
        id: `rec-${subjectId}-remedial`,
        subjectName: data.name,
        title: `${data.name} Remedial Worksheet & Concept Review`,
        category: 'PRACTICE_SHEET',
        description: `Complete diagnostic problem set targeting weak topics in ${data.name} (${currentScore}% score).`,
        resourceUrl: `/resources/${data.name.toLowerCase().replace(/\s+/g, '-')}-remedial.pdf`,
        estimatedTime: '45 mins',
      });
    }
  });

  // 1. Calculate Average Score = Total Marks / Subjects
  const overallAverage = subjectCount > 0 ? Math.round(totalScoreSum / subjectCount) : 0;

  // 4. Calculate Risk Level Matrix:
  // - Average < 50% OR Attendance < 70% => CRITICAL
  // - Average < 60% OR Weak Subjects >= 2 => HIGH
  // - Average < 70% => MEDIUM (MODERATE)
  // - Average >= 70% => GOOD (LOW)
  let riskLevel: RiskLevel = 'GOOD';
  if (overallAverage < 50 || attendancePercentage < 70) {
    riskLevel = 'CRITICAL';
  } else if (overallAverage < 60 || weakSubjects.length >= 2) {
    riskLevel = 'HIGH';
  } else if (overallAverage < 70) {
    riskLevel = 'MEDIUM';
  } else {
    riskLevel = 'GOOD';
  }

  // Attendance Recovery Recommendation
  if (attendanceAlert) {
    recommendations.unshift({
      id: 'rec-att-alert',
      subjectName: 'General Attendance',
      title: 'Attendance Recovery Consultation',
      category: 'TEACHER_MEETING',
      description: `Briefing scheduled with class teacher to address attendance standing (${attendancePercentage}%).`,
      estimatedTime: '15 mins',
    });
  }

  return {
    id: `insight-${studentId}`,
    studentId,
    studentName,
    className,
    generatedAt: new Date().toISOString(),
    riskLevel,
    overallAverage,
    attendancePercentage,
    attendanceAlert,
    attendanceAlertReason,
    weakSubjects,
    recommendations,
  };
}

