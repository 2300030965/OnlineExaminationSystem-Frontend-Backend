package com.examhub.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "results")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Result {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "exam_id", nullable = false)
    private Exam exam;

    @Column(nullable = false)
    private Double obtainedMarks = 0.0;

    @Column(nullable = false)
    private Double totalMarks;

    @Column(nullable = false)
    private Double percentage;

    @Column(nullable = false)
    private Integer totalQuestions;

    @Column(nullable = false)
    private Integer correctAnswers = 0;

    @Column(nullable = false)
    private Integer wrongAnswers = 0;

    @Column(nullable = false)
    private Integer attemptedQuestions = 0;

    @Column(nullable = false)
    private Integer timeSpent; // in seconds

    @Enumerated(EnumType.STRING)
    private ResultStatus resultStatus;

    @Column(nullable = false)
    private Boolean isPassed;

    @OneToMany(mappedBy = "result", cascade = CascadeType.ALL)
    private List<StudentAnswer> answers = new ArrayList<>();

    @Column(nullable = false, updatable = false)
    private LocalDateTime startedAt;

    @Column(nullable = false)
    private LocalDateTime submittedAt = LocalDateTime.now();

    @PrePersist
    public void prePersist() {
        this.startedAt = LocalDateTime.now();
        this.submittedAt = LocalDateTime.now();
    }
}
