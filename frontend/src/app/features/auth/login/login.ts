import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { loginStarted  } from '../../../core/auth/auth.actions';
import { selectAuthError, selectAuthLoading } from '../../../core/auth/auth.selectors';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private readonly fb = inject(FormBuilder)
  private readonly store = inject(Store)

  readonly submitting = signal(false)

  loading = this.store.selectSignal(selectAuthLoading)
  error = this.store.selectSignal(selectAuthError)

  readonly loginForm = this.fb.nonNullable.group({
    email:['',[Validators.required,Validators.email,Validators.maxLength(255)]],
    password:['', [Validators.required,Validators.minLength(10),Validators.maxLength(72)]]
  })

  onSubmit(): void {
  if (this.loginForm.invalid || this.loading()) {
    this.loginForm.markAllAsTouched();
    return;
  }

  this.submitting.set(true)
  this.store.dispatch(loginStarted(this.loginForm.getRawValue()));




}


}
