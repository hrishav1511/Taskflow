package TaskFlow.service;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import TaskFlow.dto.request.CreateProjectRequest;
import TaskFlow.entity.Project;
import TaskFlow.entity.ProjectStatus;
import TaskFlow.entity.User;
import TaskFlow.repository.ProjectRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ProjectService {
    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Transactional
    public Project createProject(CreateProjectRequest request, User owner) {
        Project project = new Project();
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setStatus(request.getStatus() != null ? request.getStatus() : ProjectStatus.ACTIVE);
        project.setUser(owner);

        return projectRepository.save(project);
    }

    @Transactional(readOnly = true)
    public List<Project> getProjectsForUser(UUID userId) {
        return projectRepository.findByUser_Id(userId);
    }

    @Transactional
    public Project updateProject(UUID projectId, UUID ownerId, CreateProjectRequest request) {
        Project project = projectRepository.findByIdAndUser_Id(projectId, ownerId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));

        project.setName(request.getName());
        project.setDescription(request.getDescription());

        if (request.getStatus() != null) {
            project.setStatus(request.getStatus());
        }

        return projectRepository.save(project);
    }

    @Transactional 
    public void deleteProject(UUID projectID, UUID ownderID){
       Project project = projectRepository.findByIdAndUser_Id(projectID, ownderID)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));
                 projectRepository.delete(project);                
    }
}
