package com.pep.controller;

import com.pep.model.UserEntity;
import com.pep.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired(required = false)
    private UserRepository userRepository;

    // GET /api/v1/users - Fetch all users
    @GetMapping
    public ResponseEntity<List<UserEntity>> getAllUsers() {
        if (userRepository != null && userRepository.count() > 0) {
            return ResponseEntity.ok(userRepository.findAll());
        }
        return ResponseEntity.ok(getDefaultUsers());
    }

    // PUT /api/v1/users/{id}/toggle-status - Activate or Deactivate account
    @PutMapping("/{id}/toggle-status")
    public ResponseEntity<UserEntity> toggleUserStatus(@PathVariable String id) {
        if (userRepository != null) {
            Optional<UserEntity> userOpt = userRepository.findById(id);
            if (userOpt.isPresent()) {
                UserEntity user = userOpt.get();
                user.setActive(!user.isActive());
                UserEntity saved = userRepository.save(user);
                return ResponseEntity.ok(saved);
            }
        }

        UserEntity user = getDefaultUsers().stream().filter(u -> u.getId().equals(id)).findFirst().orElse(null);
        if (user != null) {
            user.setActive(!user.isActive());
            return ResponseEntity.ok(user);
        }

        return ResponseEntity.notFound().build();
    }

    private List<UserEntity> getDefaultUsers() {
        return Arrays.asList(
            new UserEntity("u1", "Dr. Alok Verma", "admin@pep.edu", "admin123", "ADMIN", null, null, "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"),
            new UserEntity("u2", "Prof. Rajesh Sharma", "teacher@pep.edu", "teacher123", "TEACHER", null, null, "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"),
            new UserEntity("u3", "Sunita Sharma", "parent@pep.edu", "parent123", "PARENT", "s1", null, "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"),
            new UserEntity("u4", "Aarav Sharma", "student@pep.edu", "student123", "STUDENT", null, "s1", "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150"),
            new UserEntity("u5", "Guest Visitor", "guest@pep.edu", "guest123", "PARENT", "s1", null, "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150")
        );
    }
}
