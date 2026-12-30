import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
  HTTP_INTERCEPTORS
} from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private router?: Router) { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('token');
    const outgoing = token
      ? request.clone({headers: request.headers.set('Authorization', `Bearer ${token}`)})
      : request;

    return next.handle(outgoing).pipe(
      catchError((error: HttpErrorResponse) => {
        const publicAuth = request.url.includes('/login') || request.url.includes('/auth/');
        if (error.status === 401 && !publicAuth) {
          localStorage.removeItem('token');
          if (this.router) {
            this.router.navigate(['login'], { queryParams: { returnUrl: this.router.url } });
          }
        }
        return throwError(error);
      })
    );
  }
}

export const AuthInterceptorProvider = [
  {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  }
]
