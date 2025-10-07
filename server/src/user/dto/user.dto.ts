import { IsEmail, MinLength } from 'class-validator'

export class UserDto {
  firstName?: string
  lastName?: string
  role: 'engineer' | 'manager' | 'admin'
  @IsEmail()
  email: string
  @MinLength(6)
  password: string
}
