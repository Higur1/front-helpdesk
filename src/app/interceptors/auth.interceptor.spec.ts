import { HttpHeaders, HttpRequest } from '@angular/common/http';
import { of } from 'rxjs';
import { AuthInterceptor } from './auth.interceptor';

describe('AuthInterceptor', () => {
  let interceptor: AuthInterceptor;
  let next: { handle: jest.Mock };

  beforeEach(() => {
    localStorage.clear();
    interceptor = new AuthInterceptor();
    next = { handle: jest.fn().mockReturnValue(of(null)) };
  });

  it('adds the bearer token to the request when a token is stored', () => {
    localStorage.setItem('token', 'abc123');
    const request = new HttpRequest('GET', 'http://localhost:8080/customers');

    interceptor.intercept(request, next as any);

    const handled = next.handle.mock.calls[0][0] as HttpRequest<any>;
    expect(handled.headers.get('Authorization')).toBe('Bearer abc123');
  });

  it('keeps the original request when there is no token', () => {
    const request = new HttpRequest('GET', 'http://localhost:8080/customers', {
      headers: new HttpHeaders()
    });

    interceptor.intercept(request, next as any);

    const handled = next.handle.mock.calls[0][0] as HttpRequest<any>;
    expect(handled).toBe(request);
    expect(handled.headers.has('Authorization')).toBe(false);
  });

  it('does not change the original request when adding the token', () => {
    localStorage.setItem('token', 'abc123');
    const request = new HttpRequest('GET', 'http://localhost:8080/customers');

    interceptor.intercept(request, next as any);

    expect(request.headers.has('Authorization')).toBe(false);
  });
});
