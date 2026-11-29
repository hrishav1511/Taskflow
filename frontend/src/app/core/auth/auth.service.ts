import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthUser } from './auth.actions';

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
  private readonly apiUrl =
    'https://taskflow-backend-0ith.onrender.com/api/v1/auth';

  login(credentials:LoginRequest):Observable<LoginResponse>{
    return this.http.post<LoginResponse>(this.apiUrl+'/login',credentials)
  }

  getCurrentUser():Observable<UserProfileResponse>{
    return this.http.get<UserProfileResponse>(this.apiUrl+'/me')
  }

}
