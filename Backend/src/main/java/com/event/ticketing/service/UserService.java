package com.event.ticketing.service;

import org.springframework.stereotype.Service;

import com.event.ticketing.dto.request.UserRequestDto;
import com.event.ticketing.dto.response.UserResponseDto;

@Service
public interface UserService {
    UserResponseDto registerUser(UserRequestDto userRequestDto);    
}
