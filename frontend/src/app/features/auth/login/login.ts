import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';
import { Store } from '@ngrx/store';
import { loginFailed, loginStarted, loginSucceeded } from '../../../core/auth/auth.actions';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private readonly fb = inject(FormBuilder)
  private readonly authService = inject(AuthService)
  private readonly store = inject(Store)

  readonly submitting = signal(false)

  readonly loginForm = this.fb.nonNullable.group({
    email:['',[Validators.required,Validators.email,Validators.maxLength(255)]],
    password:['', [Validators.required,Validators.minLength(10),Validators.maxLength(72)]]
  })

  onSubmit(): void {
  if (this.loginForm.invalid && this.submitting()) {
    this.loginForm.markAllAsTouched();
    return;
  }

  this.submitting.set(true)
  this.store.dispatch(loginStarted(this.loginForm.getRawValue()));


  this.authService.login(this.loginForm.getRawValue()).subscribe({
    next:(response:any)=>{
      this.store.dispatch(loginSucceeded({
        user:{
          id:response.id,
          fullName:response.fullName,
          email:response.email
        },
        accessToken:response.accessToken
      }))
    },
    error:(error:Error)=>{
      this.store.dispatch(loginFailed({
        error: error.message ?? 'Login failed please try again after some time'
      }))
    }
  })



}


}
