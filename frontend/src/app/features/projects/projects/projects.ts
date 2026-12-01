import { Component, inject, OnInit, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { Project, ProjectService } from '../project-service';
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

  openCreateDialog(): void {
    const dialogRef = this.dialog.open<
      ProjectDialog,
      void,
      ProjectFormData
    >(ProjectDialog, {
      panelClass: 'taskflow-dialog',
      width: '520px',
      maxWidth: 'calc(100vw - 24px)',
    });

    dialogRef.afterClosed().subscribe((project) => {
      if (!project) return;

      this.projectService.createProject(project).subscribe({
        next: (createdProject) => {
          this.projects.update((projects) => [...projects, createdProject]);
        },
        error: (error) => {
          console.error('Failed to create project:', error);
          this.error.set('Could not create the project. Please try again.');
        },
      });
    });
  }
}