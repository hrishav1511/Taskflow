package TaskFlow.service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service 
public class PasswordService {
    
    private final BCryptPasswordEncoder passwordEncoder;
    
    public PasswordService(){
        this.passwordEncoder = new BCryptPasswordEncoder();

    }

    public String hashpassword(String rawPassword){
        return passwordEncoder.encode(rawPassword);
    }

    public boolean verifypassword(String rawPassword,String hashedpassword){
        return passwordEncoder.matches(rawPassword, hashedpassword);
    }
}
