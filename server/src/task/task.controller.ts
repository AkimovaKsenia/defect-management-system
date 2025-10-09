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
import { TaskService } from './task.service'
import { TaskDto } from './dto/task.dto'
import { Auth } from 'src/auth/decorators/auth.decorator'
import { GetUser } from 'src/auth/decorators/get-user.decorator'
import { User } from 'src/user/user.model'

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @UsePipes(new ValidationPipe())
  @Auth()
  @Post('create')
  @HttpCode(200)
  async create(@Body() dto: TaskDto, @GetUser() user: User) {
    return this.taskService.create(user, dto)
  }
  @UsePipes(new ValidationPipe())
  @Auth()
  @Put('update/:id')
  @HttpCode(200)
  async update(
    @Param('id') id: number,
    @Body() dto: TaskDto,
    @GetUser() user: User,
  ) {
    return this.taskService.update(id, dto, user)
  }
  @UsePipes(new ValidationPipe())
  @Get('count')
  @HttpCode(200)
  async count() {
    return this.taskService.count()
  }
  @UsePipes(new ValidationPipe())
  @Get('byId/:id')
  @HttpCode(200)
  async getById(@Param('id') id: number) {
    return this.taskService.getById(id)
  }
  @UsePipes(new ValidationPipe())
  @Get('all')
  @HttpCode(200)
  async getAll(@Query('search') searchTerm?: string) {
    return this.taskService.getAll(searchTerm)
  }
  @UsePipes(new ValidationPipe())
  @Get('byLastMonth')
  @HttpCode(200)
  async getByLastMonth() {
    return this.taskService.getByLastMonth()
  }
  @UsePipes(new ValidationPipe())
  @Get('not-report')
  @HttpCode(200)
  async getNotReportTasks() {
    return this.taskService.getNotReportTasks()
  }

  @UsePipes(new ValidationPipe())
  @Delete('delete/:id')
  @HttpCode(200)
  async deleteTask(@Param('id') id: number) {
    return this.taskService.delete(id)
  }
}
