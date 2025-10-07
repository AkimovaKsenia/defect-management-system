import { IsString } from 'class-validator'
import { DefectStatus, Priority } from 'src/enums/enums'
import { User } from 'src/user/user.model'

export class DefectDto {
  @IsString()
  title: string
  @IsString()
  description?: string
  status: DefectStatus
  priority: Priority
  filePath?: string
}
