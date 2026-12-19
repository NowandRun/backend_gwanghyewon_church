// uploads/uploads.controller.ts

import { FileInterceptor } from '@nestjs/platform-express';
import { Express } from 'express';
import { BoardType } from './board-type.enum';
import { Body, Controller, Get, Post, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { UploadsService } from './uploads.service';
import { ConfigService } from '@nestjs/config';
import { S3UploadsService } from './s3uploads.service';

@Controller('uploads')
export class UploadsController {
  constructor(
    private readonly configService: ConfigService,
    private readonly uploadsService: UploadsService, // 홈서버 용
    private readonly s3UploadsService: S3UploadsService, // S3 용
  ) {}

  @Post('file')
  @UseInterceptors(FileInterceptor('file'))
  async uploadEditorImage(
    @UploadedFile() file: Express.Multer.File,
    @Body('boardType') boardType: BoardType,
  ) {
    const storageType = this.configService.get<string>('STORAGE_TYPE'); // 'S3' 또는 'LOCAL'

    if (storageType === 'S3') {
      // S3 업로드 실행
      return await this.s3UploadsService.s3uploadFile(file, boardType);
    } else {
      // 홈서버 업로드 실행
      return await this.uploadsService.uploadFile(file, boardType);
    }
  }

  @Get('check-exists')
  async checkExists(@Query('fileName') fileName: string, @Query('boardType') boardType: BoardType) {
    const storageType = this.configService.get<string>('STORAGE_TYPE'); // 'S3' 또는 'LOCAL'

    if (storageType === 'S3') {
      // S3 중복 체크 로직 호출
      return { exists: await this.s3UploadsService.checkFileExists(fileName, boardType) };
    } else {
      // 홈서버(Local) 중복 체크 로직 호출
      return { exists: await this.uploadsService.checkFileExists(fileName, boardType) };
    }
  }

  @Get('storage-status')
  async getStorageStatus() {
    return await this.uploadsService.getStorageStatus();
  }
}
