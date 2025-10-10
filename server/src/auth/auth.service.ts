import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { User } from 'src/user/user.model'
import { Repository } from 'typeorm'
import { AuthDto } from './dto/auth.dto'
import { hash, genSalt, compare } from 'bcryptjs'
import { JwtService } from '@nestjs/jwt'
import { RefreshTokenDto } from './dto/refreshToken.dto'

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly UserRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: AuthDto) {
    const oldUser = await this.UserRepo.findOne({
      where: { email: dto.email },
    })
    if (oldUser) {
      throw new BadRequestException('Пользователь уже существует')
    }
    const salt = await genSalt(10)
    const newPassword = await hash(dto.password, salt)
    const user = new User()
    user.email = dto.email
    user.password = newPassword
    const newUser = await this.UserRepo.save(user)
    const tokens = await this.createTokens(String(user.id))
    return { user: newUser, ...tokens }
  }
  async login(dto: AuthDto) {
    const oldUser = await this.UserRepo.findOne({
      where: { email: dto.email },
      relations: ['assignedTasks'],
    })
    if (!oldUser) {
      throw new BadRequestException('Пользователь не найден')
    }
    const validPas = await compare(dto.password, oldUser.password)
    if (!validPas) {
      throw new UnauthorizedException('Пароль неверный')
    }
    const tokens = await this.createTokens(String(oldUser.id))
    return { user: oldUser, ...tokens }
  }

  async getNewTokens(dto: RefreshTokenDto) {
    const result = await this.jwtService.verifyAsync(dto.refreshToken)
    if (!result) {
      throw new UnauthorizedException('Invalid token')
    }
    const user = await this.UserRepo.findOne({ where: { id: result.id } })
    if (!user) {
      throw new UnauthorizedException('User not found')
    }
    const tokens = await this.createTokens(String(user.id))
    return {
      user,
      ...tokens,
    }
  }

  async createTokens(userId: string) {
    const data = { id: userId }

    const refreshToken = await this.jwtService.signAsync(data, {
      expiresIn: '15d',
    })
    const accessToken = await this.jwtService.signAsync(data, {
      expiresIn: '1h',
    })
    return { refreshToken, accessToken }
  }
}
