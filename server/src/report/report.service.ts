import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { ILike, Repository } from 'typeorm'
import { Report } from 'src/report/report.model'
import { User } from 'src/user/user.model'
import { ReportDto } from './dto/report.dto'
import { Task } from 'src/task/task.model'
import * as PDFDocument from 'pdfkit'
import { ensureDir, writeFile } from 'fs-extra'
import { join } from 'path'
import { TaskStatus } from 'src/enums/enums'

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

  private async generatePdf(
    dto: ReportDto,
    user: User,
    fileName: string,
  ): Promise<string> {
    const folderPath = join(process.cwd(), 'uploads', 'reports')
    await ensureDir(folderPath)

    const cleanFileName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_')

    const filePath = join(folderPath, cleanFileName)

    const doc = new PDFDocument()
    const fontPath = join(process.cwd(), 'uploads', 'Roboto-Regular.ttf')

    doc.registerFont('Roboto', fontPath)
    doc.font('Roboto')

    const buffers: Buffer[] = []

    doc.on('data', buffers.push.bind(buffers))
    doc.on('end', async () => {
      const pdfData = Buffer.concat(buffers)
      await writeFile(filePath, pdfData)
    })

    // --- контент PDF ---
    doc.fontSize(20).text(`Отчет: ${dto.title}`, { align: 'center' })
    doc.moveDown()
    doc.fontSize(14).text(`Описание: ${dto.description || '-'}`)
    doc.moveDown()
    doc.text(`Создан: ${new Date().toLocaleString('ru-RU')}`)
    doc.text(`Автор: ${user.firstName || user.email}`)
    if (dto.taskId) doc.text(`Задача ID: ${dto.taskId}`)

    doc.end()

    return `/uploads/reports/${cleanFileName}`
  }

  async create(user: User, dto: ReportDto) {
    const oldReport = await this.ReportRepo.findOne({
      where: {
        title: dto.title,
      },
    })
    if (oldReport)
      throw new BadRequestException('Отчет с таким названием уже существует')

    const fileName = `${Date.now()}-${dto.title.replace(/\s+/g, '_')}.pdf`
    const filePath = await this.generatePdf(dto, user, fileName)

    const report = new Report()
    report.title = dto.title
    report.description = dto.description
    report.filePath = filePath
    const newTask = await this.TaskRepo.findOne({
      where: {
        id: dto.taskId,
      },
      relations: ['defect', 'report'],
    })
    if (!newTask) {
      throw new BadRequestException('Задача не найдена')
    }
    if (newTask.report) {
      throw new BadRequestException('Отчет по этой задаче уже есть')
    }
    report.task = { id: dto.taskId } as Task
    newTask.status = TaskStatus.COMPLETED
    newTask.endAt = new Date()
    await this.TaskRepo.save(newTask)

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
      relations: ['task', 'user'],
    })
    if (!report) {
      throw new BadRequestException('Отчет не найден')
    }

    const fullUser = await this.UserRepo.findOne({
      where: { id: user.id },
    })
    const oldFilePath = report.filePath
    if (oldFilePath) {
      try {
        const fs = require('fs').promises
        const fullOldPath = join(process.cwd(), oldFilePath)
        await fs.unlink(fullOldPath)
        console.log('Старый PDF удален:', oldFilePath)
      } catch (error) {
        console.error('Ошибка при удалении старого PDF:', error)
        // Не прерываем выполнение если не удалось удалить старый файл
      }
    }
    const fileName = `${Date.now()}-${dto.title.replace(/\s+/g, '_')}.pdf`
    const filePath = await this.generatePdf(dto, fullUser, fileName)
    report.title = dto.title
    report.description = dto.description
    report.filePath = filePath
    const newTask = await this.TaskRepo.findOne({
      where: {
        id: dto.taskId,
      },
      relations: ['report'],
    })
    if (!newTask) {
      throw new BadRequestException('Задача не найдена')
    }
    if (newTask.report) {
      throw new BadRequestException(`Отчет по задаче ${dto.taskId} уже есть`)
    }
    if (report.task) {
      report.task.report = null
      await this.TaskRepo.save(report.task)
    }
    report.task = { id: dto.taskId } as Task
    report.user = { id: fullUser.id } as User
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
      relations: ['task'],
      order: {
        createdAt: 'DESC',
      },
    })
  }
  async delete(reportId: number) {
    const report = await this.ReportRepo.findOne({
      where: { id: reportId },
      relations: ['task'],
    })
    if (!report) {
      throw new BadRequestException('Отчет не найден')
    }

    if (report.task) {
      report.task.report = null
      await this.TaskRepo.save(report.task)
    }
    await this.ReportRepo.delete(reportId)

    return { message: 'Отчет удален' }
  }
  async getReportByTaskId(taskId: number) {
    const report = await this.ReportRepo.findOne({
      where: {
        task: { id: taskId },
      },
      relations: ['task', 'user'],
    })

    if (!report) {
      throw new NotFoundException('Отчет для этой задачи не найден')
    }

    return report
  }
}
