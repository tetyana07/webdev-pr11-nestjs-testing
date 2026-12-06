import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { setupSwagger } from './swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Глобальна валідація DTO (зайві поля відкидаються)
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Swagger UI: http://localhost:3000/api/docs
  setupSwagger(app);

  await app.listen(3000);
  console.log('Сервер запущено: http://localhost:3000');
  console.log('Swagger UI: http://localhost:3000/api/docs');
}
bootstrap();
