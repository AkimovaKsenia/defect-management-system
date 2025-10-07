import { Module } from '@nestjs/common'
import { ReportService } from './report.service'
import { ReportController } from './report.controller'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Report } from './report.model'
import { User } from 'src/user/user.model'
import { Task } from 'src/task/task.model'

@Module({
  imports: [TypeOrmModule.forFeature([User, Task, Report])],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}
