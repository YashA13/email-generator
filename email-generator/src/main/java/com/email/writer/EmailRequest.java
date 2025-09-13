package com.email.writer;

import lombok.Data;
import org.springframework.web.reactive.function.client.WebClient;
@Data
public class EmailRequest {
    private String emailContent;
    private String tone;

    public EmailRequest(String emailContent, String tone) {
        this.emailContent = emailContent;
        this.tone = tone;
    }

    public String getTone() {
        return tone;
    }
    public void setTone(String tone) {
        this.tone = tone;
    }
    public String getEmailContent() {
        return emailContent;
    }
    public void setEmailContent(String emailContent) {
        this.emailContent = emailContent;
    }
}
