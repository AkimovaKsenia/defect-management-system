import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { ILike, Repository } from 'typeorm'
import { Report } from 'src/report/report.model'
import { User } from 'src/user/user.model'
import { ReportDto } from './dto/report.dto'
import { Task } from 'src/task/task.model'

@Injectable()
export class ReportService {
  constructor(
    @InjectRepository(Report)
    private readonly ReportRepo: Repository<Report>,
    @InjectRepository(User)
    private readonly UserRepo: Repository<User>,
    @InjectRepository(Task)
    private readonly TaskRepo: Repository<Task>,
  ) {}
  async create(user: User, dto: ReportDto) {
    const oldReport = await this.ReportRepo.findOne({
      where: {
        title: dto.title,
      },
    })
    if (oldReport)
      throw new BadRequestException('Отчет с таким названием уже существует')
    const report = new Report()
    report.title = dto.title
    report.description = dto.description
    const newTask = await this.TaskRepo.findOne({
      where: {
        id: dto.taskId,
      },
    })
    if (newTask.report) {
      throw new BadRequestException('Отчет по этой задаче уже есть')
    }
    report.task = { id: dto.taskId } as Task
    report.user = { id: user.id } as User
    const savedReport = await this.ReportRepo.save(report)

    const reportWithUser = await this.ReportRepo.findOne({
      where: { id: savedReport.id },
      relations: ['task', 'user'],
    })
    return reportWithUser
  }

  async update(ReportId: number, dto: ReportDto, user: User) {
    const report = await this.ReportRepo.findOne({
      where: {
        id: ReportId,
      },
      relations: ['task'],
    })
    if (!report) {
      throw new BadRequestException('Отчет не найден')
    }
    report.title = dto.title
    report.description = dto.description
    const newTask = await this.TaskRepo.findOne({
      where: {
        id: dto.taskId,
      },
      relations: ['report'],
    })
    if (newTask.report) {
      throw new BadRequestException(`Отчет по задаче ${dto.taskId} уже есть`)
    }
    if (report.task) {
      report.task.report = null
      await this.TaskRepo.save(report.task)
    }
    report.task = { id: dto.taskId } as Task
    report.user = { id: user.id } as User
    const savedReport = await this.ReportRepo.save(report)

    const reportWithUser = await this.ReportRepo.findOne({
      where: { id: savedReport.id },
      relations: ['task', 'user'],
    })
    return reportWithUser
  }
  async getById(reportId: number) {
    const report = await this.ReportRepo.findOne({
      where: {
        id: reportId,
      },
      relations: ['task', 'user'],
    })
    if (!report) {
      throw new BadRequestException('Отчет не найден')
    }
    return report
  }
  async count() {
    return (await this.ReportRepo.find()).length
  }
  async getAll(searchTerm?: string) {
    const where = searchTerm ? [{ title: ILike(`%${searchTerm}%`) }] : {}
    return await this.ReportRepo.find({
      where,
      order: {
        createdAt: 'ASC',
      },
    })
  }
}
