import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Timer } from 'src/domain/entities/timer.entity';
import { TimerController } from './timer.controller';
import { TimerService } from 'src/application/services/timer.service';
import { TimerRepository } from '../repositories/timer.repository';
import { TimerGateway } from '../gateways/timer.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Timer])],
  controllers: [TimerController],
  providers: [TimerService, TimerRepository, TimerGateway],
  exports: [TimerService],
})
export class TimerModule {}
