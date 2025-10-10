import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Task } from './task.model'
import { ILike, MoreThan, Repository } from 'typeorm'
import { User } from 'src/user/user.model'
import { TaskDto } from './dto/task.dto'
import { Defect } from 'src/defect/defect.model'
import { DefectStatus, TaskStatus } from 'src/enums/enums'

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private readonly TaskRepo: Repository<Task>,
    @InjectRepository(User)
    private readonly UserRepo: Repository<User>,
    @InjectRepository(Defect)
    private readonly DefectRepo: Repository<Defect>,
  ) {}
  async create(user: User, dto: TaskDto) {
    const oldTask = await this.TaskRepo.findOne({
      where: {
        title: dto.title,
      },
    })
    if (oldTask)
      throw new BadRequestException('Задача с таким названием уже существует')
    const task = new Task()
    task.title = dto.title
    task.description = dto.description
    task.status = dto.status
    if (task.status === TaskStatus.COMPLETED) {
      task.endAt = new Date()
    }
    task.priority = dto.priority
    const defect = await this.DefectRepo.findOne({
      where: { id: dto.defectId },
    })
    if (!defect) {
      throw new BadRequestException('Дефект не найден')
    }
    if (
      defect.status === DefectStatus.ASSIGNED ||
      defect.status === DefectStatus.IN_PROGRESS
    ) {
      throw new BadRequestException('Дефект определен в другую задачу ')
    }
    task.defect = { id: dto.defectId } as Defect
    defect.status = DefectStatus.ASSIGNED
    await this.DefectRepo.save(defect)
    const engineer = await this.UserRepo.findOne({
      where: {
        id: dto.engineerId,
      },
    })
    if (engineer.role !== 'engineer') {
      throw new BadRequestException('Назначить можно только инженера')
    }
    task.engineer = { id: dto.engineerId } as User
    task.user = { id: user.id } as User
    const savedTask = await this.TaskRepo.save(task)

    const taskWithUser = await this.TaskRepo.findOne({
      where: { id: savedTask.id },
      relations: ['defect', 'engineer', 'user'],
    })
    return taskWithUser
  }

  async update(TaskId: number, dto: TaskDto, user: User) {
    console.log('user in update:', user)
    const task = await this.TaskRepo.findOne({
      where: {
        id: TaskId,
      },
      relations: ['defect'],
    })

    if (!task) {
      throw new BadRequestException('Задача не найдена')
    }
    task.title = dto.title
    task.description = dto.description
    task.status = dto.status
    if (task.status === TaskStatus.COMPLETED) {
      task.endAt = new Date()
    }
    task.priority = dto.priority
    if (task.defect) {
      const oldDefect = await this.DefectRepo.findOne({
        where: { id: task.defect.id },
      })
      if (oldDefect) {
        await this.DefectRepo.update(oldDefect.id, { task: null })
      }
    }
    const defect = await this.DefectRepo.findOne({
      where: { id: dto.defectId },
      relations: ['task'],
    })

    if (!defect) {
      throw new BadRequestException('Дефект не найден')
    }

    if (defect.task && defect.task.id != TaskId) {
      throw new BadRequestException('Дефект определен в другую задачу')
    }

    task.defect = { id: dto.defectId } as Defect
    defect.status = DefectStatus.ASSIGNED
    await this.DefectRepo.save(defect)
    const engineer = await this.UserRepo.findOne({
      where: {
        id: dto.engineerId,
      },
    })
    if (engineer.role !== 'engineer') {
      throw new BadRequestException('Назначить можно только инженера')
    }
    task.engineer = { id: dto.engineerId } as User
    task.user = { id: user.id } as User
    const savedTask = await this.TaskRepo.save(task)

    const taskWithUser = await this.TaskRepo.findOne({
      where: { id: savedTask.id },
      relations: ['defect', 'engineer', 'user'],
    })
    return taskWithUser
  }
  async getById(taskId: number) {
    const task = await this.TaskRepo.findOne({
      where: {
        id: taskId,
      },
      relations: ['defect', 'engineer', 'user', 'report'],
    })
    if (!task) {
      throw new BadRequestException('Задача не найдена')
    }
    return task
  }
  async count() {
    return (await this.TaskRepo.find()).length
  }
  async getAll(searchTerm?: string) {
    const where = searchTerm ? [{ title: ILike(`%${searchTerm}%`) }] : {}
    return await this.TaskRepo.find({
      where,
      relations: ['defect', 'user'],
      order: {
        createdAt: 'DESC',
      },
    })
  }
  async getByLastMonth() {
    const date = new Date()
    date.setDate(date.getDate() - 30)
    const tasks = await this.TaskRepo.find({
      where: {
        status: TaskStatus.COMPLETED,
        endAt: MoreThan(date),
      },
      order: {
        createdAt: 'ASC',
      },
    })
    if (!tasks) {
      return []
    }
    return tasks
  }
  async getNotReportTasks() {
    const tasks = await this.TaskRepo.find({
      relations: ['report'],
      where: {
        status: TaskStatus.ACTIVE,
      },
      order: {
        createdAt: 'ASC',
      },
    })
    if (!tasks) {
      return []
    }
    const tasksWithoutReport = tasks.filter((task) => !task.report)

    return tasksWithoutReport || []
  }
  async delete(id: number) {
    const task = await this.TaskRepo.findOne({
      where: {
        id: id,
      },
      relations: ['defect', 'engineer', 'report'],
    })
    if (!task) {
      throw new BadRequestException('Задача не найдена')
    }

    console.log('Удаляем задачу:', task.id)

    const defectId = task.defect?.id
    const engId = task.engineer?.id
    if (defectId) {
      const defect = await this.DefectRepo.findOne({
        where: {
          id: defectId,
        },
        relations: ['task'],
      })
      if (defect) {
        defect.status = DefectStatus.NO_TASK
        defect.task = null
        await this.DefectRepo.save(defect)
      }
    }

    if (engId) {
      const eng = await this.UserRepo.findOne({
        where: {
          id: engId,
        },
        relations: ['tasks'],
      })
      if (eng && eng.assignedTasks) {
        eng.assignedTasks = eng.assignedTasks.filter(
          (assignedTask) => assignedTask.id !== task.id,
        )
        await this.UserRepo.save(eng)
      }
    }
    const res = await this.TaskRepo.delete(id)
    console.log(res)
    return res
  }
}
