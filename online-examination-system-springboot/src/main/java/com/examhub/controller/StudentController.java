package com.examhub.controller;

import com.examhub.dto.ExamDTO;
import com.examhub.dto.QuestionDTO;
import com.examhub.dto.ResultDTO;
import com.examhub.dto.StudentAnswerDTO;
import com.examhub.entity.StudentAnswer;
import com.examhub.service.ExamService;
import com.examhub.service.QuestionService;
import com.examhub.service.ResultService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/student")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class StudentController {

    private final ExamService examService;
    private final QuestionService questionService;
    private final ResultService resultService;
    private final ModelMapper modelMapper;

    // ==================== Available Exams ====================

    @GetMapping("/exams/available")
    public ResponseEntity<List<ExamDTO>> getAvailableExams() {
        try {
            List<ExamDTO> exams = examService.getActiveExams();
            return ResponseEntity.ok(exams);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/exams/{examId}")
    public ResponseEntity<ExamDTO> getExamDetails(@PathVariable Long examId) {
        try {
            ExamDTO exam = examService.getExamById(examId);
            return ResponseEntity.ok(exam);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    // ==================== Exam Taking ====================

    @GetMapping("/exams/{examId}/questions")
    public ResponseEntity<List<QuestionDTO>> getExamQuestions(@PathVariable Long examId) {
        try {
            List<QuestionDTO> questions = questionService.getQuestionsByExamId(examId);
            // Don't show correct answers to students before submission
            questions.forEach(q -> q.setCorrectOption(null));
            return ResponseEntity.ok(questions);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/exams/{examId}/submit")
    public ResponseEntity<ResultDTO> submitExam(
            @PathVariable Long examId,
            @RequestBody Map<String, Object> submissionData,
            @RequestHeader("Authorization") String token) {
        try {
            Long userId = extractUserIdFromToken(token);
            
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> answers = (List<Map<String, Object>>) submissionData.get("answers");
            
            List<StudentAnswer> studentAnswers = answers.stream()
                    .map(answer -> StudentAnswer.builder()
                            .isAttempted((Boolean) answer.getOrDefault("isAttempted", false))
                            .selectedAnswer((String) answer.get("selectedAnswer"))
                            .build())
                    .collect(Collectors.toList());
            
            ResultDTO result = resultService.submitExam(userId, examId, studentAnswers);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(null);
        }
    }

    // ==================== Results and Performance ====================

    @GetMapping("/results")
    public ResponseEntity<List<ResultDTO>> getMyResults(@RequestHeader("Authorization") String token) {
        try {
            Long userId = extractUserIdFromToken(token);
            List<ResultDTO> results = resultService.getResultsByUserId(userId);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/results/{resultId}")
    public ResponseEntity<ResultDTO> getResultDetails(@PathVariable Long resultId) {
        try {
            ResultDTO result = resultService.getResultById(resultId);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/exams/{examId}/result")
    public ResponseEntity<ResultDTO> getMyExamResult(
            @PathVariable Long examId,
            @RequestHeader("Authorization") String token) {
        try {
            Long userId = extractUserIdFromToken(token);
            // This would need a specific method in ResultService to get the latest result
            // For now, returning the first matching result
            List<ResultDTO> results = resultService.getResultsByUserId(userId);
            ResultDTO result = results.stream()
                    .filter(r -> r.getExamId().equals(examId))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("No result found"));
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/performance")
    public ResponseEntity<Map<String, Object>> getMyPerformance(@RequestHeader("Authorization") String token) {
        try {
            Long userId = extractUserIdFromToken(token);
            List<ResultDTO> results = resultService.getResultsByUserId(userId);
            
            Map<String, Object> performance = Map.of(
                    "totalExamsTaken", results.size(),
                    "passedExams", results.stream().filter(ResultDTO::getIsPassed).count(),
                    "failedExams", results.stream().filter(r -> !r.getIsPassed()).count(),
                    "averageScore", results.stream()
                            .mapToDouble(ResultDTO::getPercentage)
                            .average()
                            .orElse(0),
                    "results", results
            );
            
            return ResponseEntity.ok(performance);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    private Long extractUserIdFromToken(String token) {
        // This would typically use JwtUtil to extract user ID from token
        // For now, returning a placeholder
        return 1L;
    }
}
