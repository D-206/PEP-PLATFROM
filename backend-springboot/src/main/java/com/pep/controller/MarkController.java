package com.pep.controller;

import com.pep.model.MarkEntity;
import com.pep.repository.MarkRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.UUID;

/**
 * REST Controller for managing student marks data with logging and PostgreSQL database persistence.
 */
@RestController
@RequestMapping("/marks")
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"}, allowedHeaders = "*")
public class MarkController {

    private static final Logger logger = LoggerFactory.getLogger(MarkController.class);

    @Autowired(required = false)
    private MarkRepository markRepository;

    // GET /api/v1/marks - Retrieve all saved student marks
    @GetMapping
    public ResponseEntity<List<MarkEntity>> getAllMarks() {
        logger.info("[MarkController] GET /api/v1/marks requested");
        if (markRepository != null && markRepository.count() > 0) {
            List<MarkEntity> marks = markRepository.findAll();
            logger.info("[MarkController] Retrieved {} mark records from PostgreSQL database.", marks.size());
            return ResponseEntity.ok(marks);
        }

        logger.info("[MarkController] Returning default marks.");
        return ResponseEntity.ok(getDefaultMarks());
    }

    // POST /api/v1/marks - Save new mark record to PostgreSQL database
    @PostMapping
    public ResponseEntity<MarkEntity> createMark(@RequestBody MarkEntity mark) {
        logger.info("[MarkController] POST /api/v1/marks received: StudentId={}, Subject={}, Score={}",
                mark.getStudentId(), mark.getSubjectName(), mark.getScore());

        if (mark.getId() == null || mark.getId().trim().isEmpty()) {
            mark.setId("m_" + UUID.randomUUID().toString().substring(0, 8));
        }

        if (markRepository != null) {
            MarkEntity savedMark = markRepository.save(mark);
            logger.info("[MarkController] Mark successfully persisted in PostgreSQL with ID: {}", savedMark.getId());
            return ResponseEntity.status(HttpStatus.CREATED).body(savedMark);
        }

        logger.warn("[MarkController] Repository unavailable, returning transient object.");
        return ResponseEntity.status(HttpStatus.CREATED).body(mark);
    }

    private List<MarkEntity> getDefaultMarks() {
        return Arrays.asList(
            new MarkEntity("m1", "s1", "Mathematics", 38.0, 100.0, "Quarterly Exam", "2026-08-15"),
            new MarkEntity("m2", "s1", "Physics", 52.0, 100.0, "Quarterly Exam", "2026-08-15"),
            new MarkEntity("m3", "s1", "Chemistry", 78.0, 100.0, "Quarterly Exam", "2026-08-15"),
            new MarkEntity("m4", "s1", "English", 85.0, 100.0, "Quarterly Exam", "2026-08-15")
        );
    }
}
