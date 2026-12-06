import { Test, TestingModule } from '@nestjs/testing';
import { GadgetsController } from './gadgets.controller';
import { GadgetsService } from './gadgets.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

describe('GadgetsController', () => {
  let controller: GadgetsController;
  let mockService: any;

  beforeEach(async () => {
    // Сервіс замінено на mock з підставними відповідями
    mockService = {
      create: jest.fn().mockResolvedValue({ id: 'uuid-1', title: 'Смартфон' }),
      findAll: jest.fn().mockResolvedValue([{ id: 'uuid-1', title: 'Смартфон' }]),
      findOne: jest.fn().mockResolvedValue({ id: 'uuid-1', title: 'Смартфон' }),
      update: jest.fn().mockResolvedValue({ id: 'uuid-1', title: 'Новий' }),
      remove: jest.fn().mockResolvedValue({ message: 'Гаджет видалено' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [GadgetsController],
      providers: [{ provide: GadgetsService, useValue: mockService }],
    })
      // Гард у модульному тесті не перевіряємо - це робимо в E2E
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<GadgetsController>(GadgetsController);
  });

  it('повинен бути визначений', () => {
    expect(controller).toBeDefined();
  });

  it('create: повинен викликати service.create з переданим DTO', async () => {
    const dto = { title: 'Смартфон', price: 20000, ramGb: 8 };

    const result = await controller.create(dto);

    expect(mockService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 'uuid-1', title: 'Смартфон' });
  });

  it('findAll: повинен повернути список з сервісу', async () => {
    const result = await controller.findAll();

    expect(mockService.findAll).toHaveBeenCalledTimes(1);
    expect(result).toHaveLength(1);
  });

  it('findOne: повинен викликати service.findOne з id', async () => {
    const result = await controller.findOne('uuid-1');

    expect(mockService.findOne).toHaveBeenCalledWith('uuid-1');
    expect(result.id).toBe('uuid-1');
  });

  it('update: повинен викликати service.update з id та DTO', async () => {
    const result = await controller.update('uuid-1', { title: 'Новий' });

    expect(mockService.update).toHaveBeenCalledWith('uuid-1', { title: 'Новий' });
    expect(result.title).toBe('Новий');
  });

  it('remove: повинен викликати service.remove з id', async () => {
    const result = await controller.remove('uuid-1');

    expect(mockService.remove).toHaveBeenCalledWith('uuid-1');
    expect(result.message).toBeDefined();
  });
});
