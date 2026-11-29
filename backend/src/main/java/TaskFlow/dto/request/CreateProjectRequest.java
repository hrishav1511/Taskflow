package TaskFlow.dto.request;

import TaskFlow.entity.ProjectStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CreateProjectRequest {

    @NotBlank (message = "Project name is required")
    @Size(max=150 , min=3 , message = "Project name must be between 3 and 150 characters")
    private String name;

    @Size(max=500, message = "Project description cannot exceed 500 characters")
    private String description;

    private ProjectStatus status;

    public CreateProjectRequest(String name , String description , ProjectStatus status) {
        this.name = name;
        this.description = description;
        this.status = status;   

    }

    public String getName(){
        return name;
    }
     public void setName(String name){
        this.name = name;
     }

     public String getDescription(){
        return description;
     }
     public void setDescription(String description){
        this.description = description;
     }

     public ProjectStatus getStatus(){
        return status;
     }
     public void setStatus(ProjectStatus status){
        this.status = status;
     }

}
