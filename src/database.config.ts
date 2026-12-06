import { TypeOrmModuleOptions } from '@nestjs/typeorm';

// Якщо задано DB_HOST - підключаємось до PostgreSQL (Docker / хостинг).
// Інакше використовуємо локальну БД у пам'яті (sql.js), щоб працювало без встановлення Postgres.
export function getDbConfig(): TypeOrmModuleOptions {
  if (process.env.DB_HOST) {
    return {
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 5432),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'gadgets',
      autoLoadEntities: true,
      synchronize: true,
    };
  }

  return {
    type: 'sqljs',
    autoSave: false,
    autoLoadEntities: true,
    synchronize: true,
  };
}
