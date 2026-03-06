package com.event.ticketing.service.impl;

import com.event.ticketing.service.UserService;
import com.event.ticketing.dto.request.UserRequestDto;
import com.event.ticketing.dto.request.LoginRequestDto;
import com.event.ticketing.dto.response.UserResponseDto;
import com.event.ticketing.mapper.UserMapper;
import com.event.ticketing.model.User;
import com.event.ticketing.model.base.enums.Role;
import com.event.ticketing.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImplementation implements UserService {
    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Override
    public UserResponseDto registerUser(UserRequestDto userRequestDto) {
        if (userRepository.existsByEmail(userRequestDto.getEmail())) {
            throw new RuntimeException("E-Mail already exists: " + userRequestDto.getEmail());
        }

        User user = User.builder()
                .firstName(userRequestDto.getFirstName())
                .lastName(userRequestDto.getLastName())
                .email(userRequestDto.getEmail())
                .password(userRequestDto.getPassword()) // Note: Should be encoded in a real app
                .role(userRequestDto.getRole() != null ? userRequestDto.getRole() : Role.ATTENDEE)
                .build();

        User savedUser = userRepository.save(user);
        return userMapper.toUserResponseDto(savedUser);
    }

    @Override
    public UserResponseDto login(LoginRequestDto loginRequestDto) {
        User user = userRepository.findByEmail(loginRequestDto.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found: " + loginRequestDto.getEmail()));

        if (!user.getPassword().equals(loginRequestDto.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return userMapper.toUserResponseDto(user);
    }
}
