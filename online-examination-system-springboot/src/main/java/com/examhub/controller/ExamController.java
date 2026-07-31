package com.examhub.controller;

import com.examhub.dto.ExamDTO;
import com.examhub.dto.QuestionDTO;
import com.examhub.entity.Exam;
import com.examhub.service.ExamService;
import com.examhub.service.QuestionService;
import com.examhub.service.UserService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/exams")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ExamController {

    private final ExamService examService;
    private final QuestionService questionService;
    private final UserService userService;
    private final ModelMapper modelMapper;

    // ==================== Exam Management ====================

    @PostMapping
    public ResponseEntity<ExamDTO> createExam(@RequestBody ExamDTO examDTO, @RequestHeader("Authorization") String token) {
        try {
            String email = extractEmailFromToken(token);
            Exam exam = modelMapper.map(examDTO, Exam.class);
            exam.setCreatedBy(userService.findUserByEmail(email));
            
            ExamDTO createdExam = examService.createExam(exam);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdExam);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @GetMapping
    public ResponseEntity<List<ExamDTO>> getAllExams() {
        try {
            List<ExamDTO> exams = examService.getAllExams();
            return ResponseEntity.ok(exams);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/published")
    public ResponseEntity<List<ExamDTO>> getPublishedExams() {
        try {
            List<ExamDTO> exams = examService.getPublishedExams();
            return ResponseEntity.ok(exams);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/active")
    public ResponseEntity<List<ExamDTO>> getActiveExams() {
        try {
            List<ExamDTO> exams = examService.getActiveExams();
            return ResponseEntity.ok(exams);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ExamDTO> getExamById(@PathVariable Long id) {
        try {
            ExamDTO exam = examService.getExamById(id);
            return ResponseEntity.ok(exam);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExamDTO> updateExam(@PathVariable Long id, @RequestBody ExamDTO examDTO) {
        try {
            ExamDTO updatedExam = examService.updateExam(id, examDTO);
            return ResponseEntity.ok(updatedExam);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @PutMapping("/{id}/publish")
    public ResponseEntity<String> publishExam(@PathVariable Long id) {
        try {
            examService.publishExam(id);
            return ResponseEntity.ok("Exam published successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: " + e.getMessage());
        }
    }

    @PutMapping("/{id}/archive")
    public ResponseEntity<String> archiveExam(@PathVariable Long id) {
        try {
            examService.archiveExam(id);
            return ResponseEntity.ok("Exam archived successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteExam(@PathVariable Long id) {
        try {
            examService.deleteExam(id);
            return ResponseEntity.ok("Exam deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    // ==================== Question Management ====================

    @PostMapping("/{examId}/questions")
    public ResponseEntity<QuestionDTO> addQuestion(@PathVariable Long examId, @RequestBody QuestionDTO questionDTO) {
        try {
            questionDTO.setExamId(examId);
            QuestionDTO createdQuestion = questionService.addQuestion(questionDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdQuestion);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @GetMapping("/{examId}/questions")
    public ResponseEntity<List<QuestionDTO>> getQuestionsByExamId(@PathVariable Long examId) {
        try {
            List<QuestionDTO> questions = questionService.getQuestionsByExamId(examId);
            return ResponseEntity.ok(questions);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/questions/{questionId}")
    public ResponseEntity<QuestionDTO> getQuestionById(@PathVariable Long questionId) {
        try {
            QuestionDTO question = questionService.getQuestionById(questionId);
            return ResponseEntity.ok(question);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @PutMapping("/questions/{questionId}")
    public ResponseEntity<QuestionDTO> updateQuestion(@PathVariable Long questionId, @RequestBody QuestionDTO questionDTO) {
        try {
            QuestionDTO updatedQuestion = questionService.updateQuestion(questionId, questionDTO);
            return ResponseEntity.ok(updatedQuestion);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @DeleteMapping("/questions/{questionId}")
    public ResponseEntity<String> deleteQuestion(@PathVariable Long questionId) {
        try {
            questionService.deleteQuestion(questionId);
            return ResponseEntity.ok("Question deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    private String extractEmailFromToken(String token) {
        // This would typically use JwtUtil to extract email
        // For now, returning a placeholder
        return token.replace("Bearer ", "");
    }
}
