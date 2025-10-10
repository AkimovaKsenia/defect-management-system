import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Defect } from './defect.model'
import { ILike, Repository } from 'typeorm'
import { DefectDto } from './dto/defect.dto'
import { User } from 'src/user/user.model'
import { FileService } from 'src/file/file.service'
import { FileResponse } from 'src/file/file.interface'
import { DefectStatus } from 'src/enums/enums'
import { Task } from 'src/task/task.model'
import { Report } from 'src/report/report.model'

@Injectable()
export class DefectService {
  constructor(
    @InjectRepository(Defect)
    private readonly DefectRepo: Repository<Defect>,
    @InjectRepository(User)
    private readonly UserRepo: Repository<User>,
    private readonly fileService: FileService,
    @InjectRepository(Task)
    private readonly TaskRepo: Repository<Task>,
    @InjectRepository(Report)
    private readonly ReportRepo: Repository<Report>,
  ) {}
  async create(dto: DefectDto, user: User, file: Express.Multer.File) {
    const oldDef = await this.DefectRepo.findOne({
      where: {
        title: dto.title,
      },
    })
    if (oldDef)
      throw new BadRequestException('Дефект с таким названием уже существует')
    const defect = new Defect()
    defect.title = dto.title
    defect.description = dto.description
    defect.status = dto.status
    defect.priority = dto.priority
    defect.user = { id: user.id } as User
    let fileRecord

    if (file) {
      const fileRecord = (await this.fileService.saveFiles(
        file,
        'defects',
      )) as FileResponse

      defect.filePath = fileRecord.url
    }

    const savedDefect = await this.DefectRepo.save(defect)

    const defectWithUser = await this.DefectRepo.findOne({
      where: { id: savedDefect.id },
      relations: ['user'],
    })
    console.log(dto, file)
    return defectWithUser
  }
  async update(
    defectId: number,
    dto: DefectDto,
    user: User,
    file: Express.Multer.File,
  ) {
    const defect = await this.DefectRepo.findOne({
      where: {
        id: defectId,
      },
    })

    defect.title = dto.title
    defect.description = dto.description
    defect.status = dto.status
    defect.priority = dto.priority

    defect.user = { id: user.id } as User

    if (file) {
      const fileRecord = (await this.fileService.saveFiles(
        file,
        'defects',
      )) as FileResponse

      defect.filePath = fileRecord.url
    }
    const savedDefect = await this.DefectRepo.save(defect)

    const defectWithUser = await this.DefectRepo.findOne({
      where: { id: savedDefect.id },
      relations: ['user'],
    })
    return defectWithUser
  }
  async getById(defectId: number) {
    const defect = await this.DefectRepo.findOne({
      where: {
        id: defectId,
      },
      relations: ['task'],
    })
    if (!defect) {
      throw new BadRequestException('Дефект не найден')
    }
    return defect
  }
  async count() {
    return (await this.DefectRepo.find()).length
  }
  async getAll(searchTerm?: string) {
    const where = searchTerm ? [{ title: ILike(`%${searchTerm}%`) }] : {}
    return await this.DefectRepo.find({
      where,
      relations: ['user'],
      order: {
        createdAt: 'DESC',
      },
    })
  }
  async getNotTask() {
    const defects = await this.DefectRepo.find({
      where: {
        status: DefectStatus.NO_TASK,
      },
      order: {
        createdAt: 'ASC',
      },
    })
    if (!defects) {
      return []
    }
    return defects
  }
  async delete(id: number) {
    const defect = await this.DefectRepo.findOne({
      where: { id },
      relations: ['task', 'task.report'],
    })

    if (!defect) {
      throw new BadRequestException('Дефект не найден')
    }

    console.log('Удаляем дефект:', defect.id, defect.title)

    const taskId = defect.task?.id

    const defectResult = await this.DefectRepo.delete(id)
    console.log('Результат удаления дефекта:', defectResult)

    if (taskId) {
      const task = await this.TaskRepo.findOne({
        where: { id: taskId },
        relations: ['engineer', 'report'],
      })

      console.log('Связанная задача:', task?.id)

      if (task && task.engineer) {
        const user = await this.UserRepo.findOne({
          where: { id: task.engineer.id },
          relations: ['assignedTasks'],
        })

        if (user) {
          user.assignedTasks = user.assignedTasks.filter(
            (assignedTask) => assignedTask.id !== task.id,
          )
          await this.UserRepo.save(user)
        }
      }

      if (task?.report) {
        console.log('Удаляем отчет:', task.report.id)
        await this.ReportRepo.delete(task.report.id)
      }

      console.log('Удаляем задачу:', task?.id)
      await this.TaskRepo.delete(task.id)
    }

    return defectResult
  }
}
