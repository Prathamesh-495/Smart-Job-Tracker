package com.prathamesh.job_tracker.kafka;

import com.prathamesh.job_tracker.model.JobApplication;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class JobEventProducer {
    private final KafkaTemplate<String,String> kafkaTemplate;
    public void sendJobEvent (JobApplication jobApplication){
        String message = jobApplication.getId() + "::" + jobApplication.getJobDescription();
        kafkaTemplate.send("job-applied",message);
    }
}
