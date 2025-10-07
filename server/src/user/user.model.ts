import { Defect } from 'src/defect/defect.model'
import { Report } from 'src/report/report.model'
import { Task } from 'src/task/task.model'
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm'

@Entity('users')
export class User extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number

  @Column({ unique: true })
  email: string

  @Column()
  password: string

  @Column({
    type: 'enum',
    enum: ['engineer', 'manager', 'admin'],
    default: 'engineer',
  })
  role: 'engineer' | 'manager' | 'admin'

  @Column({ nullable: true })
  firstName: string

  @Column({ nullable: true })
  lastName: string

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date

  @OneToMany(() => Defect, (defect) => defect.user)
  defects: Defect[]

  @OneToMany(() => Task, (task) => task.user)
  tasks: Task[]

  @OneToMany(() => Task, (task) => task.engineer)
  assignedTasks: Task[]

  @OneToMany(() => Report, (report) => report.user)
  reports: Report[]
}
