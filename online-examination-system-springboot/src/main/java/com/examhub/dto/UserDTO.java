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
public class UserDTO {
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private String enrollmentNumber;
    private String role;
    private Boolean isActive;
    private String phoneNumber;
    private String address;
    private String city;
    private String state;
    private String country;
    private String profileImage;
    private Integer totalExamsTaken;
    private Double averageScore;
    private LocalDateTime createdAt;
    private LocalDateTime lastLoginAt;
}
