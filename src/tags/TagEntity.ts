import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, JoinTable, ManyToMany } from 'typeorm'
import { UserEntity } from 'src/user/UserEntity'
import { TransactionEntity } from 'src/transactions/TransactionEntity'

@Entity('tags')
export class TagEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'name', type: 'varchar' })
  name: string

  @Column({ name: 'user_id', type: 'integer' })
  userId: number

  @ManyToMany(() => TransactionEntity, (t) => t.tags, { cascade: true })
  @JoinTable({
    name: 'transaction_tags',
    joinColumn: { name: 'tag_id' },
    inverseJoinColumn: { name: 'transaction_id' },
  })
  transactions: Array<TransactionEntity>

  @ManyToOne(() => UserEntity, (t) => t.categories)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity
}
