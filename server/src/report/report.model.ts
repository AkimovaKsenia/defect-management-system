import { Task } from 'src/task/task.model'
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
export class Report {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  title: string

  @Column()
  description?: string

  @Column({ nullable: true })
  filePath?: string

  @CreateDateColumn()
  createdAt: Date

  @ManyToOne(() => User, (user) => user.reports)
  user: User

  @OneToOne(() => Task, (task) => task.report)
  @JoinColumn()
  task: Task
}
