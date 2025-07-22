import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('whatsapp_default_messages')
export class DefaultMessageEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'message_type', type: 'varchar', length: 50, unique: true })
  messageType: string;

  @Column({ name: 'content', type: 'text' })
  content: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;
}
