package TaskFlow.exception;

import java.time.OffsetDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import TaskFlow.dto.Response.ErrorResponse;

import org.springframework.web.bind.MethodArgumentNotValidException;

@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(EmailAlreadyExistsException.class)
    public ResponseEntity<ErrorResponse> handleEmailAlreadyExists(EmailAlreadyExistsException exception) {
        ErrorResponse response = new ErrorResponse(HttpStatus.CONFLICT.value(), exception.getMessage(),
                OffsetDateTime.now());
        return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidateErrors(MethodArgumentNotValidException exception) {
        // String errorMessage = exception.getBindingResult().getFieldErrors().stream()
        String messageString = exception.getBindingResult().getFieldErrors().stream().map(error -> error.getDefaultMessage())
                .findFirst().orElse("Validation failed");
        ErrorResponse errorMessage = new ErrorResponse(HttpStatus.BAD_REQUEST.value(), messageString, OffsetDateTime.now());

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorMessage);

    }

    @ExceptionHandler (InvalidCredentialsException.class)
    public ResponseEntity<ErrorResponse> handleInvalidCredentials(InvalidCredentialsException exception){
        String messageString = exception.getMessage();
        ErrorResponse invalidCredentialsErrorResponse = new ErrorResponse(HttpStatus.UNAUTHORIZED.value(), messageString, OffsetDateTime.now());

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(invalidCredentialsErrorResponse);
    }

}
