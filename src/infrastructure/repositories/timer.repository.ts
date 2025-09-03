import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Timer } from '../../domain/entities/timer.entity';

@Injectable()
export class TimerRepository {
  constructor(
    @InjectRepository(Timer)
    private readonly repository: Repository<Timer>,
  ) {}

  async findAll(): Promise<Timer[]> {
    return this.repository.find({
      order: {
        chairNumber: 'ASC',
      },
    });
  }

  async findById(id: number): Promise<Timer> {
    return this.repository.findOne({ where: { id } });
  }

  // SOLUÇÃO RADICAL: Ignorar completamente o createDateColumn e definir nosso próprio timestamp
  async create(timer: Partial<Timer>): Promise<Timer> {
    console.log('Creating new timer:', timer);

    // Define explicitamente o timestamp em milissegundos
    const now = Date.now(); // Método mais direto para obter timestamp

    // Define os campos de data/hora
    timer.startTime = new Date(now);
    timer.startedAt = now;

    console.log('Setting explicit timer start timestamp:', now);
    console.log('Setting startTime to:', timer.startTime);

    const newTimer = await this.repository.save(timer);
    console.log('Timer created with ID:', newTimer.id);

    return newTimer;
  }

  async update(id: number, data: Partial<Timer>) {
    await this.repository.update(id, data);
    return this.findById(id);
  }

  async delete(id: number) {
    return this.repository.delete(id);
  }
}
