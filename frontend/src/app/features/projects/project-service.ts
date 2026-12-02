import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_ENDPOINTS } from '../../core/API/ApiLists';
import { environment } from '../../../environments/environment';


export interface Project {
  id: string;
  name: string;
  description: string;
  status?: string;
}

export interface ProjectRequest {
  name: string;
  description: string;
}
@Injectable({
  providedIn: 'root',
})
export class ProjectService {


  private readonly http = inject(HttpClient)


  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(environment.ApiUrl + API_ENDPOINTS.projects.list);
  }

  createProject(project:ProjectRequest): Observable<Project> {
    return this.http.post<Project>(environment.ApiUrl + API_ENDPOINTS.projects.create, project);
  }

  updateProject(projectId: string | undefined, project: ProjectRequest): Observable<Project> {
    if (!projectId) {
      return new Observable((observer) => {
        observer.error('Invalid project ID');
      });
    }
    return this.http.put<Project>(`${environment.ApiUrl + API_ENDPOINTS.projects.update}/${projectId}`, project);
  }

  deleteProject(projectId: string): Observable<void> {
    return this.http.delete<void>(`${environment.ApiUrl + API_ENDPOINTS.projects.delete}/${projectId}`);
  }

}
