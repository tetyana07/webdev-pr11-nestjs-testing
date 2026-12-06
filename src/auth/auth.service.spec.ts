import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  const mockJwt = { signAsync: jest.fn().mockResolvedValue('test-token') };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService, { provide: JwtService, useValue: mockJwt }],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('повинен повернути токен при правильних даних', async () => {
    const result = await service.login({ username: 'admin', password: 'admin123' });

    expect(result).toEqual({ access_token: 'test-token' });
    expect(mockJwt.signAsync).toHaveBeenCalled();
  });

  it('повинен викидати UnauthorizedException при неправильному паролі', async () => {
    await expect(
      service.login({ username: 'admin', password: 'wrong' }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
