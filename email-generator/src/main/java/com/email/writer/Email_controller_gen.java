package com.email.writer;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/email")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class Email_controller_gen {
    private final EmailGenerator emailGenerator;
    @PostMapping("/generate")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest){
        System.out.println("Email request received");
        System.out.println(emailRequest);
        String response = emailGenerator.generateEmailReply(emailRequest);
        return ResponseEntity.ok(response);



    }
}
