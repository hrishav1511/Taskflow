package TaskFlow.dto.Response;

import java.time.OffsetDateTime;
import java.util.UUID;
import com.fasterxml.jackson.annotation.JsonProperty;

public class RegisterResponse {

    private final  UUID id;
    private final String fullName;
    private final String email;
    private final OffsetDateTime createdAt;

    public RegisterResponse(UUID id, String fullname, String email, OffsetDateTime createdAt) {
        this.id = id;
        this.fullName = fullname;
        this.email = email;
        this.createdAt = createdAt;
    }

    @JsonProperty("id")
    public UUID getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }

}
