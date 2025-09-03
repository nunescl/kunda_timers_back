import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Timer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  chairNumber: number;

  @Column()
  duration: number; // em minutos

  @Column({ nullable: true })
  colorist: string;

  @Column({ nullable: true })
  rinser: string;

  @Column({ nullable: true })
  clientName: string;

  @Column({ default: false })
  completed: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  startTime: Date;

  @Column({ type: 'bigint', default: 0 })
  startedAt: number;

  // NOVO: Campo para armazenar quando o timer foi completado
  @Column({ type: 'timestamp', nullable: true })
  completedAt: Date;
}
