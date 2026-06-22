import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthenticationService } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  public credentials: User = {
    email: '',
    name: '',
    password: ''
  };

  public message = '';

  constructor(
    private auth: AuthenticationService,
    private router: Router
  ) {}

  public onLoginSubmit(): void {
    this.auth.login(this.credentials)
      .then((authResp) => {
        console.log('AUTH RESPONSE:', authResp);
        this.auth.saveToken(authResp.token);
        this.router.navigate(['']);
      })
      .catch(() => {
        this.message = 'Login failed. Please check your email and password.';
      });
  }
}