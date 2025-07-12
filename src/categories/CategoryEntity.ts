import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn } from 'typeorm'
import { TransactionEntity } from 'src/transactions/TransactionEntity'
import { UserEntity } from 'src/user/UserEntity'

@Entity('categories')
export class CategoryEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'name', type: 'varchar' })
  name: string

  @Column({ name: 'is_deductible', type: 'boolean' })
  isDeductible: boolean

  @Column({ name: 'user_id', type: 'integer' })
  userId: number

  @OneToMany(() => TransactionEntity, (t) => t.category)
  transactions: Array<TransactionEntity>

  @ManyToOne(() => UserEntity, (t) => t.categories)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity
}
