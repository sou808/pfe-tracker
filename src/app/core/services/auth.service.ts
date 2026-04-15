import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { AuthRequest, AuthResponse, RegisterRequest } from '../models/auth.model';
import { TokenService } from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {

private readonly API = 'http://localhost:9091/api/auth';

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
    private router: Router
  ) {}
login(request: AuthRequest): Observable<AuthResponse> {
  return this.http.post<AuthResponse>(`${this.API}/login`, request).pipe(
    tap(response => {

      console.log('TOKEN RAW:', response.token); // 👈 ICI

      this.tokenService.save(response.token);

      const decoded: any = JSON.parse(atob(response.token.split('.')[1]));
      const role = decoded.roles?.[0];

      console.log('ROLE DIRECT FROM RESPONSE:', role);

      if (role === 'ADMIN') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/dashboard']);
      }
    })
  );
}
  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API}/register`, request).pipe(
      tap(response => {
        this.tokenService.save(response.token);
        this.router.navigate(['/dashboard']);
      })
    );
  }

  logout(): void {
    this.tokenService.remove();
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.tokenService.isLoggedIn();
  }
}