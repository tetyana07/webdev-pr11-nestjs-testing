import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { GadgetsService } from './gadgets.service';
import { GadgetEntity } from './entities/gadget.entity';

describe('GadgetsService', () => {
  let service: GadgetsService;
  let mockRepo: any;

  beforeEach(async () => {
    // Підміняємо реальний репозиторій TypeORM на mock-об'єкт
    mockRepo = {
      create: jest.fn().mockImplementation((dto) => dto),
      save: jest
        .fn()
        .mockImplementation((item) => Promise.resolve({ id: 'uuid-1', ...item })),
      find: jest.fn(),
      findOneBy: jest.fn(),
      remove: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GadgetsService,
        {
          provide: getRepositoryToken(GadgetEntity), // DI-токен репозиторію
          useValue: mockRepo, // підміна на mock
        },
      ],
    }).compile();

    service = module.get<GadgetsService>(GadgetsService);
  });

  it('повинен бути визначений', () => {
    expect(service).toBeDefined();
  });

  it('повинен успішно створити новий гаджет', async () => {
    // Arrange
    const dto = { title: 'Смартфон', price: 20000, ramGb: 8 };

    // Act
    const result = await service.create(dto);

    // Assert
    expect(result).toEqual({ id: 'uuid-1', ...dto });
    expect(mockRepo.create).toHaveBeenCalledWith(dto);
    expect(mockRepo.save).toHaveBeenCalledTimes(1);
  });

  it('повинен повернути список усіх гаджетів', async () => {
    const list = [{ id: '1', title: 'Планшет', price: 9000, ramGb: 4 }];
    mockRepo.find.mockResolvedValue(list);

    const result = await service.findAll();

    expect(result).toEqual(list);
    expect(mockRepo.find).toHaveBeenCalledTimes(1);
  });

  it('повинен повернути гаджет за коректним ID', async () => {
    const gadget = { id: 'uuid-1', title: 'Планшет', price: 9000, ramGb: 4 };
    mockRepo.findOneBy.mockResolvedValue(gadget);

    const result = await service.findOne('uuid-1');

    expect(result).toEqual(gadget);
    expect(mockRepo.findOneBy).toHaveBeenCalledWith({ id: 'uuid-1' });
  });

  it('повинен викидати NotFoundException, якщо гаджет не знайдено', async () => {
    mockRepo.findOneBy.mockResolvedValue(null);

    await expect(service.findOne('non-existent-id')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('повинен оновити існуючий гаджет', async () => {
    mockRepo.findOneBy.mockResolvedValue({
      id: 'uuid-1',
      title: 'Старий',
      price: 100,
      ramGb: 4,
    });

    const result = await service.update('uuid-1', { price: 150 });

    expect(result.price).toBe(150);
    expect(result.title).toBe('Старий');
    expect(mockRepo.save).toHaveBeenCalledTimes(1);
  });

  it('повинен викидати NotFoundException при оновленні неіснуючого гаджета', async () => {
    mockRepo.findOneBy.mockResolvedValue(null);

    await expect(service.update('no-id', { price: 1 })).rejects.toThrow(
      NotFoundException,
    );
    expect(mockRepo.save).not.toHaveBeenCalled();
  });

  it('повинен видалити гаджет', async () => {
    const gadget = { id: 'uuid-1', title: 'Планшет', price: 9000, ramGb: 4 };
    mockRepo.findOneBy.mockResolvedValue(gadget);

    const result = await service.remove('uuid-1');

    expect(mockRepo.remove).toHaveBeenCalledWith(gadget);
    expect(result.message).toContain('uuid-1');
  });

  it('повинен викидати NotFoundException при видаленні неіснуючого гаджета', async () => {
    mockRepo.findOneBy.mockResolvedValue(null);

    await expect(service.remove('no-id')).rejects.toThrow(NotFoundException);
    expect(mockRepo.remove).not.toHaveBeenCalled();
  });
});
