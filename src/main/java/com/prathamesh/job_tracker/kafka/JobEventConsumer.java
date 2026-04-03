package com.prathamesh.job_tracker.kafka;

import com.prathamesh.job_tracker.ai.GroqService;
import com.prathamesh.job_tracker.model.JobApplication;
import com.prathamesh.job_tracker.repositary.JobApplicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
public class JobEventConsumer {
    private final JobApplicationRepository jobApplicationRepository;
    private final GroqService groqService;

    @KafkaListener(topics = "job-applied",groupId = "job-tracker-group")
    public void consumeJobEvent(String message){
        try {
            String[] parts = message.split("::");
            Long jobId = Long.parseLong(parts[0]);
            String jobDescription = parts[1];
            System.out.println(jobId + " " + jobDescription);
            String analysis = groqService.analyzeJobDescription(jobDescription);
            Optional<JobApplication> jobid = jobApplicationRepository.findById(jobId);
            jobid.ifPresent(job -> {
                job.setAiAnalysis(analysis);
                jobApplicationRepository.save(job);
            });
        }catch (Exception e){
            System.out.println("ERROR: "+e.getMessage());
        }

    }
}
