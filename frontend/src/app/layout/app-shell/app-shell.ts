import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-app-shell',
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
})
export class AppShell {

  private readonly store = inject(Store)
  private readonly router = inject(Router)

  logout():void{
    this.store.dispatch({type:'[Auth] Logout Requested'});
    this.router.navigateByUrl('/login');
  }
}
