package com.pep.chatbot;

import java.util.HashMap;
import java.util.Map;

/**
 * Pattern-Matching Chatbot Intent Resolver
 */
public class IntentResolver {

    public String resolveIntent(String userQuery, String studentName, double attendance, String weakSubjects) {
        String q = userQuery.toLowerCase();

        if (q.contains("attendance")) {
            return "📌 Attendance rate for " + studentName + ": " + attendance + "% " +
                   (attendance < 75.0 ? "(⚠️ Alert: Below 75% threshold!)" : "(Good standing)");
        } else if (q.contains("weak") || q.contains("subject") || q.contains("marks")) {
            return "⚠️ Flagged Weak Subjects for " + studentName + ":\n" + weakSubjects;
        } else if (q.contains("exam") || q.contains("date")) {
            return "📅 Next Exam: Final Term Exams scheduled for November 15, 2026.";
        } else if (q.contains("teacher") || q.contains("contact")) {
            return "☎️ Class Teacher: Prof. Rajesh Sharma (Email: teacher@pep.edu)";
        }
        
        return "I evaluated your query. You can check attendance, weak subject flags, or contact class teachers.";
    }
}
