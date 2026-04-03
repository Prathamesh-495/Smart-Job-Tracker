package com.prathamesh.job_tracker.ai;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;


@Service
public class GroqService {

    @Value("${groq.api.key}")
    private String api;

    private final RestTemplate restTemplate = new RestTemplate();

    public String analyzeJobDescription(String jobDescription){
        String url = "https://api.groq.com/openai/v1/chat/completions";
        String prompt = "Analyze this job description and provide: 1. Required skills 2. Experience level 3. Key technologies 4. Brief role summary. Job Description: " + jobDescription;

        Map<String, Object> message = Map.of("role", "user", "content", prompt);
        Map<String, Object> body = Map.of(
                "model", "llama-3.3-70b-versatile",
                "messages", List.of(message)
        );

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + api);
        HttpEntity<Map> request = new HttpEntity<>(body, headers);



        Map response = restTemplate.postForObject(url,request,Map.class);

        List choices = (List) response.get("choices");
        Map choice = (Map) choices.get(0);
        Map messageResponse = (Map) choice.get("message");
        return (String) messageResponse.get("content");
    }
}
