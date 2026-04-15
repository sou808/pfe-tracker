import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface User {
  id: number;
  name: string;
  emailContact: string;
  role: string;
  companyName?: { name: string; sector: string; };
}

@Injectable({ providedIn: 'root' })
export class UserService {

private readonly USERS = 'http://localhost:9091/api/users';
private readonly AUTH  = 'http://localhost:9091/api/auth';

  constructor(private http: HttpClient) {}

getAll(): Observable<User[]> {
  console.log("CALL /api/users");

  return this.http.get<User[]>(this.USERS).pipe(
    tap(res => console.log("RESPONSE:", res))
  );
}

  create(payload: {
    name: string;
    email: string;
    password: string;
    companyName: string;
    
  }): Observable<any> {
    return this.http.post(`${this.AUTH}/register`, payload);
  }

  update(id: number, data: any): Observable<User> {
    return this.http.put<User>(`${this.USERS}/${id}`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.USERS}/${id}`, { responseType: 'text' });
  }
}