package com.examhub.service;

import com.examhub.dto.QuestionDTO;
import com.examhub.entity.Exam;
import com.examhub.entity.Question;
import com.examhub.repository.ExamRepository;
import com.examhub.repository.QuestionRepository;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuestionService {
    
    private final QuestionRepository questionRepository;
    private final ExamRepository examRepository;
    private final ModelMapper modelMapper;

    @Transactional
    public QuestionDTO addQuestion(QuestionDTO questionDTO) {
        Exam exam = examRepository.findById(questionDTO.getExamId())
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        
        Question question = modelMapper.map(questionDTO, Question.class);
        question.setExam(exam);
        question.setCreatedAt(LocalDateTime.now());
        
        Question savedQuestion = questionRepository.save(question);
        
        // Update exam question count
        exam.setTotalQuestions(questionRepository.countByExamId(exam.getId()));
        examRepository.save(exam);
        
        return modelMapper.map(savedQuestion, QuestionDTO.class);
    }

    public QuestionDTO getQuestionById(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found"));
        return modelMapper.map(question, QuestionDTO.class);
    }

    public List<QuestionDTO> getQuestionsByExamId(Long examId) {
        return questionRepository.findByExamIdOrderByQuestionNumber(examId).stream()
                .map(question -> modelMapper.map(question, QuestionDTO.class))
                .collect(Collectors.toList());
    }

    @Transactional
    public QuestionDTO updateQuestion(Long id, QuestionDTO questionDTO) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found"));
        
        question.setQuestionText(questionDTO.getQuestionText());
        question.setOption1(questionDTO.getOption1());
        question.setOption2(questionDTO.getOption2());
        question.setOption3(questionDTO.getOption3());
        question.setOption4(questionDTO.getOption4());
        question.setCorrectOption(questionDTO.getCorrectOption());
        question.setExplanation(questionDTO.getExplanation());
        question.setMarks(questionDTO.getMarks());
        question.setQuestionNumber(questionDTO.getQuestionNumber());
        question.setUpdatedAt(LocalDateTime.now());
        
        Question updatedQuestion = questionRepository.save(question);
        return modelMapper.map(updatedQuestion, QuestionDTO.class);
    }

    @Transactional
    public void deleteQuestion(Long id) {
        Question question = questionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Question not found"));
        
        Long examId = question.getExam().getId();
        questionRepository.delete(question);
        
        // Update exam question count
        Exam exam = examRepository.findById(examId).orElse(null);
        if (exam != null) {
            exam.setTotalQuestions(questionRepository.countByExamId(examId));
            examRepository.save(exam);
        }
    }

    public Integer getQuestionCountByExamId(Long examId) {
        return questionRepository.countByExamId(examId);
    }
}
