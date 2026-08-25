package com.pep.controller;

import com.pep.model.AssignmentEntity;
import com.pep.repository.AssignmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/assignments")
public class AssignmentController {

    @Autowired(required = false)
    private AssignmentRepository assignmentRepository;

    // GET /api/v1/assignments
    @GetMapping
    public ResponseEntity<List<AssignmentEntity>> getAllAssignments() {
        if (assignmentRepository != null && assignmentRepository.count() > 0) {
            return ResponseEntity.ok(assignmentRepository.findAll());
        }
        return ResponseEntity.ok(getDefaultAssignments());
    }

    // POST /api/v1/assignments - Publish assignment / study doc
    @PostMapping
    public ResponseEntity<AssignmentEntity> addAssignment(@RequestBody AssignmentEntity assignment) {
        if (assignment.getId() == null) {
            assignment.setId("asg" + System.currentTimeMillis());
        }
        if (assignmentRepository != null) {
            AssignmentEntity saved = assignmentRepository.save(assignment);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(assignment);
    }

    // DELETE /api/v1/assignments/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAssignment(@PathVariable String id) {
        if (assignmentRepository != null && assignmentRepository.existsById(id)) {
            assignmentRepository.deleteById(id);
        }
        return ResponseEntity.noContent().build();
    }

    private List<AssignmentEntity> getDefaultAssignments() {
        return Arrays.asList(
            new AssignmentEntity("asg1", "Mathematics - Remedial Calculus Practice Set", "Mathematics", "2026-08-28", "Custom practice problem set targeted for score improvement.", "calculus_remedial_v1.pdf", "1.4 MB"),
            new AssignmentEntity("asg2", "Physics - Motion Mechanics Formula Sheet", "Physics", "2026-08-30", "Summary notes and quick formula reference sheet for Unit 2 exam.", "physics_mechanics_notes.pdf", "850 KB")
        );
    }
}
