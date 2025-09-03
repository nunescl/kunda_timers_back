import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimerModule } from './infrastructure/controllers/timer.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        // Get database configuration from environment variables or use defaults
        const host = configService.get('DB_HOST') || 'localhost';
        const port = configService.get('DB_PORT') || 5432;
        const username = configService.get('DB_USERNAME') || 'postgres';
        const password = configService.get('DB_PASSWORD') || 'kundatimers';
        const database = configService.get('DB_DATABASE') || 'kunda_timers';

        return {
          type: 'postgres' as const,
          host,
          port,
          username,
          password,
          database,
          entities: [__dirname + '/**/*.entity{.ts,.js}'],
          synchronize: true,
          extra: {
            options: `-c search_path=kunda_timers,public`,
          },
          // Add these for better handling of connection issues
          keepConnectionAlive: true,
          autoLoadEntities: true,
          // Add connection retries for local environment
          retryAttempts: 10,
          retryDelay: 3000,
        };
      },
    }),
    TimerModule,
  ],
})
export class AppModule {}
