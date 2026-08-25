package com.pep.model;

import jakarta.persistence.*;

@Entity
@Table(name = "assignments")
public class AssignmentEntity {

    @Id
    private String id;

    @Column(nullable = false)
    private String title;

    @Column(name = "subject_name", nullable = false)
    private String subjectName;

    @Column(name = "due_date", nullable = false)
    private String dueDate;

    @Column(length = 1000)
    private String description;

    @Column(name = "file_name")
    private String fileName;

    @Column(name = "file_size")
    private String fileSize;

    public AssignmentEntity() {}

    public AssignmentEntity(String id, String title, String subjectName, String dueDate, String description, String fileName, String fileSize) {
        this.id = id;
        this.title = title;
        this.subjectName = subjectName;
        this.dueDate = dueDate;
        this.description = description;
        this.fileName = fileName;
        this.fileSize = fileSize;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getSubjectName() { return subjectName; }
    public void setSubjectName(String subjectName) { this.subjectName = subjectName; }

    public String getDueDate() { return dueDate; }
    public void setDueDate(String dueDate) { this.dueDate = dueDate; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public String getFileSize() { return fileSize; }
    public void setFileSize(String fileSize) { this.fileSize = fileSize; }
}
