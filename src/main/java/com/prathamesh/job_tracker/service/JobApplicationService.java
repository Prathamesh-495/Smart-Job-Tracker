package com.prathamesh.job_tracker.service;

import com.prathamesh.job_tracker.exception.ResourceNotFoundException;
import com.prathamesh.job_tracker.kafka.JobEventProducer;
import com.prathamesh.job_tracker.model.JobApplication;
import com.prathamesh.job_tracker.repositary.JobApplicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class JobApplicationService {
    private final JobApplicationRepository jobApplicationRepository;
    private final JobEventProducer jobEventProducer;

    public JobApplication saveJobApplication(JobApplication jobApplication){
        JobApplication savedJob = jobApplicationRepository.save(jobApplication);
        jobEventProducer.sendJobEvent(savedJob);
        return savedJob;
    }
    public JobApplication getJobById(Long id){
        return jobApplicationRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException("Job application with id " + id + " not found"));
    }

    public List<JobApplication> getAllJobs(){
        return jobApplicationRepository.findAll();
    }

    public List<JobApplication> getJobByStatus (String status){
        return jobApplicationRepository.findByStatus(status);
    }

    public void deleteJob(Long id){
        jobApplicationRepository.deleteById(id);
    }

    public JobApplication updateJob(Long id,JobApplication updatedJob){
        updatedJob.setId(id);
        JobApplication saved = jobApplicationRepository.save(updatedJob);
        return saved;
    }
}
