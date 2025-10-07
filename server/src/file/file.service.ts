import { BadRequestException, Injectable } from '@nestjs/common'
import { path } from 'app-root-path'
import { ensureDir } from 'fs-extra'
import { writeFile } from 'fs-extra'
import { FileResponse } from './file.interface'

@Injectable()
export class FileService {
  async saveFiles(
    files: Express.Multer.File | Express.Multer.File[] | undefined,
    folder: string = 'default',
  ): Promise<FileResponse | FileResponse[]> {
    if (!files) {
      throw new BadRequestException('No files uploaded')
    }

    // Нормализуем в массив
    const filesArray = Array.isArray(files) ? files : [files]

    if (filesArray.length === 0) {
      throw new BadRequestException('No files uploaded')
    }

    const uploadFolder = `${path}/uploads/${folder}`
    await ensureDir(uploadFolder)

    const res: FileResponse[] = await Promise.all(
      filesArray.map(async (file) => {
        await writeFile(`${uploadFolder}/${file.originalname}`, file.buffer)
        return {
          url: `/uploads/${folder}/${file.originalname}`,
          name: file.originalname,
        }
      }),
    )

    // Если изначально был передан один файл - возвращаем один объект
    // Если массив - возвращаем массив
    return Array.isArray(files) ? res : res[0]
  }
}
