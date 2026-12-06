import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// Налаштування Swagger винесено в окрему функцію,
// щоб використовувати її і в main.ts, і в E2E-тестах
export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Gadgets Shop API')
    .setDescription('Офіційна технічна документація REST API магазину гаджетів та електроніки')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // UI: /api/docs, JSON-специфікація: /api/docs-json
  SwaggerModule.setup('api/docs', app, document);
}
