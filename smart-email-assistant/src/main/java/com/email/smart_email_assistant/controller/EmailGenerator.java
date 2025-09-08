package com.email.smart_email_assistant.controller;

import com.email.smart_email_assistant.model.EmailRequest;
import com.email.smart_email_assistant.model.SummaryRequest;
import com.email.smart_email_assistant.service.EmailGeneratorService;
import com.email.smart_email_assistant.service.SummaryGeneratorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/email")
@CrossOrigin(origins = "*")
public class EmailGenerator {

    @Autowired
    private EmailGeneratorService emailGeneratorService;

    @Autowired
    private SummaryGeneratorService summaryGeneratorService;

    @PostMapping("/generate")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest) {
        System.out.println(emailRequest.getEmailContent());
        String response = emailGeneratorService.generateEmailReply(emailRequest);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/summarize")
    public ResponseEntity<String> summarizeEmail(@RequestBody SummaryRequest summaryRequest){
        System.out.println(summaryRequest.getSummaryContent());
        String response = summaryGeneratorService.generateSummary((summaryRequest));
        return ResponseEntity.ok(response);
    }
}
