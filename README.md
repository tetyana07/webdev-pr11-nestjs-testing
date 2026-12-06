# Практична робота №11. Автоматизоване тестування та документування API

**Варіант 1** — Гаджети та електроніка


Виконала: Бецанич Тетяна, група КН-41

## Опис проєкту

REST API магазину гаджетів на NestJS + TypeORM. У проєкті реалізовано:

- **Unit-тести** (Jest) для `GadgetsService`, `GadgetsController`, `AuthService`, `AuthController`, `JwtAuthGuard` з mock-репозиторієм (`getRepositoryToken`)
- **E2E-тести** (Supertest): створення `201`, валідація `400`, захист `401`, `404`, експорт специфікації
- **Coverage-звіт** (`npm run test:cov`, HTML-звіт у `coverage/lcov-report/index.html`)
- **Swagger UI** на `/api/docs` з Bearer JWT-авторизацією (кнопка «Authorize»)
- **Експорт OpenAPI JSON** на `/api/docs-json`
- **Dockerfile** (multi-stage) та `docker-compose.yml` (API + PostgreSQL)

## Структура

```
src/
  main.ts, swagger.ts, database.config.ts, app.module.ts
  auth/       # логін, JWT-гард (+ spec-файли)
  gadgets/    # entity, DTO, service, controller (+ spec-файли)
test/
  gadgets.e2e-spec.ts, jest-e2e.json
Dockerfile, docker-compose.yml, .dockerignore
```

## Запуск

```bash
npm install
npm run start
```

За замовчуванням використовується БД у пам'яті (sql.js), тому Postgres для розробки та тестів не потрібен.
Якщо задано змінну `DB_HOST`, застосунок підключається до PostgreSQL.

- Swagger UI: http://localhost:3000/api/docs
- Специфікація JSON: http://localhost:3000/api/docs-json

### Авторизація в Swagger

1. Виконати `POST /auth/login` з тілом `{"username":"admin","password":"admin123"}`.
2. Скопіювати `access_token`.
3. Натиснути **Authorize** вгорі сторінки, вставити токен, підтвердити.
4. Тепер захищені маршрути (`POST`, `PATCH`, `DELETE /gadgets`) виконуються без помилки 401.

## Тести

```bash
npm test            # модульні тести
npm run test:cov    # модульні тести + покриття коду
npm run test:e2e    # наскрізні тести
```

Допустимі значення `ramGb`: 2, 3, 4, 6, 8, 12, 16, 24, 32, 64.

## Docker

```bash
docker compose up -d --build
```

Піднімає PostgreSQL та API на порту 3000. Swagger: http://localhost:3000/api/docs

Окремий образ:
```bash
docker build -t gadgets-api .
docker run -p 3000:3000 gadgets-api
```

## Публікація (бонус)

Посилання на розгорнутий сервіс: _додати після деплою (наприклад, Render / Railway)_

Для Render: створити Web Service з Dockerfile з цього репозиторію, додати PostgreSQL та змінні середовища
`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`.

## Скриншоти

**1. Модульні тести (`npm test`): 5 наборів, 21 тест пройдено:**

![npm test](screenshots/1-npm-test.png)

**2. Покриття коду (`npm run test:cov`): 100% за всіма показниками:**

![test:cov](screenshots/2-test-cov.png)

**3. HTML-звіт покриття (`coverage/lcov-report/index.html`):**

![HTML-звіт](screenshots/3-coverage-html.png)

**4. Наскрізні тести (`npm run test:e2e`): 11 тестів пройдено:**

![test:e2e](screenshots/4-test-e2e.png)

**5. Swagger UI (`/api/docs`): розділи «Авторизація» та «Гаджети та електроніка»:**

![Swagger UI](screenshots/5-swagger-ui.png)

**6. Bearer-авторизація через кнопку Authorize:**

![Authorize](screenshots/6-swagger-authorize.png)

**7. Захищений запит `POST /gadgets` з токеном: 201 Created:**

![POST 201](screenshots/7-post-201.png)

**8. Валідація: від'ємна ціна дає 400 Bad Request:**

![POST 400](screenshots/8-post-400.png)

**9. Той самий запит без токена: 401 Unauthorized:**

![POST 401](screenshots/9-post-401.png)

## Відповіді на контрольні питання (коротко)

1. **Unit / Integration / E2E**: unit перевіряє окремий метод в ізоляції з mock-залежностями; integration — взаємодію кількох модулів; E2E — весь шлях HTTP-запиту через пайпи, гарди, контролер, сервіс і БД.
2. **Mocking**: заміна реальних залежностей (БД, мережі) підставними об'єктами, щоб тест був швидким, стабільним і перевіряв лише логіку одного класу.
3. **`Test.createTestingModule()`**: створює тестовий DI-модуль із потрібними провайдерами. `getRepositoryToken(Entity)` повертає DI-токен репозиторію TypeORM, який підміняється на mock.
4. **AAA**: Arrange (підготовка даних і mock) → Act (виклик методу) → Assert (перевірка результату).
5. **Supertest**: приймає `app.getHttpServer()` і надсилає HTTP-запити до застосунку в пам'яті, без запуску на реальному порту.
6. **Code Coverage**: частка коду, виконаного тестами. Показники: Statements (оператори), Branches (гілки if/else), Functions (функції), Lines (рядки).
7. **OpenAPI та Swagger UI**: OpenAPI — стандарт опису REST API; автогенерація дає актуальну документацію, інтерактивне тестування запитів і можливість генерувати клієнтів.
8. **Декоратори `@nestjs/swagger`**: `@ApiTags`, `@ApiOperation`, `@ApiResponse`, `@ApiProperty`, `@ApiBearerAuth`.
9. **Multi-stage build**: на етапі збірки є dev-залежності й вихідники, у фінальний образ потрапляє лише `dist` та prod-залежності, тому образ менший і безпечніший.
