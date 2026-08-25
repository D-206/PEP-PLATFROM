package com.pep.model;

import jakarta.persistence.*;

@Entity
@Table(name = "marks")
public class MarkEntity {

    @Id
    private String id;

    @Column(name = "student_id", nullable = false)
    private String studentId;

    @Column(name = "subject_name", nullable = false)
    private String subjectName;

    @Column(nullable = false)
    private double score;

    @Column(name = "max_score", nullable = false)
    private double maxScore = 100.0;

    @Column(name = "exam_name", nullable = false)
    private String examName;

    private String date;

    public MarkEntity() {}

    public MarkEntity(String id, String studentId, String subjectName, double score, double maxScore, String examName, String date) {
        this.id = id;
        this.studentId = studentId;
        this.subjectName = subjectName;
        this.score = score;
        this.maxScore = maxScore;
        this.examName = examName;
        this.date = date;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }

    public String getSubjectName() { return subjectName; }
    public void setSubjectName(String subjectName) { this.subjectName = subjectName; }

    public double getScore() { return score; }
    public void setScore(double score) { this.score = score; }

    public double getMaxScore() { return maxScore; }
    public void setMaxScore(double maxScore) { this.maxScore = maxScore; }

    public String getExamName() { return examName; }
    public void setExamName(String examName) { this.examName = examName; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
}
