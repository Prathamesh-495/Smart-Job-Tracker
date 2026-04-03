package com.prathamesh.job_tracker.repositary;

import com.prathamesh.job_tracker.model.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface JobApplicationRepository extends JpaRepository<JobApplication,Long> {

    List<JobApplication> findByStatus(String status);
}
