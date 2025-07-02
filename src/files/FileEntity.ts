import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm'
import { UserEntity } from 'src/user/UserEntity'

export type FileType = 'image' | 'audio' | 'pdf'
export type FileStatus = 'pending' | 'processed' | 'error'

@Entity('files')
export class FileEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'type', type: 'enum', enum: ['image', 'audio', 'pdf'] })
  type: FileType

  @Column({ name: 'url', type: 'varchar' })
  url: string

  @Column({ name: 'extracted_text', type: 'varchar', nullable: true })
  extractedText: string

  @Column({
    type: 'enum',
    enum: ['pending', 'processed', 'error'],
    default: 'pending',
  })
  status: FileStatus

  @Column({ name: 'created_at', type: 'time without time zone' })
  createdAt: Date

  @ManyToOne(() => UserEntity, (user) => user.files, { onDelete: 'CASCADE' })
  user: UserEntity
}
