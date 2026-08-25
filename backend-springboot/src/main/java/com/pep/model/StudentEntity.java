package com.pep.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "students")
public class StudentEntity {

    @Id
    private String id;

    @Column(nullable = false)
    private String name;

    @Column(name = "roll_number")
    private String rollNumber = "N/A";

    @Column(name = "class_name")
    private String className = "General";

    @Column(name = "parent_id")
    private String parentId;

    @Column(name = "parent_email")
    private String parentEmail;

    @Column(name = "average_score")
    private Double averageScore = 0.0;

    @Column(name = "attendance")
    private Double attendance = 100.0;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "student_weak_subjects", joinColumns = @JoinColumn(name = "student_id"))
    @Column(name = "subject_name")
    private List<String> weakSubjects = new ArrayList<>();

    @Column(name = "risk_level")
    private String riskLevel = "GOOD";

    public StudentEntity() {}

    public StudentEntity(String id, String name, String rollNumber, String className, String parentId, String parentEmail) {
        this.id = id;
        this.name = name;
        this.rollNumber = rollNumber != null ? rollNumber : "N/A";
        this.className = className != null ? className : "General";
        this.parentId = parentId;
        this.parentEmail = parentEmail;
    }

    public StudentEntity(String id, String name, Double averageScore, Double attendance, List<String> weakSubjects, String riskLevel) {
        this.id = id;
        this.name = name;
        this.averageScore = averageScore != null ? averageScore : 0.0;
        this.attendance = attendance != null ? attendance : 100.0;
        this.weakSubjects = weakSubjects != null ? weakSubjects : new ArrayList<>();
        this.riskLevel = riskLevel != null ? riskLevel : "GOOD";
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getRollNumber() { return rollNumber; }
    public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }

    public String getClassName() { return className; }
    public void setClassName(String className) { this.className = className; }

    public String getParentId() { return parentId; }
    public void setParentId(String parentId) { this.parentId = parentId; }

    public String getParentEmail() { return parentEmail; }
    public void setParentEmail(String parentEmail) { this.parentEmail = parentEmail; }

    public Double getAverageScore() { return averageScore; }
    public void setAverageScore(Double averageScore) { this.averageScore = averageScore; }

    public Double getAttendance() { return attendance; }
    public void setAttendance(Double attendance) { this.attendance = attendance; }

    public List<String> getWeakSubjects() { return weakSubjects; }
    public void setWeakSubjects(List<String> weakSubjects) { this.weakSubjects = weakSubjects; }

    public String getRiskLevel() { return riskLevel; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }
}
