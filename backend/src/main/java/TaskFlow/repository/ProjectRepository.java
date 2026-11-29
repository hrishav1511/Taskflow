package TaskFlow.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import TaskFlow.entity.Project;

public interface ProjectRepository extends JpaRepository<Project,UUID> {
    

    List<Project> findByUser_Id(UUID userId);

    Optional<Project> findByIdAndUser_Id(UUID projectId, UUID userId);

}
