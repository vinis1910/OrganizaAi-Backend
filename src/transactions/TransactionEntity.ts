import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany } from 'typeorm'
import { UserEntity } from 'src/user/UserEntity'
import { TagEntity } from 'src/tags/TagEntity'

export type TransactionType = 'income' | 'expense'
export type TransactionSource = 'manual' | 'image' | 'audio'

@Entity('transactions')
export class TransactionEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'amount', type: 'numeric' })
  amount: number

  @Column({ name: 'description', type: 'varchar' })
  description: string

  @Column({ name: 'date', type: 'time without time zone' })
  date: Date

  @Column({ name: 'type', type: 'varchar' })
  type: TransactionType

  @Column({ name: 'is_deductible', type: 'boolean' })
  isDeductible: boolean

  @Column({
    type: 'enum',
    enum: ['manual', 'image', 'audio'],
    default: 'manual',
  })
  source: TransactionSource

  @Column({ name: 'receipt_url', type: 'varchar' })
  receiptUrl: string

  @Column({ name: 'created_at', type: 'time without time zone' })
  createdAt: Date

  @Column({ name: 'updated_at', type: 'time without time zone' })
  updatedAt: Date

  @ManyToMany(() => TagEntity, (tag) => tag.transactions)
  tags: Array<TagEntity>

  @ManyToOne(() => UserEntity, (user) => user.transactions)
  user: UserEntity
}
