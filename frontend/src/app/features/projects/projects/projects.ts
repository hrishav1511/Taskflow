import { Component, inject, OnInit, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { Project, ProjectService } from '../project-service';
import { ConfirmationDialogService } from '../../../core/confirmation/confirmation-dialog.service';
import {
  ProjectDialog,
  ProjectFormData,
} from '../project-dialog/project-dialog';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [MatDialogModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements OnInit {
  private readonly projectService = inject(ProjectService);
  private readonly dialog = inject(MatDialog);
  private readonly confirmation = inject(ConfirmationDialogService);

  projects = signal<Project[]>([]);
  loading = signal(false);
  error = signal('');

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.loading.set(true);
    this.error.set('');

    this.projectService
      .getProjects()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (projects) => {
          this.projects.set(projects);
        },
        error: (error) => {
          console.error('Failed to load projects:', error);
          this.error.set('Could not load projects. Please try again.');
        },
      });
  }

  openCreateDialog(data?: ProjectFormData): void {
    const dialogRef = this.dialog.open<
      ProjectDialog,
      ProjectFormData,
      ProjectFormData
    >(ProjectDialog, {
      panelClass: 'taskflow-dialog',
      width: '520px',
      maxWidth: 'calc(100vw - 24px)',
      data: data || null
    });

    dialogRef.afterClosed().subscribe((project) => {
      if (!project) return;
      data ? this.update(data.id, project) : this.add(project);

    });
  }


  add(data: ProjectFormData): void {
    this.projectService.createProject(data).subscribe({
      next: (createdProject) => {
        this.projects.update((projects) => [...projects, createdProject]);
      },
      error: (error) => {
        console.error('Failed to create project:', error);
        this.error.set('Could not create the project. Please try again.');
      },
    });
  }

  update(projectId: string | undefined, data: ProjectFormData): void {

    this.projectService.updateProject(projectId, data).subscribe({
      next: (updatedProject) => {
        this.projects.update((projects) =>
          projects.map((project) =>
            project.id === updatedProject.id ? updatedProject : project
          )
        );
      },
      error: (error) => {
        console.error('Failed to update project:', error);
        this.error.set('Could not update the project. Please try again.');
      }

    })
  }

  async delete(projectId: string, projectName: string): Promise<void> {
    const confirmed = await this.confirmation.confirm(
      `Are you sure you want to delete "${projectName}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    this.projectService.deleteProject(projectId).subscribe({
      next: () => {
        this.projects.update((projects) =>
          projects.filter((project) => project.id !== projectId)
        );
      },
      error: (error) => {
        console.error('Failed to delete project:', error);
        this.error.set('Could not delete the project. Please try again.');
      }
    })
  }
}
