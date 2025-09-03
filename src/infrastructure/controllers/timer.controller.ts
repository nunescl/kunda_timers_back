import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { TimerService } from '../../application/services/timer.service';
import { Timer } from '../../domain/entities/timer.entity';

@Controller('timers')
export class TimerController {
  constructor(private readonly timerService: TimerService) {}

  @Get()
  findAll(): Promise<Timer[]> {
    return this.timerService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<Timer> {
    const timer = await this.timerService.findById(+id);
    if (!timer) {
      throw new HttpException('Timer not found', HttpStatus.NOT_FOUND);
    }
    return timer;
  }

  @Post()
  create(@Body() data: Partial<Timer>): Promise<Timer> {
    return this.timerService.create(data);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() data: Partial<Timer>) {
    const timer = await this.timerService.findById(+id);
    if (!timer) {
      throw new HttpException('Timer not found', HttpStatus.NOT_FOUND);
    }
    return this.timerService.update(+id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    const timer = await this.timerService.findById(+id);
    if (!timer) {
      throw new HttpException('Timer not found', HttpStatus.NOT_FOUND);
    }
    return this.timerService.delete(+id);
  }

  @Patch(':id/complete')
  async completeTimer(@Param('id') id: string) {
    const timer = await this.timerService.findById(+id);
    if (!timer) {
      throw new HttpException('Timer not found', HttpStatus.NOT_FOUND);
    }
    return this.timerService.completeTimer(+id);
  }
}
