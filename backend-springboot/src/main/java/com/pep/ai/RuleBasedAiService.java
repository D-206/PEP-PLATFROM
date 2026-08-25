package com.pep.ai;

import java.util.ArrayList;
import java.util.List;

/**
 * Spring Boot Java Implementation of Step 3 AI Rule Engine Processing
 */
public class RuleBasedAiService {

    public static class AIInsightResult {
        public String studentId;
        public String riskLevel; // CRITICAL, HIGH, MEDIUM, GOOD
        public double overallAverage;
        public double attendancePercentage;
        public boolean attendanceAlert;
        public List<String> weakSubjectFlags = new ArrayList<>();
        public List<String> recommendations = new ArrayList<>();
    }

    public AIInsightResult evaluateStudent(String studentId, List<Double> scores, double attendancePercentage) {
        AIInsightResult result = new AIInsightResult();
        result.studentId = studentId;
        result.attendancePercentage = attendancePercentage;

        // 1. Calculate Average Score = Total Marks / Subjects
        double sum = 0;
        int weakCount = 0;

        for (Double score : scores) {
            sum += score;
            // 3. Weak Subjects: Flagged if score < 55%
            if (score < 55.0) {
                weakCount++;
                result.weakSubjectFlags.add("Weak Subject Flag: Score " + score + "% < 55% threshold");
                result.recommendations.add("Provide targeted remedial practice worksheet for weak subject");
            }
        }
        result.overallAverage = scores.isEmpty() ? 0 : Math.round((sum / scores.size()) * 10.0) / 10.0;

        // 2. Evaluate Attendance Alert (<75% threshold, Critical <70%)
        if (attendancePercentage < 75.0) {
            result.attendanceAlert = true;
            result.recommendations.add("Schedule Attendance Recovery Counseling session");
        }

        // 4. Calculate Risk Level Matrix:
        // - CRITICAL: Average < 50% OR Attendance < 70%
        // - HIGH:     Average < 60% OR Weak Subjects >= 2
        // - MEDIUM:   Average < 70%
        // - GOOD:     Average >= 70%
        if (result.overallAverage < 50.0 || attendancePercentage < 70.0) {
            result.riskLevel = "CRITICAL";
        } else if (result.overallAverage < 60.0 || weakCount >= 2) {
            result.riskLevel = "HIGH";
        } else if (result.overallAverage < 70.0) {
            result.riskLevel = "MEDIUM";
        } else {
            result.riskLevel = "GOOD";
        }

        return result;
    }
}

