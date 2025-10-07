import { Module } from '@nestjs/common'
import { TaskService } from './task.service'
import { TaskController } from './task.controller'
import { TypeOrmModule } from '@nestjs/typeorm'
import { User } from 'src/user/user.model'
import { Task } from './task.model'
import { Defect } from 'src/defect/defect.model'
import { Report } from 'src/report/report.model'

@Module({
  imports: [TypeOrmModule.forFeature([User, Task, Report, Defect])],
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}
