import { IsEmail, IsString, MinLength } from 'class-validator'
import { Defect } from 'src/defect/defect.model'
import { Priority, TaskStatus } from 'src/enums/enums'
import { User } from 'src/user/user.model'

export class TaskDto {
  @IsString()
  title: string
  @IsString()
  description?: string
  status: TaskStatus
  priority: Priority
  defectId: number
  engineerId: number
}
