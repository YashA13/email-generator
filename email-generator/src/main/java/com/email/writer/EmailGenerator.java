package com.email.writer;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import java.util.List;

import java.util.HashMap;
import java.util.Map;

@Service
public class EmailGenerator {
    private final WebClient webClient;
    @Value("${gemini.api.url}")
    private String apiurl;
    @Value("${gemini.api.key}")
    private String apikey;

    @Autowired
    public EmailGenerator(WebClient webClient) {
        this.webClient = webClient;
    }


    public String generateEmailReply(EmailRequest emailRequest) {
        //Build prompt
        //Craft A request
        String prompt = BuildPrompt(emailRequest);

        String response = webClient.post()
                .uri("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent")
                .header("X-goog-api-key", apikey) // your API key
                .bodyValue(
                        Map.of(
                                "contents", List.of(
                                        Map.of("parts", List.of(
                                                Map.of("text", prompt)
                                        ))
                                )
                        )
                )
                .retrieve()
                .bodyToMono(String.class)
                .block();

        return extractResp(response);
    }

    private String extractResp(String response) {
        try{
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(response);
            return root.get("candidates").get(0).path("content").path("parts").get(0).path("text").asText();
        } catch(Exception e){
            return "Error processing email response";
        }
    }

    private String BuildPrompt(EmailRequest emailRequest){
           StringBuilder prompt = new StringBuilder();
           prompt.append("Generate a professional email reply for the following email content. Don't add a subject line ");

           if (emailRequest.getTone() != null && !emailRequest.getTone().isEmpty())
               prompt.append("Use a").append(emailRequest.getTone()).append(" Tone.");

           prompt.append("\nOriginal email: \n").append(emailRequest.getEmailContent());

           return prompt.toString();
    }


}
