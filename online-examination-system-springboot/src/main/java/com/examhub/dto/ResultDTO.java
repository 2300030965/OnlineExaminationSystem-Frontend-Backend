package com.examhub.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResultDTO {
    private Long id;
    private Long userId;
    private String userName;
    private Long examId;
    private String examTitle;
    private Double obtainedMarks;
    private Double totalMarks;
    private Double percentage;
    private Integer totalQuestions;
    private Integer correctAnswers;
    private Integer wrongAnswers;
    private Integer attemptedQuestions;
    private Integer timeSpent;
    private String resultStatus;
    private Boolean isPassed;
    private LocalDateTime startedAt;
    private LocalDateTime submittedAt;
}
