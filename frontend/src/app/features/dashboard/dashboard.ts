import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectAuthUser, selectAuthError, selectAuthState } from '../../core/auth/auth.selectors';
import {  profileLoadRequested } from '../../core/auth/auth.actions';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {

  private readonly store = inject(Store)
  private readonly router = inject(Router)


  user = this.store.selectSignal(selectAuthUser);
  error = this.store.selectSignal(selectAuthError);
  authState = this.store.selectSignal(selectAuthState);

  ngOnInit() {
    this.store.dispatch(profileLoadRequested());
  }
}
