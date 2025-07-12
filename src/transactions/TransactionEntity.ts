import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, OneToMany, JoinColumn, JoinTable } from 'typeorm'
import { UserEntity } from 'src/user/UserEntity'
import { TagEntity } from 'src/tags/TagEntity'
import { CategoryEntity } from 'src/categories/CategoryEntity'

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

  @Column({ name: 'category_id', type: 'integer' })
  categoryId: number

  @Column({ name: 'user_id', type: 'integer' })
  userId: number

  @ManyToOne(() => CategoryEntity, (c) => c.transactions, { nullable: false })
  @JoinColumn({ name: 'category_id' })
  category: CategoryEntity

  @ManyToMany(() => TagEntity, (tag) => tag.transactions, { cascade: true })
  @JoinTable({
    name: 'transaction_tags',
    joinColumn: {
      name: 'transaction_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'tag_id',
      referencedColumnName: 'id',
    },
  })
  tags: TagEntity[]

  @ManyToOne(() => UserEntity, (user) => user.transactions)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity
}
