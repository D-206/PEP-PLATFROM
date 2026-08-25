package com.pep.ai.rules;

public class AttendanceRiskRule implements InsightRule {

    @Override
    public RuleEvaluationResult evaluate(StudentPerformanceData data) {
        RuleEvaluationResult result = new RuleEvaluationResult();
        result.ruleName = "Attendance Risk Rule";

        if (data.attendancePercentage < 75.0) {
            result.triggered = true;
            result.riskLevel = "CRITICAL";
            result.explainableReason = "Attendance rate " + data.attendancePercentage + "% is below mandatory 75% school threshold.";
            result.recommendation = "Schedule mandatory Attendance Recovery Briefing with Class Teacher.";
        }
        return result;
    }
}
