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
public class ExamDTO {
    private Long id;
    private String title;
    private String description;
    private String difficulty;
    private Integer totalQuestions;
    private Integer timeLimit;
    private Double totalMarks;
    private Double passingMarks;
    private Integer totalAttempts;
    private String status;
    private LocalDateTime startDateTime;
    private LocalDateTime endDateTime;
    private Boolean shuffleQuestions;
    private Boolean showAnswers;
    private Boolean negativeMarking;
    private Double negativeMarkingValue;
    private Long createdById;
    private String createdByName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
