import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { TransactionEntity } from 'src/transactions/TransactionEntity';

@Entity('categories')
export class CategoryEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ default: false })
  is_deductible: boolean;

  @OneToMany(() => TransactionEntity, (t) => t.category)
  transactions: TransactionEntity[];
}
