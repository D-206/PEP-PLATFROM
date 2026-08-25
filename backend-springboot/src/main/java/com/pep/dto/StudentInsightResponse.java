package com.pep.dto;

import java.util.ArrayList;
import java.util.List;

/**
 * Data Transfer Object for structured Claude AI Insights response.
 */
public class StudentInsightResponse {

    private String summary;
    private List<String> keyIssues = new ArrayList<>();
    private List<String> recommendations = new ArrayList<>();
    private String status;

    public StudentInsightResponse() {
    }

    public StudentInsightResponse(String summary, List<String> keyIssues, List<String> recommendations, String status) {
        this.summary = summary;
        this.keyIssues = keyIssues != null ? keyIssues : new ArrayList<>();
        this.recommendations = recommendations != null ? recommendations : new ArrayList<>();
        this.status = status;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public List<String> getKeyIssues() {
        return keyIssues;
    }

    public void setKeyIssues(List<String> keyIssues) {
        this.keyIssues = keyIssues;
    }

    public List<String> getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(List<String> recommendations) {
        this.recommendations = recommendations;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
