package TaskFlow.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import TaskFlow.dto.Response.ProjectResponse;
import TaskFlow.dto.request.CreateProjectRequest;
import TaskFlow.entity.User;
import TaskFlow.service.ProjectService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import jakarta.validation.Valid;

import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import TaskFlow.entity.Project;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @PostMapping("/create")
    public ResponseEntity<ProjectResponse> postMethodName(@RequestBody @Valid CreateProjectRequest entity,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Project project = projectService.createProject(entity, user);
        ProjectResponse response = new ProjectResponse(project.getId(), project.getName(), project.getDescription(),
                project.getStatus());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/list")
    public ResponseEntity<List<ProjectResponse>> getMethodName(Authentication authentication) {

        User owner = (User) authentication.getPrincipal();

        List<ProjectResponse> response = projectService.getProjectsForUser(owner.getId())
                .stream()
                .map(project -> new ProjectResponse(project.getId(), project.getName(), project.getDescription(),
                        project.getStatus()))
                .toList();

        return ResponseEntity.ok(response);

    }

    @PutMapping("/{id}")
    public ProjectResponse putMethodName(@PathVariable String id, @RequestBody CreateProjectRequest entity,
            Authentication authentication) {

        User owner = (User) authentication.getPrincipal();
        Project updatedProject = projectService.updateProject(UUID.fromString(id), owner.getId(), entity);
        return new ProjectResponse(updatedProject.getId(), updatedProject.getName(), updatedProject.getDescription(),
                updatedProject.getStatus());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteProject(@PathVariable String id, Authentication authentication) {
        User owner = (User) authentication.getPrincipal();
        projectService.deleteProject(UUID.fromString(id), owner.getId());
        return ResponseEntity.ok(
                Map.of("message", "Project  has been deleted successfully.")
        );
    }
}
