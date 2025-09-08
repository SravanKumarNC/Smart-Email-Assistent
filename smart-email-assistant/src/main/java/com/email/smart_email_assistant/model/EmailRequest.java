package com.email.smart_email_assistant.model;

import lombok.*;

@Data
public class EmailRequest {
    private String emailContent;
    private String tone;

    public String getEmailContent() {
        return emailContent;
    }

    public String getTone() {
        return tone;
    }
}
