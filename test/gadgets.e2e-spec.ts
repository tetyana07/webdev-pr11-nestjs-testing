import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { setupSwagger } from '../src/swagger';

describe('GadgetsController (e2e)', () => {
  let app: INestApplication;
  let token: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    setupSwagger(app);
    await app.init();

    // Отримуємо JWT-токен для захищених маршрутів
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ username: 'admin', password: 'admin123' });
    token = res.body.access_token;
  });

  afterAll(async () => {
    await app.close();
  });

  const validGadget = {
    title: 'Ігровий ноутбук Pro',
    price: 45000,
    ramGb: 16,
  };

  it('/auth/login (POST) - повертає токен', () => {
    expect(token).toBeDefined();
  });

  it('/gadgets (POST) - створення сутності з валідними даними [201 Created]', async () => {
    const res = await request(app.getHttpServer())
      .post('/gadgets')
      .set('Authorization', `Bearer ${token}`)
      .send(validGadget)
      .expect(201);

    // Перевіряємо структуру відповіді
    expect(res.body).toMatchObject(validGadget);
    expect(res.body.id).toBeDefined();
  });

  it('/gadgets (POST) - відхилення від\'ємної ціни [400 Bad Request]', async () => {
    const res = await request(app.getHttpServer())
      .post('/gadgets')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Телефон', price: -10, ramGb: 8 })
      .expect(400);

    // Масив валідаційних повідомлень
    expect(Array.isArray(res.body.message)).toBe(true);
    expect(res.body.message.length).toBeGreaterThan(0);
  });

  it('/gadgets (POST) - відхилення порожньої назви [400 Bad Request]', () => {
    return request(app.getHttpServer())
      .post('/gadgets')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: '', price: 100, ramGb: 8 })
      .expect(400);
  });

  it('/gadgets (POST) - відхилення некоректного обсягу RAM [400 Bad Request]', () => {
    return request(app.getHttpServer())
      .post('/gadgets')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Телефон', price: 100, ramGb: 5 })
      .expect(400);
  });

  it('/gadgets (POST) - заборона доступу без токена [401 Unauthorized]', () => {
    return request(app.getHttpServer())
      .post('/gadgets')
      .send(validGadget)
      .expect(401);
  });

  it('/gadgets/:id (DELETE) - заборона видалення без токена [401 Unauthorized]', () => {
    return request(app.getHttpServer())
      .delete('/gadgets/3f1c2a9e-6b1d-4c53-9a4e-0d6a8c1b7e11')
      .expect(401);
  });

  it('/gadgets (GET) - публічний список гаджетів [200 OK]', async () => {
    const res = await request(app.getHttpServer()).get('/gadgets').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('/gadgets/:id (GET) - неіснуючий гаджет [404 Not Found]', () => {
    return request(app.getHttpServer())
      .get('/gadgets/3f1c2a9e-6b1d-4c53-9a4e-0d6a8c1b7e11')
      .expect(404);
  });

  it('/gadgets/:id (GET) - ідентифікатор не UUID [400 Bad Request]', () => {
    return request(app.getHttpServer()).get('/gadgets/abc').expect(400);
  });

  it('/api/docs-json (GET) - експорт специфікації OpenAPI', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/docs-json')
      .expect(200);

    expect(res.body.openapi).toBeDefined();
    expect(res.body.paths['/gadgets']).toBeDefined();
  });
});
