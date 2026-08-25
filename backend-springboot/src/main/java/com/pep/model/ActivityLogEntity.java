package com.pep.model;

import jakarta.persistence.*;

@Entity
@Table(name = "activity_logs")
public class ActivityLogEntity {

    @Id
    private String id;

    @Column(name = "user_name", nullable = false)
    private String user;

    @Column(nullable = false)
    private String action;

    @Column(nullable = false)
    private String role;

    @Column(nullable = false)
    private String timestamp;

    @Column(name = "ip_address")
    private String ipAddress;

    public ActivityLogEntity() {}

    public ActivityLogEntity(String id, String user, String action, String role, String timestamp, String ipAddress) {
        this.id = id;
        this.user = user;
        this.action = action;
        this.role = role;
        this.timestamp = timestamp;
        this.ipAddress = ipAddress;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUser() { return user; }
    public void setUser(String user) { this.user = user; }

    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getTimestamp() { return timestamp; }
    public void setTimestamp(String timestamp) { this.timestamp = timestamp; }

    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
}
