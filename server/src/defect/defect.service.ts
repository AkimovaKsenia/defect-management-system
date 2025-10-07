import { BadRequestException, Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Defect } from './defect.model'
import { Repository } from 'typeorm'
import { DefectDto } from './dto/defect.dto'
import { User } from 'src/user/user.model'

@Injectable()
export class DefectService {
  constructor(
    @InjectRepository(Defect)
    private readonly DefectRepo: Repository<Defect>,
    @InjectRepository(User)
    private readonly UserRepo: Repository<User>,
  ) {}
  async create(dto: DefectDto, user: User) {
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
    defect.filePath = dto.filePath
    defect.user = { id: user.id } as User
    const savedDefect = await this.DefectRepo.save(defect)

    const defectWithUser = await this.DefectRepo.findOne({
      where: { id: savedDefect.id },
      relations: ['user'],
    })
    return defectWithUser
  }
  async update(defectId: number, dto: DefectDto, user: User) {
    const defect = await this.DefectRepo.findOne({
      where: {
        id: defectId,
      },
    })

    defect.title = dto.title
    defect.description = dto.description
    defect.status = dto.status
    defect.priority = dto.priority
    defect.filePath = dto.filePath
    defect.user = { id: user.id } as User
    const savedDefect = await this.DefectRepo.save(defect)

    const defectWithUser = await this.DefectRepo.findOne({
      where: { id: savedDefect.id },
      relations: ['user'],
    })
    return defectWithUser
  }
}
