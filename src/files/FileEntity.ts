import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { UserEntity } from 'src/user/UserEntity';

export type FileType = 'image' | 'audio' | 'pdf';
export type FileStatus = 'pending' | 'processed' | 'error';

@Entity('files')
export class FileEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.files, { onDelete: 'CASCADE' })
  user: UserEntity;

  @Column({ type: 'enum', enum: ['image', 'audio', 'pdf'] })
  type: FileType;

  @Column()
  url: string;

  @Column({ type: 'text', nullable: true })
  extracted_text: string;

  @Column({
    type: 'enum',
    enum: ['pending', 'processed', 'error'],
    default: 'pending',
  })
  status: FileStatus;

  @CreateDateColumn()
  created_at: Date;
}
