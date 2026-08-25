package com.pep.controller;

import com.pep.model.ActivityLogEntity;
import com.pep.repository.ActivityLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/logs")
public class LogController {

    @Autowired(required = false)
    private ActivityLogRepository logRepository;

    // GET /api/v1/logs - Fetch audit activity logs
    @GetMapping
    public ResponseEntity<List<ActivityLogEntity>> getAllLogs() {
        if (logRepository != null && logRepository.count() > 0) {
            return ResponseEntity.ok(logRepository.findTop50ByOrderByTimestampDesc());
        }
        return ResponseEntity.ok(getDefaultLogs());
    }

    private List<ActivityLogEntity> getDefaultLogs() {
        return Arrays.asList(
            new ActivityLogEntity("log1", "Prof. Rajesh Sharma", "Entered Quarterly Marks for Grade 10-A", "TEACHER", "10:15 AM", "192.168.1.45"),
            new ActivityLogEntity("log2", "PEP AI Engine", "Generated Weak Subject Insight (Aarav Sharma)", "SYSTEM", "10:16 AM", "127.0.0.1"),
            new ActivityLogEntity("log3", "Sunita Sharma", "Downloaded Remedial Study File: calculus_remedial_v1.pdf", "PARENT", "10:50 AM", "192.168.1.88")
        );
    }
}
