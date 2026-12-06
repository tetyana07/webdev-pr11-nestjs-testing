import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';

// Допоміжна функція: створює фейковий ExecutionContext із заданими заголовками
function createContext(headers: Record<string, string>): ExecutionContext {
  return {
    switchToHttp: () => ({ getRequest: () => ({ headers }) }),
  } as unknown as ExecutionContext;
}

describe('JwtAuthGuard', () => {
  const mockJwt: any = { verifyAsync: jest.fn() };
  let guard: JwtAuthGuard;

  beforeEach(() => {
    mockJwt.verifyAsync.mockReset();
    guard = new JwtAuthGuard(mockJwt);
  });

  it('повинен пропустити запит з валідним токеном', async () => {
    mockJwt.verifyAsync.mockResolvedValue({ sub: 'admin' });

    const result = await guard.canActivate(
      createContext({ authorization: 'Bearer good-token' }),
    );

    expect(result).toBe(true);
  });

  it('повинен викинути 401, якщо заголовка немає', async () => {
    await expect(guard.canActivate(createContext({}))).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('повинен викинути 401, якщо токен недійсний', async () => {
    mockJwt.verifyAsync.mockRejectedValue(new Error('invalid'));

    await expect(
      guard.canActivate(createContext({ authorization: 'Bearer bad-token' })),
    ).rejects.toThrow(UnauthorizedException);
  });
});
