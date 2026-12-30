import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_CONFIG } from '../config/api.config';
import { Credentials } from '../models/credentials';
import { JwtHelperService } from '@auth0/angular-jwt';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthenticatedPerson } from '../models/authenticated-person';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  jwtService: JwtHelperService = new JwtHelperService();
  private currentPersonSubject = new BehaviorSubject<AuthenticatedPerson | null>(null);
  currentPerson$ = this.currentPersonSubject.asObservable();

  constructor(private http: HttpClient) { }

  authenticate(credential: Credentials) {
    return this.http.post(`${API_CONFIG.baseUrl}/login`, credential, {
      observe: 'response',
      responseType: 'text'
    })
  }

  successfullLogin(authToken: string){
    localStorage.setItem('token', authToken);
  }

  isAuthenticated(){
    let token = localStorage.getItem('token');
    if(token != null){
      return !this.jwtService.isTokenExpired(token)
    }
    return false;
  }

  logout() {
    localStorage.removeItem('token');
    this.currentPersonSubject.next(null);
  }

  me(): Observable<AuthenticatedPerson> {
    return this.http.get<AuthenticatedPerson>(`${API_CONFIG.baseUrl}/auth/me`)
      .pipe(tap(person => this.currentPersonSubject.next(person)));
  }

  currentPerson(): AuthenticatedPerson | null {
    return this.currentPersonSubject.value;
  }

  hasProfile(profile: string): boolean {
    const person = this.currentPersonSubject.value;
    return !!person && person.profiles.includes(profile);
  }

  isAdmin(): boolean {
    return this.hasProfile('ADMIN');
  }

  isStaff(): boolean {
    return this.hasProfile('ADMIN') || this.hasProfile('TECHNICIAN');
  }

  forgotPassword(email: string): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.baseUrl}/auth/forgot-password`, { email });
  }

  resetPassword(token: string, password: string): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.baseUrl}/auth/reset-password`, { token, password });
  }

  acceptInvite(payload: any): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.baseUrl}/auth/accept-invite`, payload);
  }

  confirmEmailChange(token: string): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.baseUrl}/auth/confirm-email-change`, { token });
  }
}
