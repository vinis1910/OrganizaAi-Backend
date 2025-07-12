// import { TransactionEntity } from 'src/transactions/TransactionEntity'
// import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm'
// import { TagEntity } from './TagEntity'

// @Entity('transaction_tags')
// export class TransactionTagEntity {
//   @PrimaryGeneratedColumn()
//   id: number

//   @ManyToOne(() => TransactionEntity, (t) => t.transactionTags, { onDelete: 'CASCADE' })
//   @JoinColumn({ name: 'transaction_id' })
//   transaction: TransactionEntity

//   @ManyToOne(() => TagEntity, (tag) => tag.transactionTags, { onDelete: 'CASCADE' })
//   @JoinColumn({ name: 'tag_id' })
//   tag: TagEntity
// }
