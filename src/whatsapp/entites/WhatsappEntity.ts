import { UserEntity } from 'src/user/UserEntity'
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm'

@Entity('whatsapp_messages')
export class WhatsappMessageEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'message_id', type: 'varchar' })
  messageId: string

  @Column({ name: 'sender', type: 'varchar' })
  sender: string

  @Column({ name: 'receiver', type: 'varchar' })
  receiver: string

  @Column({ name: 'message', type: 'text' })
  message: string

  @Column({ name: 'timestamp', type: 'timestamp' })
  timestamp: Date

  @Column({ name: 'direction', type: 'varchar' })
  direction: 'IN' | 'OUT'

}
