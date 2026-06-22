import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';

import { User } from '../models/user';
import { AuthResponse } from '../models/authresponse';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private apiBaseUrl = 'http://localhost:3000/api';
  private tokenKey = 'travlr-token';

  constructor(private http: HttpClient) {}

  public login(user: User): Promise<AuthResponse> {
    return lastValueFrom(
      this.http.post<AuthResponse>(`${this.apiBaseUrl}/login`, user)
    );
  }

  public register(user: User): Promise<AuthResponse> {
    return lastValueFrom(
      this.http.post<AuthResponse>(`${this.apiBaseUrl}/register`, user)
    );
  }

  public saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  public getToken(): string {
    return localStorage.getItem(this.tokenKey) || '';
  }

  public logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }

  public getCurrentUser(): User | null {
    if (!this.isLoggedIn()) {
      return null;
    }

    const token = this.getToken();
    const payload = JSON.parse(atob(token.split('.')[1]));

    return {
      email: payload.email,
      name: payload.name,
      password: ''
    };
  }
}