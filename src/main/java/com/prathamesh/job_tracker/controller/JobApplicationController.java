package com.prathamesh.job_tracker.controller;

import com.prathamesh.job_tracker.model.JobApplication;
import com.prathamesh.job_tracker.service.JobApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/jobs")
public class JobApplicationController {
    private final JobApplicationService jobApplicationService;


    @PostMapping
    public JobApplication saveJobApplication(@RequestBody JobApplication jobApplication){
        return jobApplicationService.saveJobApplication(jobApplication);
    }

    @GetMapping("/{id}")
    public JobApplication getJob(@PathVariable Long id){
        return jobApplicationService.getJobById(id);
    }

    @GetMapping
    public List<JobApplication> getAllJobs(){
        return jobApplicationService.getAllJobs();
    }

    @GetMapping("/status/{status}")
    public List<JobApplication> getJobByStatus (@PathVariable String status){
        return jobApplicationService.getJobByStatus(status);
    }

    @DeleteMapping("/{id}")
    public void deleteJob(@PathVariable Long id){
        jobApplicationService.deleteJob(id);
    }

    @PutMapping("/{id}")
    public JobApplication updateJob(@PathVariable Long id, @RequestBody JobApplication updatedJob){
        return jobApplicationService.updateJob(id, updatedJob);
    }
}
