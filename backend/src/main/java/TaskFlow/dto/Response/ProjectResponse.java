package TaskFlow.dto.Response;

import java.util.UUID;

import TaskFlow.entity.ProjectStatus;

public class ProjectResponse {
    
    public final UUID id;
    public final String name;
    public final String description;
    public final ProjectStatus status;

    public ProjectResponse(UUID id, String name, String description, ProjectStatus status){
        this.id = id;
        this.name = name;
        this.description = description;
        this.status = status;
    }

    public UUID getId(){
        return id;
    }       
    public String getName(){
        return name;
    }
    public String getDescription(){
        return description;
    }
    public ProjectStatus getStatus(){
        return status;
    }
}
