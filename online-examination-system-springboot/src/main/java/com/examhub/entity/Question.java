package com.examhub.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "questions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Question {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "exam_id", nullable = false)
    private Exam exam;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String questionText;

    @Enumerated(EnumType.STRING)
    private QuestionType questionType;

    @Column(columnDefinition = "LONGTEXT")
    private String option1;

    @Column(columnDefinition = "LONGTEXT")
    private String option2;

    @Column(columnDefinition = "LONGTEXT")
    private String option3;

    @Column(columnDefinition = "LONGTEXT")
    private String option4;

    @Column(nullable = false)
    private Integer correctOption; // 1, 2, 3, or 4

    @Column(columnDefinition = "TEXT")
    private String explanation;

    @Column(nullable = false)
    private Double marks;

    @Column(nullable = false)
    private Integer questionNumber;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}

enum QuestionType {
    MULTIPLE_CHOICE, TRUE_FALSE, SHORT_ANSWER, ESSAY
}
