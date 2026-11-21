package TaskFlow.dto.Response;

import java.util.UUID;

public class LoginResponse {

    private UUID id;
    private String fullName;
    private String email;
    private String accessToken;

    public LoginResponse(UUID id, String fullName, String email, String accessToken){
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.accessToken = accessToken;
    }

    public UUID getId(){
        return id;
    }

    public String getFullName(){
        return fullName;
    }

    public String getEmail(){
        return email;
    }

    public String getAccessToken(){
        return accessToken;
    }
}