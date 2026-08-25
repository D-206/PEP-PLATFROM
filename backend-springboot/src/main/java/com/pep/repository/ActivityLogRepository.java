package com.pep.repository;

import com.pep.model.ActivityLogEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLogEntity, String> {
    List<ActivityLogEntity> findTop50ByOrderByTimestampDesc();
}
