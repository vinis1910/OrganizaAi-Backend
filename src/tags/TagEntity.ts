import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
} from 'typeorm';
import { TransactionEntity } from 'src/transactions/TransactionEntity';
import { UserEntity } from 'src/user/UserEntity';

@Entity('tags')
export class TagEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => UserEntity, (user) => user.tags, { onDelete: 'CASCADE' })
  user: UserEntity;

  @ManyToMany(() => TransactionEntity, (transaction) => transaction.tags)
  transactions: TransactionEntity[];
}
