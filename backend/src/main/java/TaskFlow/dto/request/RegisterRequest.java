package TaskFlow.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class RegisterRequest {

    @NotBlank (message = "Full name is required")
    @Size (max = 100 , message = "Fullname cannot exceed 100 charecters")
    private String fullName;

    @NotBlank (message = "Email is required")
    @Email (message = "Enter a valid email")
    @Size (max=255, message = "Email cannot exceed 255 charecters")
    private String email;

    @NotBlank (message = "Password is required")
    @Size (min=8,max=72, message = "Password should be minimum 8 characters and maximum 72 characters")
    private String password;

    public String getFullName(){
        return fullName;
    }
    public void setFullName(String fullName){
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }


}
