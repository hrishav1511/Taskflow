package TaskFlow.dto.Response;

import java.time.OffsetDateTime;

public class ErrorResponse {
    private int status;
    private String message;
    private OffsetDateTime timestamp;

    public ErrorResponse(int status, String message, OffsetDateTime timestamp) {
        this.status = status;
        this.message = message;
        this.timestamp = timestamp;
    }

    public int getStatus() {
        return status;
    }

    public String getMessage() {
        return message;
    }

    public OffsetDateTime getTimestamp() {
        return timestamp;
    }
}
