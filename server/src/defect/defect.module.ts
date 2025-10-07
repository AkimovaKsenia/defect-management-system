import { Module } from '@nestjs/common'
import { DefectService } from './defect.service'
import { DefectController } from './defect.controller'
import { TypeOrmModule } from '@nestjs/typeorm'
import { User } from 'src/user/user.model'
import { Task } from 'src/task/task.model'
import { Defect } from './defect.model'

@Module({
  imports: [TypeOrmModule.forFeature([User, Defect, Task])],
  controllers: [DefectController],
  providers: [DefectService],
})
export class DefectModule {}
