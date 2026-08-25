package com.pep.ai.rules;

import java.util.List;

public interface InsightRule {
    
    class StudentPerformanceData {
        public String studentId;
        public List<Double> subjectScores;
        public double attendancePercentage;
        public List<Double> historicalTrends;
    }

    class RuleEvaluationResult {
        public boolean triggered;
        public String ruleName;
        public String riskLevel; // CRITICAL, HIGH, MEDIUM, GOOD
        public String explainableReason;
        public String recommendation;
    }

    RuleEvaluationResult evaluate(StudentPerformanceData data);
}
