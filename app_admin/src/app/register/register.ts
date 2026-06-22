

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthenticationService } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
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

  public onRegisterSubmit(): void {
    this.auth.register(this.credentials)
      .then((authResp) => {
        console.log('AUTH RESPONSE:', authResp);
        this.auth.saveToken(authResp.token);
        this.router.navigate(['']);
      })
      .catch(() => {
        this.message = 'Registration failed. Please try a different email.';
      });
  }
}