import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Defect } from './defect.model'
import { ILike, Repository } from 'typeorm'
import { DefectDto } from './dto/defect.dto'
import { User } from 'src/user/user.model'
import { FileService } from 'src/file/file.service'
import { FileResponse } from 'src/file/file.interface'
import { DefectStatus } from 'src/enums/enums'

@Injectable()
export class DefectService {
  constructor(
    @InjectRepository(Defect)
    private readonly DefectRepo: Repository<Defect>,
    @InjectRepository(User)
    private readonly UserRepo: Repository<User>,
    private readonly fileService: FileService,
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
      order: {
        createdAt: 'ASC',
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
}
