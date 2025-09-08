package com.email.smart_email_assistant.model;

import lombok.Data;

@Data
public class SummaryRequest {
    private String summaryContent;
    public String getSummaryContent() {
        return summaryContent;
    }
}
