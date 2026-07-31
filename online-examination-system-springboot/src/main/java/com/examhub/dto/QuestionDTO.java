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
public class QuestionDTO {
    private Long id;
    private Long examId;
    private String questionText;
    private String questionType;
    private String option1;
    private String option2;
    private String option3;
    private String option4;
    private Integer correctOption;
    private String explanation;
    private Double marks;
    private Integer questionNumber;
    private LocalDateTime createdAt;
}
