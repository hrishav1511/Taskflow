import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { API_ENDPOINTS } from '../API/ApiLists';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  id: string;
  fullName: string;
  email: string;
  accessToken: string;
}

export interface UserProfileResponse {
  id: string;
  fullname: string;
  email: string;
}




@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly http = inject(HttpClient)

  login(credentials:LoginRequest):Observable<LoginResponse>{
    return this.http.post<LoginResponse>(environment.ApiUrl+API_ENDPOINTS.auth.login,credentials)
  }

  getCurrentUser():Observable<UserProfileResponse>{
    return this.http.get<UserProfileResponse>(environment.ApiUrl+API_ENDPOINTS.auth.profile)
  }

}
