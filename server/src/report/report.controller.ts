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
  UsePipes,
  ValidationPipe,
} from '@nestjs/common'
import { ReportService } from './report.service'
import { ReportDto } from './dto/report.dto'
import { GetUser } from 'src/auth/decorators/get-user.decorator'
import { Auth } from 'src/auth/decorators/auth.decorator'
import { User } from 'src/user/user.model'

@Controller('report')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @UsePipes(new ValidationPipe())
  @Auth()
  @Post('create')
  @HttpCode(200)
  async create(@Body() dto: ReportDto, @GetUser() user: User) {
    return this.reportService.create(user, dto)
  }
  @UsePipes(new ValidationPipe())
  @Auth()
  @Put('update/:id')
  @HttpCode(200)
  async update(
    @Param('id') id: number,
    @Body() dto: ReportDto,
    @GetUser() user: User,
  ) {
    return this.reportService.update(id, dto, user)
  }
  @UsePipes(new ValidationPipe())
  @Get('count')
  @HttpCode(200)
  async count() {
    return this.reportService.count()
  }
  @UsePipes(new ValidationPipe())
  @Get('byId/:id')
  @HttpCode(200)
  async getById(@Param('id') id: number) {
    return this.reportService.getById(id)
  }
  @UsePipes(new ValidationPipe())
  @Get('all')
  @HttpCode(200)
  async getAll(@Query('search') searchTerm?: string) {
    return this.reportService.getAll(searchTerm)
  }
  @UsePipes(new ValidationPipe())
  @Delete('/:id')
  @HttpCode(200)
  async delete(@Param('id') id: number) {
    return this.reportService.delete(id)
  }

  @UsePipes(new ValidationPipe())
  @Get('task/:taskId')
  @HttpCode(200)
  async getByTaskId(@Param('taskId') taskId: number) {
    return this.reportService.getReportByTaskId(taskId)
  }
}
