package com.pep.ai.rules;

public class DecliningTrendRule implements InsightRule {

    @Override
    public RuleEvaluationResult evaluate(StudentPerformanceData data) {
        RuleEvaluationResult result = new RuleEvaluationResult();
        result.ruleName = "Declining Trend Rule";

        if (data.historicalTrends != null && data.historicalTrends.size() >= 2) {
            double latest = data.historicalTrends.get(data.historicalTrends.size() - 1);
            double previous = data.historicalTrends.get(data.historicalTrends.size() - 2);
            double drop = previous - latest;

            if (drop >= 10.0) {
                result.triggered = true;
                result.riskLevel = "HIGH";
                result.explainableReason = "Score dropped by " + drop + "% between consecutive exams.";
                result.recommendation = "Review diagnostic test results and complete self-assessment practice set.";
            }
        }
        return result;
    }
}
