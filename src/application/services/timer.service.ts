import { Injectable } from '@nestjs/common';
import { TimerRepository } from '../../infrastructure/repositories/timer.repository';
import { Timer } from '../../domain/entities/timer.entity';
import { TimerGateway } from '../../infrastructure/gateways/timer.gateway';

@Injectable()
export class TimerService {
  constructor(
    private readonly timerRepository: TimerRepository,
    private readonly timerGateway: TimerGateway,
  ) {}

  async findAll() {
    return this.timerRepository.findAll();
  }

  async findById(id: number) {
    return this.timerRepository.findById(id);
  }

  async create(timer: Partial<Timer>) {
    const createdTimer = await this.timerRepository.create(timer);
    this.timerGateway.emitUpdate();
    return createdTimer;
  }

  async update(id: number, data: Partial<Timer>) {
    const updatedTimer = await this.timerRepository.update(id, data);
    this.timerGateway.emitUpdate();
    return updatedTimer;
  }

  async delete(id: number) {
    const result = await this.timerRepository.delete(id);
    this.timerGateway.emitUpdate();
    return result;
  }

  async completeTimer(id: number) {
    console.log(`Request to mark timer ${id} as complete`);

    const timer = await this.findById(id);
    if (timer.completed) {
      console.log(`Timer ${id} is already complete, skipping`);
      return timer;
    }

    console.log(`Marking timer ${id} as complete`);
    const now = new Date();
    const result = await this.update(id, {
      completed: true,
      completedAt: now, // Define a data e hora de conclusão
    });
    console.log(`Timer ${id} marked as complete:`, result);
    return result;
  }
  async addTimeToTimer(id: number, additionalMinutes: number): Promise<Timer> {
    const timer = await this.findById(id);

    // Se o timer estiver completo, resetar os campos de conclusão
    if (timer.completed) {
      return this.update(id, {
        duration: timer.duration + additionalMinutes,
        completed: false,
        completedAt: null, // Reseta a data de conclusão
      });
    }

    // Caso contrário, apenas adicionar mais tempo
    return this.update(id, {
      duration: timer.duration + additionalMinutes,
    });
  }
}
