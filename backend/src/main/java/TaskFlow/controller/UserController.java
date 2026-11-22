package TaskFlow.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import TaskFlow.dto.Response.LoginResponse;
import TaskFlow.dto.Response.RegisterResponse;
import TaskFlow.dto.Response.UserProfileResponse;
import TaskFlow.dto.request.LogInRequest;
import TaskFlow.dto.request.RegisterRequest;
import TaskFlow.entity.User;
import TaskFlow.service.UserService;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/v1/auth")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(@Valid @RequestBody RegisterRequest request) {
        RegisterResponse responseBody = userService.registerUser(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(responseBody);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> loginUser(@RequestBody LogInRequest request) {
        LoginResponse loginResponse = userService.loginUser(request);

        return ResponseEntity.ok(loginResponse);
    }

    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getCurrentUser(Authentication authentication) {
        User user = (User) authentication.getPrincipal();

        UserProfileResponse response = new UserProfileResponse(user.getId(), user.getFullName(), user.getEmail(), user.getCreatedAt());

        return ResponseEntity.status(HttpStatus.OK).body(response);
    }

}
