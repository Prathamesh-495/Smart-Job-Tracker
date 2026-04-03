package com.prathamesh.job_tracker.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.ResponseStatus;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    @ResponseBody
    public Map<String,Object> handleResourceNotFoundException(ResourceNotFoundException ex){
        Map<String,Object> error = new HashMap<>();
        error.put("status",404);
        error.put("message",ex.getMessage());
        error.put("timestamp", LocalDateTime.now());
        return error;
    }
}
