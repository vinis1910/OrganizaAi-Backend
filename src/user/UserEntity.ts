import { CategoryEntity } from 'src/categories/CategoryEntity'
import { FileEntity } from 'src/files/FileEntity'
import { ReportEntity } from 'src/reports/ReportEntity'
import { TagEntity } from 'src/tags/TagEntity'
import { TransactionEntity } from 'src/transactions/TransactionEntity'
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm'

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'name', type: 'varchar' })
  name: string

  @Column({ name: 'email', type: 'varchar', unique: true })
  email: string

  @Column({ name: 'password', type: 'varchar' })
  password: string

  @Column({ name: 'is_deleted', type: 'boolean' })
  isDeleted: boolean

  @Column({ name: 'created_at', type: 'varchar' })
  createdAt: Date

  @Column({ name: 'updated_at', type: 'varchar' })
  updatedAt: Date

  @Column({ name: 'refresh_token', type: 'varchar', nullable: true })
  hashedRefreshToken?: string | null

  @Column({ name: 'phone', type: 'varchar', unique: true })
  phone: string

  @OneToMany(() => TransactionEntity, (t) => t.user)
  transactions: Array<TransactionEntity>

  @OneToMany(() => FileEntity, (f) => f.user)
  files: Array<FileEntity>

  @OneToMany(() => CategoryEntity, (category) => category.user)
  categories: Array<CategoryEntity>

  @OneToMany(() => TagEntity, (tag) => tag.user)
  tags: Array<TagEntity>

  @OneToMany(() => ReportEntity, (r) => r.user)
  reports: Array<ReportEntity>
}
