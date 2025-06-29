import { UserEntity } from 'src/user/UserEntity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';

export type ReportType = 'monthly' | 'annual' | 'tax';

@Entity('reports')
export class ReportEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.reports, { onDelete: 'CASCADE' })
  user: UserEntity;

  @Column({ type: 'enum', enum: ['monthly', 'annual', 'tax'] })
  type: ReportType;

  @Column({ type: 'date' })
  period_start: string;

  @Column({ type: 'date' })
  period_end: string;

  @Column({ nullable: true })
  pdf_url: string;

  @CreateDateColumn()
  created_at: Date;
}
