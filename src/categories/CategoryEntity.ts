import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm'
import { TransactionEntity } from 'src/transactions/TransactionEntity'

@Entity('categories')
export class CategoryEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'name', type: 'varchar' })
  name: string

  @Column({ name: 'is_deductible', type: 'boolean' })
  isDeductible: boolean

  @OneToMany(() => TransactionEntity, (t) => t.category)
  transactions: Array<TransactionEntity>
}
