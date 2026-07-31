package com.examhub.repository;

import com.examhub.entity.StudentAnswer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentAnswerRepository extends JpaRepository<StudentAnswer, Long> {
    List<StudentAnswer> findByResultId(Long resultId);
    List<StudentAnswer> findByQuestionId(Long questionId);
}
