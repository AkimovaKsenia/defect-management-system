import { IsEmail, IsString, MinLength } from 'class-validator'
import { Defect } from 'src/defect/defect.model'
import { Priority, TaskStatus } from 'src/enums/enums'
import { User } from 'src/user/user.model'

export class ReportDto {
  @IsString()
  title: string
  @IsString()
  description?: string
  taskId: number
}
