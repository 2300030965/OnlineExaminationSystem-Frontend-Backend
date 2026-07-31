package com.examhub.service;

import com.examhub.dto.ExamDTO;
import com.examhub.entity.Exam;
import com.examhub.entity.ExamStatus;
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
public class ExamService {
    
    private final ExamRepository examRepository;
    private final QuestionRepository questionRepository;
    private final ModelMapper modelMapper;

    public ExamDTO createExam(Exam exam) {
        exam.setStatus(ExamStatus.DRAFT);
        exam.setCreatedAt(LocalDateTime.now());
        Exam savedExam = examRepository.save(exam);
        return convertToDTO(savedExam);
    }

    public ExamDTO getExamById(Long id) {
        Exam exam = examRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Exam not found with id: " + id));
        return convertToDTO(exam);
    }

    public List<ExamDTO> getAllExams() {
        return examRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ExamDTO> getPublishedExams() {
        return examRepository.findByStatusOrderByCreatedAtDesc(ExamStatus.PUBLISHED).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ExamDTO> getActiveExams() {
        return examRepository.findActiveExams().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ExamDTO> getExamsByCreator(Long userId) {
        return examRepository.findByCreatedById(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public ExamDTO updateExam(Long id, ExamDTO examDTO) {
        Exam exam = examRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        
        exam.setTitle(examDTO.getTitle());
        exam.setDescription(examDTO.getDescription());
        exam.setTimeLimit(examDTO.getTimeLimit());
        exam.setTotalMarks(examDTO.getTotalMarks());
        exam.setPassingMarks(examDTO.getPassingMarks());
        exam.setTotalAttempts(examDTO.getTotalAttempts());
        exam.setShuffleQuestions(examDTO.getShuffleQuestions());
        exam.setShowAnswers(examDTO.getShowAnswers());
        exam.setNegativeMarking(examDTO.getNegativeMarking());
        exam.setNegativeMarkingValue(examDTO.getNegativeMarkingValue());
        exam.setUpdatedAt(LocalDateTime.now());
        
        Exam updatedExam = examRepository.save(exam);
        return convertToDTO(updatedExam);
    }

    @Transactional
    public void publishExam(Long id) {
        Exam exam = examRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        
        if (exam.getTotalQuestions() == 0) {
            throw new RuntimeException("Cannot publish exam without questions");
        }
        
        exam.setStatus(ExamStatus.PUBLISHED);
        exam.setUpdatedAt(LocalDateTime.now());
        examRepository.save(exam);
    }

    @Transactional
    public void archiveExam(Long id) {
        Exam exam = examRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        exam.setStatus(ExamStatus.ARCHIVED);
        exam.setUpdatedAt(LocalDateTime.now());
        examRepository.save(exam);
    }

    @Transactional
    public void deleteExam(Long id) {
        Exam exam = examRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        examRepository.delete(exam);
    }

    public List<ExamDTO> searchExams(String keyword) {
        return examRepository.searchByTitle(keyword).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private ExamDTO convertToDTO(Exam exam) {
        ExamDTO dto = modelMapper.map(exam, ExamDTO.class);
        dto.setCreatedByName(exam.getCreatedBy().getFirstName() + " " + exam.getCreatedBy().getLastName());
        dto.setTotalQuestions(questionRepository.countByExamId(exam.getId()));
        return dto;
    }
}
