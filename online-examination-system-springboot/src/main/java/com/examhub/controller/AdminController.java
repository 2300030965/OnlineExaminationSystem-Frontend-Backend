package com.examhub.controller;

import com.examhub.dto.ExamDTO;
import com.examhub.dto.ResultDTO;
import com.examhub.dto.UserDTO;
import com.examhub.service.ExamService;
import com.examhub.service.ResultService;
import com.examhub.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AdminController {

    private final UserService userService;
    private final ExamService examService;
    private final ResultService resultService;

    // ==================== Student Management ====================

    @GetMapping("/students")
    public ResponseEntity<List<UserDTO>> getAllStudents() {
        try {
            List<UserDTO> students = userService.getAllStudents();
            return ResponseEntity.ok(students);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/students/{id}")
    public ResponseEntity<UserDTO> getStudentById(@PathVariable Long id) {
        try {
            UserDTO student = userService.getUserById(id);
            return ResponseEntity.ok(student);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/students/search")
    public ResponseEntity<List<UserDTO>> searchStudents(@RequestParam String searchTerm) {
        try {
            List<UserDTO> students = userService.searchUsers(searchTerm);
            return ResponseEntity.ok(students);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PutMapping("/students/{id}")
    public ResponseEntity<UserDTO> updateStudent(@PathVariable Long id, @RequestBody UserDTO userDTO) {
        try {
            UserDTO updatedStudent = userService.updateUser(id, userDTO);
            return ResponseEntity.ok(updatedStudent);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @PutMapping("/students/{id}/deactivate")
    public ResponseEntity<String> deactivateStudent(@PathVariable Long id) {
        try {
            userService.deactivateUser(id);
            return ResponseEntity.ok("Student deactivated successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @PutMapping("/students/{id}/activate")
    public ResponseEntity<String> activateStudent(@PathVariable Long id) {
        try {
            userService.activateUser(id);
            return ResponseEntity.ok("Student activated successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    // ==================== Exam Management ====================

    @GetMapping("/exams")
    public ResponseEntity<List<ExamDTO>> getAllExams() {
        try {
            List<ExamDTO> exams = examService.getAllExams();
            return ResponseEntity.ok(exams);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/exams/{id}")
    public ResponseEntity<ExamDTO> getExamById(@PathVariable Long id) {
        try {
            ExamDTO exam = examService.getExamById(id);
            return ResponseEntity.ok(exam);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/exams/search")
    public ResponseEntity<List<ExamDTO>> searchExams(@RequestParam String keyword) {
        try {
            List<ExamDTO> exams = examService.searchExams(keyword);
            return ResponseEntity.ok(exams);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // ==================== Analytics ====================

    @GetMapping("/dashboard/statistics")
    public ResponseEntity<Map<String, Object>> getDashboardStatistics() {
        try {
            Map<String, Object> stats = new HashMap<>();
            stats.put("totalStudents", userService.getTotalStudentsCount());
            stats.put("totalExams", examService.getAllExams().size());
            stats.put("publishedExams", examService.getPublishedExams().size());
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/exams/{examId}/results")
    public ResponseEntity<List<ResultDTO>> getExamResults(@PathVariable Long examId) {
        try {
            List<ResultDTO> results = resultService.getResultsByExamId(examId);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/exams/{examId}/analytics")
    public ResponseEntity<Map<String, Object>> getExamAnalytics(@PathVariable Long examId) {
        try {
            Map<String, Object> analytics = new HashMap<>();
            Double averageScore = resultService.getAverageScoreForExam(examId);
            Long totalAttempts = (long) resultService.getResultsByExamId(examId).size();
            Long passedStudents = resultService.getPassedStudentsCountForExam(examId);
            
            analytics.put("averageScore", averageScore != null ? averageScore : 0);
            analytics.put("totalAttempts", totalAttempts);
            analytics.put("passedStudents", passedStudents);
            analytics.put("passPercentage", totalAttempts > 0 ? (passedStudents.doubleValue() / totalAttempts) * 100 : 0);
            
            return ResponseEntity.ok(analytics);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/students/{userId}/performance")
    public ResponseEntity<Map<String, Object>> getStudentPerformance(@PathVariable Long userId) {
        try {
            Map<String, Object> performance = new HashMap<>();
            List<ResultDTO> results = resultService.getResultsByUserId(userId);
            UserDTO student = userService.getUserById(userId);
            
            performance.put("student", student);
            performance.put("totalExamsTaken", results.size());
            performance.put("examsResults", results);
            
            if (!results.isEmpty()) {
                Double avgPercentage = results.stream()
                        .mapToDouble(ResultDTO::getPercentage)
                        .average()
                        .orElse(0);
                performance.put("averagePercentage", avgPercentage);
            }
            
            return ResponseEntity.ok(performance);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
