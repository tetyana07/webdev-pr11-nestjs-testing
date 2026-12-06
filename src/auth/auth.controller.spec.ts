import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  const mockService = {
    login: jest.fn().mockResolvedValue({ access_token: 'test-token' }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: mockService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('login: повинен викликати authService.login і повернути токен', async () => {
    const dto = { username: 'admin', password: 'admin123' };

    const result = await controller.login(dto);

    expect(mockService.login).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ access_token: 'test-token' });
  });
});
