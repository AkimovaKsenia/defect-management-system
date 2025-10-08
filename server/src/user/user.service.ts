import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { User } from './user.model'
import { ILike, Repository } from 'typeorm'
import { UserDto } from './dto/user.dto'
import { hash, genSalt, compare } from 'bcryptjs'

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly UserRepo: Repository<User>,
  ) {}

  async create(dto: UserDto) {
    const user = new User()
    const oldUser = await this.UserRepo.findOne({
      where: {
        email: dto.email,
      },
    })
    if (oldUser) throw new BadRequestException('Пользователь уже существует')
    user.firstName = dto.firstName
    user.lastName = dto.lastName
    user.role = dto.role
    user.email = dto.email

    const salt = await genSalt(10)
    const newPas = await hash(dto.password, salt)
    user.password = newPas
    await this.UserRepo.save(user)
    return user
  }
  async update(userId: number, dto: UserDto) {
    const user = await this.UserRepo.findOne({
      where: {
        id: userId,
      },
    })
    if (!user) {
      throw new BadRequestException('Пользователь не найден')
    }
    user.firstName = dto.firstName
    user.lastName = dto.lastName
    user.role = dto.role
    user.email = dto.email
    const salt = await genSalt(10)
    const newPas = await hash(dto.password, salt)
    user.password = newPas
    await this.UserRepo.save(user)
    return user
  }
  async delete(userId: number) {
    const user = await this.UserRepo.findOne({
      where: {
        id: userId,
      },
    })
    if (!user) {
      throw new BadRequestException('Пользователь не найден')
    }
    await this.UserRepo.delete(userId)
    return 'success delete'
  }

  async count() {
    return (await this.UserRepo.find()).length
  }
  async getById(userId: number) {
    const user = await this.UserRepo.findOne({
      where: {
        id: userId,
      },
      relations: ['defects'],
    })
    if (!user) {
      throw new BadRequestException('Пользователь не найден')
    }
    return user
  }
  async getAll(searchTerm?: string) {
    const where = searchTerm
      ? [
          { firstName: ILike(`%${searchTerm}%`) },
          { lastName: ILike(`%${searchTerm}%`) },
          { email: ILike(`%${searchTerm}%`) },
        ]
      : {}
    return await this.UserRepo.find({
      where,
      order: {
        role: 'ASC',
      },
    })
  }
  async getEngineers() {
    const users = await this.UserRepo.find({
      where: {
        role: 'engineer',
      },
      relations: ['defects'],
    })
    if (!users) {
      return []
    }
    return users
  }
}
