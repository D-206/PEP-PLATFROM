package com.pep.controller;

import com.pep.ai.RuleBasedAiService;
import com.pep.ai.RuleBasedAiService.AIInsightResult;
import com.pep.model.StudentEntity;
import com.pep.model.MarkEntity;
import com.pep.model.AttendanceEntity;
import com.pep.repository.StudentRepository;
import com.pep.repository.MarkRepository;
import com.pep.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/students")
public class StudentPerformanceController {

    @Autowired(required = false)
    private StudentRepository studentRepository;

    @Autowired(required = false)
    private MarkRepository markRepository;

    @Autowired(required = false)
    private AttendanceRepository attendanceRepository;

    private final RuleBasedAiService aiService = new RuleBasedAiService();

    // GET /api/v1/students - Fetch all students
    @GetMapping
    public ResponseEntity<List<StudentEntity>> getAllStudents() {
        if (studentRepository != null && studentRepository.count() > 0) {
            return ResponseEntity.ok(studentRepository.findAll());
        }
        // Fallback default list if DB not seeded
        return ResponseEntity.ok(getDefaultStudents());
    }

    // GET /api/v1/students/{id}
    @GetMapping("/{id}")
    public ResponseEntity<StudentEntity> getStudentById(@PathVariable String id) {
        if (studentRepository != null) {
            Optional<StudentEntity> student = studentRepository.findById(id);
            if (student.isPresent()) return ResponseEntity.ok(student.get());
        }
        StudentEntity found = getDefaultStudents().stream().filter(s -> s.getId().equals(id)).findFirst().orElse(null);
        if (found != null) return ResponseEntity.ok(found);
        return ResponseEntity.notFound().build();
    }

    // POST /api/v1/students - Create student
    @PostMapping
    public ResponseEntity<StudentEntity> createStudent(@RequestBody StudentEntity student) {
        if (student.getId() == null) {
            student.setId("s" + System.currentTimeMillis());
        }
        if (studentRepository != null) {
            StudentEntity saved = studentRepository.save(student);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    // GET /api/v1/students/marks/all - Fetch all marks
    @GetMapping("/marks/all")
    public ResponseEntity<List<MarkEntity>> getAllMarks() {
        if (markRepository != null && markRepository.count() > 0) {
            return ResponseEntity.ok(markRepository.findAll());
        }
        return ResponseEntity.ok(getDefaultMarks());
    }

    // POST /api/v1/students/marks - Add single mark
    @PostMapping("/marks")
    public ResponseEntity<MarkEntity> addMark(@RequestBody MarkEntity mark) {
        if (mark.getId() == null) mark.setId("m" + System.currentTimeMillis());
        if (markRepository != null) {
            MarkEntity saved = markRepository.save(mark);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(mark);
    }

    // POST /api/v1/students/marks/bulk - Add bulk marks
    @PostMapping("/marks/bulk")
    public ResponseEntity<List<MarkEntity>> addBulkMarks(@RequestBody List<MarkEntity> markList) {
        for (MarkEntity m : markList) {
            if (m.getId() == null) m.setId("m" + UUID.randomUUID().toString().substring(0, 8));
        }
        if (markRepository != null) {
            List<MarkEntity> savedList = markRepository.saveAll(markList);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedList);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(markList);
    }

    // GET /api/v1/students/attendance/all - Fetch all attendance records
    @GetMapping("/attendance/all")
    public ResponseEntity<List<AttendanceEntity>> getAllAttendance() {
        if (attendanceRepository != null && attendanceRepository.count() > 0) {
            return ResponseEntity.ok(attendanceRepository.findAll());
        }
        return ResponseEntity.ok(getDefaultAttendance());
    }

    // POST /api/v1/students/attendance - Record attendance
    @PostMapping("/attendance")
    public ResponseEntity<AttendanceEntity> recordAttendance(@RequestBody AttendanceEntity att) {
        if (att.getId() == null) att.setId("att" + System.currentTimeMillis());
        if (attendanceRepository != null) {
            AttendanceEntity saved = attendanceRepository.save(att);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(att);
    }

    // GET /api/v1/students/insights/{studentId} - Deterministic AI evaluation
    @GetMapping("/insights/{studentId}")
    public ResponseEntity<AIInsightResult> getStudentInsights(@PathVariable String studentId) {
        List<Double> scores = Arrays.asList(38.0, 52.0, 78.0);
        double attPct = 72.0;

        if (markRepository != null) {
            List<MarkEntity> studentMarks = markRepository.findByStudentId(studentId);
            if (!studentMarks.isEmpty()) {
                scores = studentMarks.stream().map(MarkEntity::getScore).collect(Collectors.toList());
            }
        }

        if (attendanceRepository != null) {
            List<AttendanceEntity> attList = attendanceRepository.findByStudentId(studentId);
            if (!attList.isEmpty()) {
                long present = attList.stream().filter(a -> "PRESENT".equalsIgnoreCase(a.getStatus())).count();
                attPct = Math.round((double) present / attList.size() * 1000.0) / 10.0;
            }
        }

        AIInsightResult insights = aiService.evaluateStudent(studentId, scores, attPct);
        return ResponseEntity.ok(insights);
    }

    // Seed defaults for initial startup
    private List<StudentEntity> getDefaultStudents() {
        return Arrays.asList(
            new StudentEntity("s1", "Aarav Sharma", "101", "Grade 10-A", "u3", "parent@pep.edu"),
            new StudentEntity("s2", "Diya Patel", "102", "Grade 10-A", "u3", "parent@pep.edu"),
            new StudentEntity("s3", "Rohan Mehta", "103", "Grade 10-A", "u3", "parent@pep.edu"),
            new StudentEntity("s4", "Ananya Verma", "104", "Grade 10-A", "u3", "parent@pep.edu"),
            new StudentEntity("s5", "Kabir Singh", "105", "Grade 10-A", "u3", "parent@pep.edu")
        );
    }

    private List<MarkEntity> getDefaultMarks() {
        return Arrays.asList(
            new MarkEntity("m1", "s1", "Mathematics", 38, 100, "Quarterly Exam", "2026-08-15"),
            new MarkEntity("m2", "s1", "Physics", 52, 100, "Quarterly Exam", "2026-08-15"),
            new MarkEntity("m3", "s1", "Chemistry", 78, 100, "Quarterly Exam", "2026-08-15"),
            new MarkEntity("m4", "s1", "English", 85, 100, "Quarterly Exam", "2026-08-15"),
            new MarkEntity("m5", "s2", "Mathematics", 92, 100, "Quarterly Exam", "2026-08-15"),
            new MarkEntity("m6", "s2", "Physics", 88, 100, "Quarterly Exam", "2026-08-15")
        );
    }

    private List<AttendanceEntity> getDefaultAttendance() {
        return Arrays.asList(
            new AttendanceEntity("att1", "s1", "2026-08-20", "PRESENT"),
            new AttendanceEntity("att2", "s1", "2026-08-21", "ABSENT"),
            new AttendanceEntity("att3", "s1", "2026-08-22", "PRESENT"),
            new AttendanceEntity("att4", "s2", "2026-08-22", "PRESENT")
        );
    }
}
