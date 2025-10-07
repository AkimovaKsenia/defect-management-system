import {
  BadRequestException,
  Controller,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common'
import { FileService } from './file.service'
import { Auth } from 'src/auth/decorators/auth.decorator'
import { FileInterceptor } from '@nestjs/platform-express'

@Controller('files')
export class FileController {
  constructor(private readonly fileService: FileService) {}

  @Post('')
  @Auth('admin')
  @UseInterceptors(FileInterceptor('files'))
  async uploadFile(
    @UploadedFile() files: Express.Multer.File[],
    @Query('folder') folder?: string,
  ) {
    if (!files) {
      throw new BadRequestException('File is undefined in controller')
    }
    return this.fileService.saveFiles(files, folder)
  }
}
