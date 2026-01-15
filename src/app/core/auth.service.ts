import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface AuthResponse {
  token: string;
  expiresAt: string;
  userId: string;
  fullName: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = `${environment.apiBaseUrl}/auth`;
  private userSubject = new BehaviorSubject<AuthResponse | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {
    const stored = localStorage.getItem('mma_auth');
    if (stored) {
      this.userSubject.next(JSON.parse(stored));
    }
  }

  register(body: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, body)
      .pipe(tap(res => this.setSession(res)));
  }

  login(body: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, body)
      .pipe(tap(res => this.setSession(res)));
  }

  logout(): void {
    localStorage.removeItem('mma_auth');
    this.userSubject.next(null);
  }

  private setSession(res: AuthResponse) {
    localStorage.setItem('mma_auth', JSON.stringify(res));
    this.userSubject.next(res);
  }

  get token(): string | null {
    return this.userSubject.value?.token ?? null;
  }

  get role(): string | null {
    return this.userSubject.value?.role ?? null;
  }

  get userId(): string | null {
    return this.userSubject.value?.userId ?? null;
  }

  get isLoggedIn(): boolean {
    return !!this.token;
  }
}
