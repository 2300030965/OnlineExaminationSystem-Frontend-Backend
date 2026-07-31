package com.examhub.repository;

import com.examhub.entity.Result;
import com.examhub.entity.ResultStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ResultRepository extends JpaRepository<Result, Long> {
    Optional<Result> findByUserIdAndExamId(Long userId, Long examId);
    List<Result> findByUserId(Long userId);
    List<Result> findByExamId(Long examId);
    List<Result> findByUserIdAndIsPassed(Long userId, Boolean isPassed);
    
    @Query("SELECT r FROM Result r WHERE r.exam.id = :examId AND r.resultStatus = :status")
    List<Result> findByExamIdAndStatus(@Param("examId") Long examId, @Param("status") ResultStatus status);
    
    @Query("SELECT AVG(r.percentage) FROM Result r WHERE r.exam.id = :examId")
    Double getAverageScoreForExam(@Param("examId") Long examId);
    
    @Query("SELECT COUNT(r) FROM Result r WHERE r.exam.id = :examId AND r.isPassed = true")
    Long countPassedStudents(@Param("examId") Long examId);
}
