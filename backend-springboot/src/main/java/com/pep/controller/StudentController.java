package com.pep.controller;

import com.pep.model.StudentEntity;
import com.pep.service.StudentService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for managing student performance records.
 * Supporting http://localhost:8080/api/students for Next.js frontend UI.
 */
@RestController
@RequestMapping({"/students", "/api/students"})
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"}, allowedHeaders = "*")
public class StudentController {

    private static final Logger logger = LoggerFactory.getLogger(StudentController.class);

    @Autowired
    private StudentService studentService;

    // GET /api/students - Fetch all student records for Next.js UI
    @GetMapping
    public ResponseEntity<List<StudentEntity>> getAllStudents() {
        logger.info("[StudentController] GET /api/students requested by frontend UI");
        List<StudentEntity> students = studentService.getAllStudents();
        logger.info("[StudentController] Returning {} student records in JSON response.", students.size());
        return ResponseEntity.ok(students);
    }

    // POST /api/students - Save new student record from Next.js UI
    @PostMapping
    public ResponseEntity<StudentEntity> createStudent(@RequestBody StudentEntity student) {
        logger.info("[StudentController] POST /api/students received: Name={}, AverageScore={}, Attendance={}, WeakSubjects={}",
                student.getName(), student.getAverageScore(), student.getAttendance(), student.getWeakSubjects());

        StudentEntity saved = studentService.saveStudent(student);
        logger.info("[StudentController] Student successfully saved to PostgreSQL database with ID: {}", saved.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // GET /api/students/{id} - Fetch single student by ID
    @GetMapping("/{id}")
    public ResponseEntity<StudentEntity> getStudentById(@PathVariable String id) {
        logger.info("[StudentController] GET /api/students/{} requested", id);
        return studentService.getStudentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
