import { DefectStatus, Priority } from 'src/enums/enums'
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
export class Defect {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  title: string

  @Column()
  description: string

  @Column({ type: 'enum', enum: DefectStatus, default: DefectStatus.NO_TASK })
  status: DefectStatus

  @Column({ type: 'enum', enum: Priority, default: Priority.MEDIUM })
  priority: Priority

  @Column({ nullable: true })
  filePath: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date

  @ManyToOne(() => User, (user) => user.defects, { nullable: true })
  user: User

  @OneToOne(() => Task, (task) => task.defect, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  task: Task
}
