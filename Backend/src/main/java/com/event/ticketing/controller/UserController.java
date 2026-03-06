package com.event.ticketing.controller;

import com.event.ticketing.dto.request.UserRequestDto;
import com.event.ticketing.dto.request.LoginRequestDto;
import com.event.ticketing.dto.response.UserResponseDto;
import com.event.ticketing.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserResponseDto> registerUser(@RequestBody UserRequestDto userRequestDto) {
        UserResponseDto userResponseDto = userService.registerUser(userRequestDto);
        return new ResponseEntity<>(userResponseDto, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponseDto> login(@RequestBody LoginRequestDto loginRequestDto) {
        UserResponseDto userResponseDto = userService.login(loginRequestDto);
        return ResponseEntity.ok(userResponseDto);
    }
}