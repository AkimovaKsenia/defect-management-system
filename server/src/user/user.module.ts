import { Module } from '@nestjs/common'
import { UserService } from './user.service'
import { UserController } from './user.controller'
import { User } from './user.model'
import { Defect } from 'src/defect/defect.model'
import { Report } from 'src/report/report.model'
import { Task } from 'src/task/task.model'
import { TypeOrmModule } from '@nestjs/typeorm'

@Module({
  imports: [TypeOrmModule.forFeature([User, Defect, Report, Task])],
  providers: [UserService],
  controllers: [UserController],
})
export class UserModule {}
