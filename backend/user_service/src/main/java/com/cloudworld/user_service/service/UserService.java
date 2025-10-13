package com.cloudworld.user_service.service;

import com.cloudworld.user_service.exception.InvalidCredentialsException;
import com.cloudworld.user_service.exception.UserAlreadyExistsException;
import com.cloudworld.user_service.exception.UserNotFoundException;
import com.cloudworld.user_service.model.User;
import com.cloudworld.user_service.dto.LoginResponse;
import com.cloudworld.user_service.repository.UserRepository;
import com.cloudworld.user_service.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private JwtUtil jwtUtil;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public String register(User user) {
        // Check if email already exists
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new UserAlreadyExistsException("Email is already taken");
        }

        user.setRawPassword(user.getPassword()); // optional, for testing
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("USER");
        userRepository.save(user);
        return "User registered successfully!";
    }

    public LoginResponse login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("User not found. Please register first."));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(email);
        return new LoginResponse("Login successful", token);
    }

    public User getProfile(String token) {
        String email = jwtUtil.extractEmail(token.replace("Bearer ", ""));
        return userRepository.findByEmail(email).orElseThrow();
    }
}
