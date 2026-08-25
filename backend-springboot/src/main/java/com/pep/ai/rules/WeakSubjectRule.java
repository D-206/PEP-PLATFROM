package com.pep.ai.rules;

public class WeakSubjectRule implements InsightRule {

    @Override
    public RuleEvaluationResult evaluate(StudentPerformanceData data) {
        RuleEvaluationResult result = new RuleEvaluationResult();
        result.ruleName = "Weak Subject Rule";

        for (Double score : data.subjectScores) {
            if (score < 40.0) {
                result.triggered = true;
                result.riskLevel = "CRITICAL";
                result.explainableReason = "Subject score " + score + "% is below critical 40% threshold.";
                result.recommendation = "Schedule 1-on-1 remedial tutoring session with subject teacher.";
                return result;
            } else if (score < 55.0) {
                result.triggered = true;
                result.riskLevel = "HIGH";
                result.explainableReason = "Subject score " + score + "% is below weak subject 55% threshold.";
                result.recommendation = "Assign targeted remedial practice worksheet.";
            }
        }
        return result;
    }
}
