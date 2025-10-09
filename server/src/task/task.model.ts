import { Defect } from 'src/defect/defect.model'
import { Priority, TaskStatus } from 'src/enums/enums'
import { Report } from 'src/report/report.model'
import { User } from 'src/user/user.model'
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  title: string

  @Column({ nullable: true })
  description?: string

  @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.ACTIVE })
  status: TaskStatus

  @Column({ type: 'enum', enum: Priority, default: Priority.MEDIUM })
  priority: Priority

  @Column({ type: 'timestamp', nullable: true })
  completedAt?: Date

  @CreateDateColumn()
  createdAt: Date

  @Column({ nullable: true })
  endAt: Date

  @ManyToOne(() => User, (user) => user.tasks, { eager: true, nullable: true })
  user: User

  @ManyToOne(() => User, (user) => user.assignedTasks, {
    eager: true,
    nullable: true,
  })
  engineer: User

  @OneToOne(() => Defect, (defect) => defect.task, {
    onDelete: 'CASCADE',
  })
  defect: Defect

  @OneToOne(() => Report, (report) => report.task, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  report: Report
}
