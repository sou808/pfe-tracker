import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({ providedIn: 'root' })
export class TokenService {

  private readonly KEY = 'auth_token';

  save(token: string): void {
    localStorage.setItem(this.KEY, token);
  }

  get(): string | null {
    return localStorage.getItem(this.KEY);
  }

  remove(): void {
    localStorage.removeItem(this.KEY);
  }

  isLoggedIn(): boolean {
    return !!this.get();
  }

  decode(): any {
    const token = this.get();
    if (!token) return null;

    try {
      return jwtDecode(token);
    } catch (e) {
      return null;
    }
  }

getRole(): string {
  const token = this.get();
  if (!token) return '';

  const decoded: any = JSON.parse(atob(token.split('.')[1]));
  return decoded.roles?.[0] || '';
}

  getEmail(): string {
    return this.decode()?.sub || '';
  }
  
}