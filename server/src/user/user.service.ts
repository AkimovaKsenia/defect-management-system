import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { User } from './user.model'
import { ILike, Repository } from 'typeorm'
import { UserDto } from './dto/user.dto'
import { hash, genSalt, compare } from 'bcryptjs'
import { Task } from 'src/task/task.model'
import { Defect } from 'src/defect/defect.model'
import { Report } from 'src/report/report.model'

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly UserRepo: Repository<User>,
    @InjectRepository(Task)
    private readonly TaskRepo: Repository<Task>,
    @InjectRepository(Defect)
    private readonly DefectRepo: Repository<Defect>,
    @InjectRepository(Report)
    private readonly ReportRepo: Repository<Report>,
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
      relations: ['assignedTasks', 'tasks', 'defects', 'reports'],
    })
    if (!user) {
      throw new BadRequestException('Пользователь не найден')
    }
    if (user.assignedTasks && user.assignedTasks.length > 0) {
      await Promise.all(
        user.assignedTasks.map(async (task) => {
          const currentTask = await this.TaskRepo.findOne({
            where: { id: task.id },
          })

          if (currentTask) {
            currentTask.engineer = null
            await this.TaskRepo.save(currentTask)
          }
        }),
      )
    }

    if (user.tasks?.length > 0) {
      for (const task of user.tasks) {
        await this.TaskRepo.update({ id: task.id }, { user: null })
      }
    }

    if (user.defects?.length > 0) {
      for (const defect of user.defects) {
        await this.DefectRepo.update({ id: defect.id }, { user: null })
      }
    }

    // 4. Обновляем отчеты где пользователь создатель
    if (user.reports?.length > 0) {
      for (const report of user.reports) {
        await this.ReportRepo.update({ id: report.id }, { user: null })
      }
    }

    const res = await this.UserRepo.delete(userId)

    return 'success'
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
      relations: ['tasks', 'assignedTasks'],
      order: {
        createdAt: 'DESC',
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
