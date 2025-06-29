import { FileEntity } from 'src/files/FileEntity';
import { ReportEntity } from 'src/reports/ReportEntity';
import { TagEntity } from 'src/tags/TagEntity';
import { TransactionEntity } from 'src/transactions/TransactionEntity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password_hash: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => TransactionEntity, (t) => t.user)
  transactions: TransactionEntity[];

  @OneToMany(() => FileEntity, (f) => f.user)
  files: FileEntity[];

  @OneToMany(() => ReportEntity, (r) => r.user)
  reports: ReportEntity[];

  @OneToMany(() => TagEntity, (tag) => tag.user)
  tags: TagEntity[];
}
