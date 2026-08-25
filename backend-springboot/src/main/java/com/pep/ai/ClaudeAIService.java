package com.pep.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.pep.dto.StudentInsightRequest;
import com.pep.dto.StudentInsightResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

/**
 * Dedicated Service responsible strictly for interacting with Anthropic Claude API.
 */
@Service
public class ClaudeAIService {

    private static final Logger logger = LoggerFactory.getLogger(ClaudeAIService.class);

    private static final String CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
    private static final String ANTHROPIC_VERSION = "2023-06-01";
    private static final String CLAUDE_MODEL = "claude-3-sonnet-20240229";
    private static final int MAX_TOKENS = 300;

    @Value("${pep.claude.api-key:}")
    private String apiKey;

    @Autowired
    private PromptBuilder promptBuilder;

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public ClaudeAIService() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(5000);
        factory.setReadTimeout(10000);
        this.restTemplate = new RestTemplate(factory);
        this.objectMapper = new ObjectMapper();
    }

    /**
     * Calls Anthropic Claude API (/v1/messages) with a structured student insight request.
     */
    public StudentInsightResponse generateInsight(StudentInsightRequest request) {
        if (apiKey == null || apiKey.trim().isEmpty()) {
            logger.warn("[ClaudeAIService] No Anthropic API key found. Using fallback response.");
            return buildFallbackResponse(request, "API key not configured.");
        }

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("x-api-key", apiKey);
            headers.set("anthropic-version", ANTHROPIC_VERSION);

            String systemPrompt = promptBuilder.buildSystemPrompt();
            String userPrompt = promptBuilder.buildUserPrompt(request);

            Map<String, Object> messageObj = new HashMap<>();
            messageObj.put("role", "user");
            messageObj.put("content", userPrompt);

            Map<String, Object> payload = new HashMap<>();
            payload.put("model", CLAUDE_MODEL);
            payload.put("max_tokens", MAX_TOKENS);
            payload.put("system", systemPrompt);
            payload.put("messages", Collections.singletonList(messageObj));

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, headers);

            ResponseEntity<String> response = restTemplate.exchange(CLAUDE_API_URL, HttpMethod.POST, entity, String.class);

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                return parseClaudeResponse(response.getBody(), request);
            }
        } catch (Exception e) {
            logger.error("[ClaudeAIService] Error calling Claude API: {}", e.getMessage());
        }

        return buildFallbackResponse(request, "API timeout or failure.");
    }

    private StudentInsightResponse parseClaudeResponse(String responseBody, StudentInsightRequest request) {
        try {
            JsonNode root = objectMapper.readTree(responseBody);
            JsonNode contentNode = root.path("content");
            if (contentNode.isArray() && !contentNode.isEmpty()) {
                String text = contentNode.get(0).path("text").asText();
                // Attempt to parse JSON response inside text block
                if (text.contains("{") && text.contains("}")) {
                    int start = text.indexOf("{");
                    int end = text.lastIndexOf("}") + 1;
                    String jsonSub = text.substring(start, end);
                    JsonNode parsed = objectMapper.readTree(jsonSub);

                    String summary = parsed.path("summary").asText("Student performance summary generated.");
                    List<String> keyIssues = new ArrayList<>();
                    parsed.path("keyIssues").forEach(n -> keyIssues.add(n.asText()));

                    List<String> recommendations = new ArrayList<>();
                    parsed.path("recommendations").forEach(n -> recommendations.add(n.asText()));

                    return new StudentInsightResponse(summary, keyIssues, recommendations, "SUCCESS");
                }

                return new StudentInsightResponse(text, Collections.emptyList(), Collections.emptyList(), "SUCCESS");
            }
        } catch (Exception e) {
            logger.warn("[ClaudeAIService] Failed to parse Claude JSON response: {}", e.getMessage());
        }

        return buildFallbackResponse(request, "Response parsing failed.");
    }

    private StudentInsightResponse buildFallbackResponse(StudentInsightRequest request, String reason) {
        String summary = "AI insights currently unavailable. Please try again later.";
        List<String> issues = new ArrayList<>();
        if (request.getAttendance() < 75.0) {
            issues.add("Attendance Alert: " + request.getAttendance() + "% is below 75% threshold.");
        }
        if (request.getWeakSubjects() != null && !request.getWeakSubjects().isEmpty()) {
            issues.add("Weak Subjects: " + String.join(", ", request.getWeakSubjects()));
        }

        List<String> recs = new ArrayList<>();
        recs.add("Schedule meeting with class lead teacher.");

        return new StudentInsightResponse(summary, issues, recs, "FALLBACK: " + reason);
    }
}
