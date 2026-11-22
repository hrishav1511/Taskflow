package TaskFlow.dto.Response;

import java.time.OffsetDateTime;
import java.util.UUID;

public class UserProfileResponse {
    

    private final UUID id;
    private final String fullname;
    private final String email;
    private final OffsetDateTime createdAt;

    public UserProfileResponse(UUID id, String fullname , String email , OffsetDateTime createdAt){
        this.id =id;
        this.fullname = fullname;
        this.email = email;
        this.createdAt = createdAt;
    }

    public UUID getId(){
        return id;
    }

    public String getFullname(){
        return fullname;
    }

    public String getEmail(){
        return email;
    } 

    public OffsetDateTime getCreatedAt(){
        return createdAt;
    }
    
}
