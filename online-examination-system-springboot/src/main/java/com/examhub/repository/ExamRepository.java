package com.examhub.repository;

import com.examhub.entity.Exam;
import com.examhub.entity.ExamStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ExamRepository extends JpaRepository<Exam, Long> {
    List<Exam> findByStatus(ExamStatus status);
    List<Exam> findByCreatedById(Long userId);
    
    @Query("SELECT e FROM Exam e WHERE e.status = 'PUBLISHED' AND e.startDateTime <= CURRENT_TIMESTAMP AND e.endDateTime >= CURRENT_TIMESTAMP")
    List<Exam> findActiveExams();
    
    @Query("SELECT e FROM Exam e WHERE e.startDateTime <= :now AND e.endDateTime >= :now")
    List<Exam> findExamsActiveAt(@Param("now") LocalDateTime now);
    
    @Query("SELECT e FROM Exam e WHERE LOWER(e.title) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Exam> searchByTitle(@Param("keyword") String keyword);
    
    List<Exam> findByStatusOrderByCreatedAtDesc(ExamStatus status);
}
