import {
  Controller,
  Get,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueName = Date.now() + '-' + file.originalname;
          cb(null, uniqueName);
        },
      }),
    }),
  )
  create(
    @UploadedFile() file: any, // 👈 FIXED HERE
    @Body('title') title: string,
  ) {
    return this.moviesService.create({
      title,
      imageUrl: `/uploads/${file.filename}`,
    });
  }

  @Get()
  findAll() {
    return this.moviesService.findAll();
  }
}
