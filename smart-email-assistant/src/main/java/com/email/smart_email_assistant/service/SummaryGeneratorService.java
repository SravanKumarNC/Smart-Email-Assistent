package com.email.smart_email_assistant.service;

import com.email.smart_email_assistant.model.SummaryRequest;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
public class SummaryGeneratorService {

    private final WebClient webClient;

    @Value("${gemini.api.url}")
    private String geminiApiUrl;

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    public SummaryGeneratorService(WebClient.Builder webClientBuilder){
        this.webClient = WebClient.builder().build();
    }

    public String generateSummary(SummaryRequest summaryRequest){
        System.out.println(summaryRequest);
        String prompt = buildPrompt(summaryRequest);
        Map<String, Object> requestBody = Map.of(
                "contents", new Object[] {
                        Map.of("parts", new Object[]{
                                Map.of("text", prompt)
                        })
                }
        );

        String response = webClient.post()
                .uri(geminiApiUrl + geminiApiKey)
                .header("Content-Type","application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();
        return extractResponseContent(response);
    }
    private String extractResponseContent(String response){
        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode rootNode = mapper.readTree(response);
            return rootNode.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();
        } catch (Exception e) {
            return "Error processing request: " + e.getMessage();
        }
    }
    private String buildPrompt(SummaryRequest summaryRequest){
        StringBuilder prompt = new StringBuilder();
        prompt.append("Summarize the mails loop and give summarized version of this mail content ");
        prompt.append("\nOriginal email: \n").append(summaryRequest.getSummaryContent());
        System.out.println(prompt.toString());
        return prompt.toString();
    }
}
