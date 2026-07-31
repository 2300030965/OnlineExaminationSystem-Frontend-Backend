package com.examhub.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentAnswerDTO {
    private Long id;
    private Long resultId;
    private Long questionId;
    private String selectedAnswer;
    private Boolean isCorrect;
    private Double obtainedMarks;
    private Boolean isAttempted;
}
