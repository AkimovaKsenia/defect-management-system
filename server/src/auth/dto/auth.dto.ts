import { IsEmail, IsString, MinLength } from 'class-validator'

export class AuthDto {
  @IsEmail({}, { message: 'Неверный формат email' })
  email: string
  @IsString()
  @MinLength(5, {
    message: 'Пароль должен содержать минимум 5 символов',
  })
  password: string
}
