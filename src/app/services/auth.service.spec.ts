import { of } from 'rxjs';
import { AuthService } from './auth.service';

function tokenExpiringIn(seconds: number): string {
  const header = btoa(JSON.stringify({ alg: 'HS512', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    sub: 'higor@mail.com',
    exp: Math.floor(Date.now() / 1000) + seconds
  }));
  return `${header}.${payload}.signature`;
}

describe('AuthService', () => {
  let http: { post: jest.Mock; get: jest.Mock };
  let service: AuthService;

  beforeEach(() => {
    localStorage.clear();
    http = { post: jest.fn().mockReturnValue(of({})), get: jest.fn().mockReturnValue(of({ id: 1, name: 'Higor', email: 'higor@mail.com', profiles: ['ADMIN'] })) };
    service = new AuthService(http as any);
  });

  it('posts credentials to the login endpoint and observes the full response', () => {
    const credentials = { email: 'higor@mail.com', password: '123' };

    service.authenticate(credentials);

    expect(http.post).toHaveBeenCalledWith(
      'http://localhost:8080/login',
      credentials,
      { observe: 'response', responseType: 'text' }
    );
  });

  it('stores the token after a successful login', () => {
    service.successfullLogin('Bearer abc');

    expect(localStorage.getItem('token')).toBe('Bearer abc');
  });

  it('is authenticated when the stored token has not expired', () => {
    localStorage.setItem('token', tokenExpiringIn(3600));

    expect(service.isAuthenticated()).toBe(true);
  });

  it('is not authenticated when the stored token has expired', () => {
    localStorage.setItem('token', tokenExpiringIn(-3600));

    expect(service.isAuthenticated()).toBe(false);
  });

  it('is not authenticated when there is no token', () => {
    expect(service.isAuthenticated()).toBe(false);
  });

  it('loads the authenticated person from the me endpoint', () => {
    let person: any;
    service.me().subscribe(result => person = result);

    expect(http.get).toHaveBeenCalledWith('http://localhost:8080/auth/me');
    expect(person.name).toBe('Higor');
    expect(service.isAdmin()).toBe(true);
  });

  it('posts the email to the forgot password endpoint', () => {
    service.forgotPassword('higor@mail.com');

    expect(http.post).toHaveBeenCalledWith(
      'http://localhost:8080/auth/forgot-password',
      { email: 'higor@mail.com' }
    );
  });

  it('clears the token on logout', () => {
    localStorage.setItem('token', tokenExpiringIn(3600));

    service.logout();

    expect(localStorage.getItem('token')).toBeNull();
  });
});
