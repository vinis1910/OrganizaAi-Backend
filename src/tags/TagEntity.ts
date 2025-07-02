import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany } from 'typeorm'
import { UserEntity } from 'src/user/UserEntity'
import { TransactionEntity } from 'src/transactions/TransactionEntity'

@Entity('tags')
export class TagEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'name', type: 'varchar' })
  name: string

  @ManyToOne(() => TransactionEntity)
  transaction: TransactionEntity
}
