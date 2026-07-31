package com.examhub.service;

import com.examhub.dto.ResultDTO;
import com.examhub.entity.*;
import com.examhub.repository.*;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ResultService {
    
    private final ResultRepository resultRepository;
    private final StudentAnswerRepository studentAnswerRepository;
    private final UserRepository userRepository;
    private final ExamRepository examRepository;
    private final QuestionRepository questionRepository;
    private final ModelMapper modelMapper;

    @Transactional
    public ResultDTO submitExam(Long userId, Long examId, List<StudentAnswer> answers) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() -> new RuntimeException("Exam not found"));
        
        // Create result
        Result result = Result.builder()
                .user(user)
                .exam(exam)
                .totalMarks(exam.getTotalMarks())
                .totalQuestions(exam.getTotalQuestions())
                .resultStatus(ResultStatus.SUBMITTED)
                .build();
        
        // Grade the exam
        double obtainedMarks = 0;
        int correctAnswers = 0;
        int wrongAnswers = 0;
        int attemptedQuestions = 0;
        
        for (StudentAnswer answer : answers) {
            if (answer.getIsAttempted()) {
                attemptedQuestions++;
                
                Question question = answer.getQuestion();
                
                if (answer.getSelectedAnswer().equals(question.getCorrectOption().toString())) {
                    answer.setIsCorrect(true);
                    answer.setObtainedMarks(question.getMarks());
                    obtainedMarks += question.getMarks();
                    correctAnswers++;
                } else {
                    answer.setIsCorrect(false);
                    if (exam.getNegativeMarking()) {
                        double deduction = question.getMarks() * (exam.getNegativeMarkingValue() / 100);
                        answer.setObtainedMarks(-deduction);
                        obtainedMarks -= deduction;
                    } else {
                        answer.setObtainedMarks(0.0);
                    }
                    wrongAnswers++;
                }
            }
            answer.setResult(result);
        }
        
        // Calculate percentage
        double percentage = (obtainedMarks / exam.getTotalMarks()) * 100;
        
        result.setObtainedMarks(obtainedMarks);
        result.setPercentage(percentage);
        result.setCorrectAnswers(correctAnswers);
        result.setWrongAnswers(wrongAnswers);
        result.setAttemptedQuestions(attemptedQuestions);
        result.setIsPassed(percentage >= (exam.getPassingMarks() / exam.getTotalMarks() * 100));
        result.setAnswers(answers);
        
        Result savedResult = resultRepository.save(result);
        studentAnswerRepository.saveAll(answers);
        
        // Update user statistics
        user.setTotalExamsTaken(user.getTotalExamsTaken() + 1);
        if (user.getAverageScore() == null) {
            user.setAverageScore(percentage);
        } else {
            user.setAverageScore((user.getAverageScore() + percentage) / 2);
        }
        userRepository.save(user);
        
        return convertToDTO(savedResult);
    }

    public ResultDTO getResultById(Long id) {
        Result result = resultRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Result not found"));
        return convertToDTO(result);
    }

    public List<ResultDTO> getResultsByUserId(Long userId) {
        return resultRepository.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ResultDTO> getResultsByExamId(Long examId) {
        return resultRepository.findByExamId(examId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ResultDTO> getPassedResultsByUserId(Long userId) {
        return resultRepository.findByUserIdAndIsPassed(userId, true).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public Double getAverageScoreForExam(Long examId) {
        return resultRepository.getAverageScoreForExam(examId);
    }

    public Long getPassedStudentsCountForExam(Long examId) {
        return resultRepository.countPassedStudents(examId);
    }

    private ResultDTO convertToDTO(Result result) {
        ResultDTO dto = modelMapper.map(result, ResultDTO.class);
        dto.setUserName(result.getUser().getFirstName() + " " + result.getUser().getLastName());
        dto.setExamTitle(result.getExam().getTitle());
        return dto;
    }
}
