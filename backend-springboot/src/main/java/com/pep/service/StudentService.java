package com.pep.service;

import com.pep.model.StudentEntity;
import com.pep.repository.StudentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * Service layer for student performance records management.
 */
@Service
public class StudentService {

    private static final Logger logger = LoggerFactory.getLogger(StudentService.class);

    @Autowired(required = false)
    private StudentRepository studentRepository;

    public List<StudentEntity> getAllStudents() {
        if (studentRepository != null && studentRepository.count() > 0) {
            List<StudentEntity> students = studentRepository.findAll();
            logger.info("[StudentService] Retrieved {} student records from PostgreSQL database.", students.size());
            return students;
        }

        logger.info("[StudentService] Returning default seed student performance records.");
        return getDefaultStudents();
    }

    public StudentEntity saveStudent(StudentEntity student) {
        if (student.getId() == null || student.getId().trim().isEmpty()) {
            student.setId("s_" + UUID.randomUUID().toString().substring(0, 8));
        }

        if (studentRepository != null) {
            StudentEntity saved = studentRepository.save(student);
            logger.info("[StudentService] Saved student record to PostgreSQL: ID={}, Name={}, Score={}, Attendance={}",
                    saved.getId(), saved.getName(), saved.getAverageScore(), saved.getAttendance());
            return saved;
        }

        logger.warn("[StudentService] StudentRepository unavailable, returning transient student object.");
        return student;
    }

    public Optional<StudentEntity> getStudentById(String id) {
        if (studentRepository != null) {
            return studentRepository.findById(id);
        }
        return getDefaultStudents().stream().filter(s -> s.getId().equals(id)).findFirst();
    }

    private List<StudentEntity> getDefaultStudents() {
        return Arrays.asList(
            new StudentEntity("s1", "Aarav Sharma", 63.2, 68.5, Arrays.asList("Mathematics (38%)", "Physics (52%)"), "CRITICAL"),
            new StudentEntity("s2", "Diya Patel", 90.0, 95.0, Arrays.asList(), "GOOD"),
            new StudentEntity("s3", "Rohan Mehta", 54.0, 72.0, Arrays.asList("Chemistry (48%)"), "HIGH")
        );
    }
}
