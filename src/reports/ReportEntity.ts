import { UserEntity } from 'src/user/UserEntity'
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm'

export type ReportType = 'monthly' | 'annual' | 'tax'

@Entity('reports')
export class ReportEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ name: 'type', type: 'enum', enum: ['monthly', 'annual', 'tax'] })
  type: ReportType

  @Column({ name: 'period_start', type: 'time without time zone' })
  periodStart: Date

  @Column({ name: 'period_end', type: 'time without time zone' })
  periodEnd: Date

  @Column({ name: 'pdf_url', type: 'date', nullable: true })
  pdfUrl: string

  @Column({ name: 'created_at', type: 'date', nullable: true })
  createdAt: Date

  @ManyToOne(() => UserEntity, (user) => user.reports)
  user: UserEntity
}
