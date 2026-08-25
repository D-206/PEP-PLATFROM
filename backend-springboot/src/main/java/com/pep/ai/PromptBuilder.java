package com.pep.ai;

import com.pep.dto.StudentInsightRequest;
import org.springframework.stereotype.Component;

/**
 * Helper class for dynamically constructing structured prompts for Claude API.
 * Rules: Do NOT re-calculate metrics; only generate summary, key issues, and recommendations.
 */
@Component
public class PromptBuilder {

    public String buildSystemPrompt() {
        return "You are an AI Academic Counselor for a Student Performance Analyzer system. " +
               "Your role is to analyze pre-calculated student metrics and generate concise, " +
               "structured academic insights for parents and teachers. " +
               "Do NOT calculate any math or alter the provided metrics. " +
               "Generate ONLY: (1) Summary, (2) Key Issues, (3) Recommendations.";
    }

    public String buildUserPrompt(StudentInsightRequest request) {
        String weakSubjectsList = (request.getWeakSubjects() == null || request.getWeakSubjects().isEmpty())
                ? "None"
                : String.join(", ", request.getWeakSubjects());

        return String.format(
            "Please analyze the following pre-calculated student academic metrics:\n\n" +
            "- Overall Average Score: %.1f%%\n" +
            "- Attendance Rate: %.1f%%\n" +
            "- Flagged Weak Subjects (<55%%): %s\n" +
            "- Calculated Risk Level: %s\n\n" +
            "Return a clean structured JSON string with the following keys:\n" +
            "{\n" +
            "  \"summary\": \"Concise 2-sentence evaluation\",\n" +
            "  \"keyIssues\": [\"Issue 1\", \"Issue 2\"],\n" +
            "  \"recommendations\": [\"Action 1\", \"Action 2\"]\n" +
            "}",
            request.getAverageScore(),
            request.getAttendance(),
            weakSubjectsList,
            request.getRiskLevel()
        );
    }
}
