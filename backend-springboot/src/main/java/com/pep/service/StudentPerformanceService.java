package com.pep.service;

import com.pep.ai.ClaudeAIService;
import com.pep.ai.RuleBasedAiService;
import com.pep.dto.StudentInsightRequest;
import com.pep.dto.StudentInsightResponse;
import com.pep.model.AttendanceEntity;
import com.pep.model.MarkEntity;
import com.pep.repository.AttendanceRepository;
import com.pep.repository.MarkRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

/**
 * Service Layer orchestrating Student Performance Calculations, Caching, and Claude AI Integration.
 * Architecture: Controller -> Service -> AI Service -> External API
 */
@Service
public class StudentPerformanceService {

    @Autowired
    private ClaudeAIService claudeAIService;

    @Autowired(required = false)
    private MarkRepository markRepository;

    @Autowired(required = false)
    private AttendanceRepository attendanceRepository;

    private final RuleBasedAiService ruleEngine = new RuleBasedAiService();

    // Performance Optimization: Cache AI Insights in memory to avoid repeated Claude API calls
    private final Map<String, StudentInsightResponse> insightCache = new ConcurrentHashMap<>();
    private final Map<String, Long> cacheTimestamp = new ConcurrentHashMap<>();

    /**
     * Retrieves or generates Claude AI insights for a student.
     * Uses cache unless invalidated by new mark/attendance updates.
     */
    public StudentInsightResponse getStudentInsight(String studentId) {
        if (insightCache.containsKey(studentId)) {
            return insightCache.get(studentId);
        }

        // 1. Fetch Student Marks & Attendance data
        List<MarkEntity> marks = fetchStudentMarks(studentId);
        List<AttendanceEntity> attList = fetchStudentAttendance(studentId);

        // 2. Calculate Metrics (Avg, Attendance %, Weak Subjects, Risk Level)
        StudentInsightRequest request = calculateMetrics(studentId, marks, attList);

        // 3. Call ClaudeAIService
        StudentInsightResponse response = claudeAIService.generateInsight(request);

        // 4. Store in Cache
        insightCache.put(studentId, response);
        cacheTimestamp.put(studentId, System.currentTimeMillis());

        return response;
    }

    /**
     * Invalidate Cache when teacher adds new marks or attendance records.
     */
    public void invalidateCache(String studentId) {
        insightCache.remove(studentId);
        cacheTimestamp.remove(studentId);
    }

    public StudentInsightRequest calculateMetrics(String studentId, List<MarkEntity> marks, List<AttendanceEntity> attendance) {
        double totalScore = 0;
        List<Double> scores = new ArrayList<>();
        List<String> weakSubjects = new ArrayList<>();

        for (MarkEntity m : marks) {
            scores.add((double) m.getScore());
            totalScore += m.getScore();
            if (m.getScore() < 55.0) {
                weakSubjects.add(m.getSubjectName() + " (" + m.getScore() + "%)");
            }
        }

        double avgScore = marks.isEmpty() ? 0.0 : Math.round((totalScore / marks.size()) * 10.0) / 10.0;

        double attendancePct = 100.0;
        if (!attendance.isEmpty()) {
            long presentCount = attendance.stream()
                    .filter(a -> "PRESENT".equalsIgnoreCase(a.getStatus()) || "LATE".equalsIgnoreCase(a.getStatus()))
                    .count();
            attendancePct = Math.round(((double) presentCount / attendance.size()) * 1000.0) / 10.0;
        }

        // Calculate Risk Level Matrix:
        // - CRITICAL: Average < 50% OR Attendance < 70%
        // - HIGH:     Average < 60% OR Weak Subjects >= 2
        // - MEDIUM:   Average < 70%
        // - GOOD:     Average >= 70%
        String riskLevel = "GOOD";
        if (avgScore < 50.0 || attendancePct < 70.0) {
            riskLevel = "CRITICAL";
        } else if (avgScore < 60.0 || weakSubjects.size() >= 2) {
            riskLevel = "HIGH";
        } else if (avgScore < 70.0) {
            riskLevel = "MEDIUM";
        }

        return new StudentInsightRequest(avgScore, attendancePct, weakSubjects, riskLevel);
    }

    private List<MarkEntity> fetchStudentMarks(String studentId) {
        if (markRepository != null) {
            List<MarkEntity> list = markRepository.findByStudentId(studentId);
            if (!list.isEmpty()) return list;
        }
        return Arrays.asList(
            new MarkEntity("m1", studentId, "Mathematics", 42, 100, "Quarterly Eval", "2026-08-15"),
            new MarkEntity("m2", studentId, "Physics", 54, 100, "Quarterly Eval", "2026-08-15"),
            new MarkEntity("m3", studentId, "Chemistry", 78, 100, "Quarterly Eval", "2026-08-15")
        );
    }

    private List<AttendanceEntity> fetchStudentAttendance(String studentId) {
        if (attendanceRepository != null) {
            List<AttendanceEntity> list = attendanceRepository.findByStudentId(studentId);
            if (!list.isEmpty()) return list;
        }
        return Arrays.asList(
            new AttendanceEntity("att1", studentId, "2026-08-20", "PRESENT"),
            new AttendanceEntity("att2", studentId, "2026-08-21", "ABSENT"),
            new AttendanceEntity("att3", studentId, "2026-08-22", "PRESENT")
        );
    }
}
