package com.pep.dto;

import java.util.ArrayList;
import java.util.List;

/**
 * Data Transfer Object for requesting AI insights for a student.
 */
public class StudentInsightRequest {

    private double averageScore;
    private double attendance;
    private List<String> weakSubjects = new ArrayList<>();
    private String riskLevel;

    public StudentInsightRequest() {
    }

    public StudentInsightRequest(double averageScore, double attendance, List<String> weakSubjects, String riskLevel) {
        this.averageScore = averageScore;
        this.attendance = attendance;
        this.weakSubjects = weakSubjects != null ? weakSubjects : new ArrayList<>();
        this.riskLevel = riskLevel;
    }

    public double getAverageScore() {
        return averageScore;
    }

    public void setAverageScore(double averageScore) {
        this.averageScore = averageScore;
    }

    public double getAttendance() {
        return attendance;
    }

    public void setAttendance(double attendance) {
        this.attendance = attendance;
    }

    public List<String> getWeakSubjects() {
        return weakSubjects;
    }

    public void setWeakSubjects(List<String> weakSubjects) {
        this.weakSubjects = weakSubjects;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel;
    }

    @Override
    public String toString() {
        return "StudentInsightRequest{" +
                "averageScore=" + averageScore +
                ", attendance=" + attendance +
                ", weakSubjects=" + weakSubjects +
                ", riskLevel='" + riskLevel + '\'' +
                '}';
    }
}
