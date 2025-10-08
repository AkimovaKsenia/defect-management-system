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
import { UserService } from './user.service'
import { UserDto } from './dto/user.dto'

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @UsePipes(new ValidationPipe())
  @Post('create')
  @HttpCode(200)
  async create(@Body() dto: UserDto) {
    return this.userService.create(dto)
  }
  @UsePipes(new ValidationPipe())
  @Put('update/:id')
  @HttpCode(200)
  async update(@Param('id') id: number, @Body() dto: UserDto) {
    return this.userService.update(id, dto)
  }
  @UsePipes(new ValidationPipe())
  @Delete('delete/:id')
  @HttpCode(200)
  async delete(@Param('id') id: number) {
    return this.userService.delete(id)
  }
  @UsePipes(new ValidationPipe())
  @Get('count')
  @HttpCode(200)
  async count() {
    return this.userService.count()
  }
  @UsePipes(new ValidationPipe())
  @Get('byId/:id')
  @HttpCode(200)
  async getById(@Param('id') id: number) {
    return this.userService.getById(id)
  }
  @UsePipes(new ValidationPipe())
  @Get('all')
  @HttpCode(200)
  async getAll(@Query('search') searchTerm?: string) {
    return this.userService.getAll(searchTerm)
  }
  @UsePipes(new ValidationPipe())
  @Get('engineers')
  @HttpCode(200)
  async getEngineers() {
    return this.userService.getEngineers()
  }
}
