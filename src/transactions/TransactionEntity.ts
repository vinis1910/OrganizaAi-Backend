import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { TagEntity } from 'src/tags/TagEntity';
import { CategoryEntity } from 'src/categories/CategoryEntity';
import { UserEntity } from 'src/user/UserEntity';

export type TransactionType = 'income' | 'expense';
export type TransactionSource = 'manual' | 'image' | 'audio' | 'ocr';

@Entity('transactions')
export class TransactionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.transactions, {
    onDelete: 'CASCADE',
  })
  user: UserEntity;

  @ManyToOne(() => CategoryEntity, (category) => category.transactions, {
    onDelete: 'SET NULL',
  })
  category: CategoryEntity;

  @Column('numeric')
  amount: number;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'date' })
  date: string;

  @Column({ type: 'enum', enum: ['income', 'expense'] })
  type: TransactionType;

  @Column({ default: false })
  is_deductible: boolean;

  @Column({
    type: 'enum',
    enum: ['manual', 'image', 'audio', 'ocr'],
    default: 'manual',
  })
  source: TransactionSource;

  @Column({ nullable: true })
  receipt_url: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToMany(() => TagEntity, (tag) => tag.transactions, { cascade: true })
  @JoinTable({
    name: 'transaction_tags',
    joinColumn: { name: 'transaction_id' },
    inverseJoinColumn: { name: 'tag_id' },
  })
  tags: TagEntity[];
}
