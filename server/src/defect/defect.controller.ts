import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Post,
  Put,
  Query,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common'
import { DefectService } from './defect.service'
import { DefectDto } from './dto/defect.dto'
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard'
import { Auth } from 'src/auth/decorators/auth.decorator'
import { GetUser } from 'src/auth/decorators/get-user.decorator'
import { User } from 'src/user/user.model'
import { FileInterceptor } from '@nestjs/platform-express'

@Controller('defect')
export class DefectController {
  constructor(private readonly defectService: DefectService) {}
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe())
  @Post('create')
  @HttpCode(200)
  @Auth()
  @UseInterceptors(FileInterceptor('file'))
  async create(
    @Body() dto: DefectDto,
    @UploadedFile() file: Express.Multer.File,
    @GetUser() user: User,
  ) {
    return this.defectService.create(dto, user, file)
  }
  @UseGuards(JwtAuthGuard)
  @UsePipes(new ValidationPipe())
  @Put('update/:id')
  @HttpCode(200)
  @Auth()
  @UseInterceptors(FileInterceptor('file'))
  async update(
    @Param('id') id: number,
    @Body() dto: DefectDto,
    @GetUser() user: User,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.defectService.update(id, dto, user, file)
  }
  @UsePipes(new ValidationPipe())
  @Get('count')
  @HttpCode(200)
  async count() {
    return this.defectService.count()
  }
  @UsePipes(new ValidationPipe())
  @Get('byId/:id')
  @HttpCode(200)
  async getById(@Param('id') id: number) {
    return this.defectService.getById(id)
  }
  @UsePipes(new ValidationPipe())
  @Get('all')
  @HttpCode(200)
  async getAll(@Query('search') searchTerm?: string) {
    return this.defectService.getAll(searchTerm)
  }

  @UsePipes(new ValidationPipe())
  @Get('getNotTask')
  @HttpCode(200)
  async getNotTask() {
    return this.defectService.getNotTask()
  }

  @UsePipes(new ValidationPipe())
  @Delete('delete/:id')
  @HttpCode(200)
  async deleteDefect(@Param('id') id: number) {
    return this.defectService.delete(id)
  }
}
