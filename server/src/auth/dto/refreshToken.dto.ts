import { IsString } from 'class-validator'

export class RefreshTokenDto {
  @IsString({
    message: 'refresh token is not a string',
  })
  refreshToken: string
}
