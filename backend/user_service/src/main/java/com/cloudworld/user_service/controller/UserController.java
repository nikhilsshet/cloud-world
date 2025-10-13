package com.cloudworld.user_service.controller;

import com.cloudworld.user_service.model.User;
import com.cloudworld.user_service.service.UserService;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.cloudworld.user_service.dto.LoginResponse;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public Map<String, String> register(@RequestBody User user) {
        String message = userService.register(user);
        return Map.of("message", message);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String password = request.get("password");
        return userService.login(email, password);
    }

    @GetMapping("/profile")
    public User profile(@RequestHeader("Authorization") String token) {
        return userService.getProfile(token);
    }
}
