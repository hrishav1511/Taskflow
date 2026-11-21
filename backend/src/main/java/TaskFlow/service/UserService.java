package TaskFlow.service;

import java.util.Optional;

import TaskFlow.dto.request.LogInRequest;
import TaskFlow.dto.request.RegisterRequest;
import TaskFlow.dto.Response.LoginResponse;
import TaskFlow.dto.Response.RegisterResponse;
import org.springframework.transaction.annotation.Transactional;
import java.util.Locale;
import org.springframework.stereotype.Service;

import TaskFlow.entity.User;
import TaskFlow.exception.EmailAlreadyExistsException;
import TaskFlow.exception.InvalidCredentialsException;
import TaskFlow.repository.UserRepository;

@Service 
public class UserService {
    
    private final UserRepository userRepository;
    public final PasswordService passwordService;
    private final JWTService jwtService;

    public UserService(UserRepository userRepo, PasswordService passwordService, JWTService jwtService){
        this.userRepository = userRepo;
        this.passwordService = passwordService;
        this.jwtService = jwtService;
    }

    public Optional<User> findByEmail(String email){
        return userRepository.findByEmail(email);
    }

    @Transactional 
    public RegisterResponse registerUser(RegisterRequest request){
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);

        if(userRepository.findByEmail(email).isPresent()){
            throw new EmailAlreadyExistsException("Email is already registered");
        }

        User user = new User();

        user.setFullName(request.getFullName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordService.hashpassword(request.getPassword()));

        User saveduser = userRepository.save(user);

        return new RegisterResponse(saveduser.getId(), saveduser.getFullName(), saveduser.getEmail(), saveduser.getCreatedAt());
    }

    public LoginResponse loginUser(LogInRequest request){
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmail(email).orElseThrow( () -> new  InvalidCredentialsException("Invalid email or password"));
        if(!this.passwordService.verifypassword(request.getPassword(), user.getPasswordHash())){
            throw new InvalidCredentialsException("Invalid email or password");
        }

        String generatedToken = jwtService.generateToken(user.getId());
        return new LoginResponse(user.getId(), user.getFullName(), user.getEmail(), generatedToken);
    }

}
