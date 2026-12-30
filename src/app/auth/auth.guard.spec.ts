import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  let authService: { isAuthenticated: jest.Mock };
  let router: { navigate: jest.Mock };
  let guard: AuthGuard;

  beforeEach(() => {
    authService = { isAuthenticated: jest.fn() };
    router = { navigate: jest.fn() };
    guard = new AuthGuard(authService as any, router as any);
  });

  it('allows access when the user is authenticated', () => {
    authService.isAuthenticated.mockReturnValue(true);

    const result = guard.canActivate(null as any, null as any);

    expect(result).toBe(true);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('blocks access and redirects to login when the user is not authenticated', () => {
    authService.isAuthenticated.mockReturnValue(false);

    const result = guard.canActivate(null as any, { url: '/tickets' } as any);

    expect(result).toBe(false);
    expect(router.navigate).toHaveBeenCalledWith(['login'], { queryParams: { returnUrl: '/tickets' } });
  });
});
