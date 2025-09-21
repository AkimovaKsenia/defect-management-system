import { IsEmail, IsString, MinLength } from 'class-validator'

export class AuthDto {
  @IsEmail()
  email: string
  @IsString()
  @MinLength(5, {
    message: 'password cannot be less 5 characters',
  })
  password: string
}
