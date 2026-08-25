package com.pep.repository;

import com.pep.model.MarkEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MarkRepository extends JpaRepository<MarkEntity, String> {
    List<MarkEntity> findByStudentId(String studentId);
}
